import { describe, expect, it } from "vitest";

import { bookingReference, isSpam, validateBooking } from "@/lib/booking";

const NOW = new Date("2026-03-10T09:00:00Z");

const valid = {
  name: "Ayşe Demir",
  phone: "+90 532 111 22 33",
  email: "",
  service: "plumbing",
  date: "2026-03-12",
  slot: "morning",
  message: "Kitchen tap is leaking.",
  consent: true,
  website: "",
};

describe("validateBooking", () => {
  it("accepts a valid request and trims text", () => {
    const r = validateBooking({ ...valid, name: "  Ayşe Demir  " }, NOW);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.name).toBe("Ayşe Demir");
  });

  it("allows email and message to be omitted", () => {
    const minimal = {
      name: valid.name,
      phone: valid.phone,
      service: valid.service,
      date: valid.date,
      slot: valid.slot,
      consent: true,
    };
    expect(validateBooking(minimal, NOW).ok).toBe(true);
  });

  it("reports missing fields as required", () => {
    const r = validateBooking({}, NOW);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.name).toBe("required");
      expect(r.errors.phone).toBe("required");
      expect(r.errors.service).toBe("required");
      expect(r.errors.consent).toBe("required");
    }
  });

  it.each([
    ["name", "A", "name"],
    ["phone", "call me", "phone"],
    ["phone", "12345", "phone"],
    ["email", "not-an-email", "email"],
    ["service", "gardening", "service"],
    ["date", "2026-03-09", "date"], // yesterday
    ["date", "2026-07-01", "date"], // too far ahead
    ["date", "12/03/2026", "date"],
    ["slot", "midnight", "slot"],
    ["message", "x".repeat(1001), "message"],
    ["consent", false, "consent"],
  ])("rejects bad %s (%s)", (field, value, code) => {
    const r = validateBooking({ ...valid, [field]: value }, NOW);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[field as keyof typeof r.errors]).toBe(code);
  });

  it("accepts today as a date", () => {
    expect(validateBooking({ ...valid, date: "2026-03-10" }, NOW).ok).toBe(true);
  });
});

describe("helpers", () => {
  it("flags the honeypot", () => {
    const r = validateBooking({ ...valid, website: "http://spam.example" }, NOW);
    expect(r.ok && isSpam(r.data)).toBe(true);
  });

  it("builds a readable reference", () => {
    expect(bookingReference(NOW, () => 0)).toBe("REQ-260310-0000");
    expect(bookingReference(NOW)).toMatch(/^REQ-260310-[0-9A-Z]{4}$/);
  });
});
