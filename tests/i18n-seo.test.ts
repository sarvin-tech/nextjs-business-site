import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { en } from "@/lib/dictionaries/en";
import { tr } from "@/lib/dictionaries/tr";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";
import { copyrightLine, SERVICE_IDS, TIME_SLOTS } from "@/lib/site";

function keyPaths(obj: unknown, prefix = ""): string[] {
  if (typeof obj !== "object" || obj === null) return [prefix];
  return Object.entries(obj).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k));
}

describe("dictionaries", () => {
  it("have the same keys in EN and TR", () => {
    expect(keyPaths(tr).sort()).toEqual(keyPaths(en).sort());
  });

  it("have no empty strings", () => {
    for (const dict of [en, tr]) {
      for (const path of keyPaths(dict)) {
        const value = path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], dict);
        expect(String(value).trim(), path).not.toBe("");
      }
    }
  });

  it("cover every service and time slot", () => {
    for (const locale of LOCALES) {
      const t = getDictionary(locale);
      for (const id of SERVICE_IDS) expect(t.services.items[id].name).toBeTruthy();
      for (const slot of TIME_SLOTS) expect(t.booking.slots[slot]).toBeTruthy();
    }
  });

  it("checks locales", () => {
    expect(isLocale("tr")).toBe(true);
    expect(isLocale("de")).toBe(false);
  });
});

describe("SEO routes", () => {
  it("lists every locale in the sitemap with hreflang alternates", () => {
    const entries = sitemap();
    expect(entries.map((e) => e.url)).toEqual(LOCALES.map((l) => `http://localhost:3000/${l}`));
    expect(Object.keys(entries[0].alternates?.languages ?? {})).toEqual([...LOCALES]);
  });

  it("points robots at the sitemap and keeps the API out", () => {
    const r = robots();
    expect(r.sitemap).toBe("http://localhost:3000/sitemap.xml");
    expect(JSON.stringify(r.rules)).toContain("/api/");
  });
});

describe("footer copyright line", () => {
  it("keeps a space between the year and the business name", () => {
    expect(copyrightLine(2026, "Lumen Home Services", "All rights reserved.")).toBe(
      "© 2026 Lumen Home Services. All rights reserved.",
    );
  });
});
