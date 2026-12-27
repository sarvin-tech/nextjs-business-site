import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { nextTuesday, SAMPLE_REFERENCE, sampleScript } from "@/lib/agent/sample";
import { en } from "@/lib/dictionaries/en";
import { tr } from "@/lib/dictionaries/tr";
import nextConfig from "../next.config";

const NOW = new Date("2026-12-26T09:00:00Z"); // a Saturday

describe("sample demo (no key)", () => {
  it("picks the next Tuesday, never today", () => {
    expect(nextTuesday(NOW)).toBe("2026-12-29");
    expect(nextTuesday(new Date("2026-12-29T10:00:00Z"))).toBe("2027-01-05"); // a Tuesday
    expect(nextTuesday(new Date("2026-12-28T23:59:00Z"))).toBe("2026-12-29"); // Monday
  });

  it("is deterministic for a given clock and locale", () => {
    expect(sampleScript("en", NOW)).toEqual(sampleScript("en", NOW));
    expect(sampleScript("tr", NOW)).toEqual(sampleScript("tr", NOW));
  });

  it("answers from the site's own data in English", () => {
    const s = sampleScript("en", NOW);
    const [info, booking] = s.turns;
    expect(info.user).toBe(en.assistant.sample.q1);
    expect(info.tool).toBe("website_get_business_info");
    for (const name of ["Plumbing", "Electrical", "Installation", "Yearly maintenance"]) {
      expect(info.answer).toContain(name);
    }
    expect(info.answer).toContain(en.contact.hours);
    expect(info.answer).not.toMatch(/\{\w+\}/);

    expect(booking.tool).toBe("website_check_booking_request");
    expect(booking.check.ok).toBe(true);
    expect(booking.check.summary).toMatchObject({
      service: "Plumbing",
      date: "2026-12-29 (Tue, Dec 29, 2026)",
      time: en.booking.slots.morning,
      name: "Deniz Kaya",
      phone: "+90 532 111 22 33",
    });
    expect(s.confirmTool).toBe("website_submit_booking_request");
    expect(s.sent).toContain(SAMPLE_REFERENCE);
    expect(s.sent).not.toMatch(/\{\w+\}/);
  });

  it("answers in Turkish on the Turkish page", () => {
    const s = sampleScript("tr", NOW);
    expect(s.turns[0].user).toBe(tr.assistant.sample.q1);
    expect(s.turns[0].answer).toContain("Tesisat");
    expect(s.turns[0].answer).toContain(tr.contact.hours);
    expect(s.turns[1].check.summary.service).toBe("Tesisat");
    expect(s.turns[1].check.summary.time).toBe(tr.booking.slots.morning);
    expect(s.cancelled).toBe(tr.assistant.sample.cancelled);
  });

  it("is labelled as a scripted sample that needs no key", () => {
    expect(en.assistant.sample.open).toMatch(/sample/i);
    expect(en.assistant.sample.open).toMatch(/no key/i);
    expect(en.assistant.sample.banner).toMatch(/nothing is sent/i);
    expect(tr.assistant.sample.open).toMatch(/anahtar gerekmez/i);
  });

  it("never sends anything: no network or key code in the sample", () => {
    for (const file of ["src/lib/agent/sample.ts", "src/components/SampleDemo.tsx"]) {
      const code = readFileSync(file, "utf8");
      expect(code, file).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|sendBeacon|submitBookingRequest|localStorage|apiKey/);
    }
  });
});

describe("published network URL", () => {
  it("serves the network definition at /lumen_desk with CORS and a JSON type", async () => {
    const rewrites = await nextConfig.rewrites!();
    const before = Array.isArray(rewrites) ? rewrites : rewrites.beforeFiles;
    expect(before).toContainEqual({ source: "/lumen_desk", destination: "/lumen_desk.network.json" });

    const headers = await nextConfig.headers!();
    const forPath = headers.filter((h) => h.source === "/lumen_desk").flatMap((h) => h.headers);
    expect(forPath).toContainEqual({ key: "Access-Control-Allow-Origin", value: "*" });
    expect(forPath).toContainEqual({ key: "Content-Type", value: "application/json; charset=utf-8" });
  });

  it("matches the manifest's published network name", () => {
    const manifest = JSON.parse(readFileSync("public/agent-manifest.json", "utf8"));
    expect(manifest.networks[0].name).toBe("lumen_desk");
    expect(manifest.networks[0].hocon).toBe("./lumen_desk.network.json");
  });
});
