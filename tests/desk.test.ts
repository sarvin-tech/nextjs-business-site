import { afterEach, describe, expect, it, vi } from "vitest";

import {
  businessInfo,
  checkBookingRequest,
  dateLabel,
  latestRequest,
  resetDeskState,
  submitBookingRequest,
  type BookingRequestArgs,
} from "@/lib/agent/desk";
import { handleBookingRequest } from "@/lib/booking-handler";
import { en } from "@/lib/dictionaries/en";
import { tr } from "@/lib/dictionaries/tr";
import type { Notifier } from "@/lib/notify";
import { SERVICE_IDS, siteUrl } from "@/lib/site";

const NOW = new Date("2026-12-26T09:00:00Z"); // a Saturday

const valid = (over: Partial<BookingRequestArgs> = {}): BookingRequestArgs => ({
  name: "Deniz Kaya",
  phone: "+90 532 111 22 33",
  email: "",
  service: "plumbing",
  date: "2026-12-29",
  slot: "morning",
  message: "",
  consent: true,
  ...over,
});

/** fetch that hands the request to the real route handler, with a mocked notifier. */
function apiFetch(notify: Notifier) {
  return (async (url: string, init?: RequestInit) =>
    handleBookingRequest(new Request(`http://localhost${url}`, init as RequestInit), notify, () => NOW)) as unknown as typeof fetch;
}

afterEach(() => resetDeskState());

describe("businessInfo", () => {
  it("gives today, the last bookable day and the next 14 days with weekdays", () => {
    const info = businessInfo(NOW);
    expect(info.booking.today).toBe("2026-12-26");
    expect(info.booking.todayLabel).toBe("Sat, Dec 26, 2026");
    expect(info.booking.lastDate).toBe("2027-03-26");
    expect(info.booking.upcomingDays).toHaveLength(14);
    expect(info.booking.upcomingDays[3]).toEqual({ date: "2026-12-29", label: "Tue, Dec 29, 2026" });
  });

  it("lists every service and slot in English and Turkish from the page's own texts", () => {
    const info = businessInfo(NOW);
    expect(info.services.map((s) => s.id)).toEqual([...SERVICE_IDS]);
    for (const s of info.services) {
      expect(s.name.en).toBe(en.services.items[s.id].name);
      expect(s.name.tr).toBe(tr.services.items[s.id].name);
    }
    expect(info.timeSlots.map((s) => s.label.tr)).toEqual(Object.values(tr.booking.slots));
    expect(info.business.openingHours.en).toBe(en.contact.hours);
  });

  it("formats Turkish dates too", () => {
    expect(dateLabel("2026-12-29", "tr")).toMatch(/29 Ara 2026/);
  });
});

describe("checkBookingRequest", () => {
  it("accepts a valid request and returns a readable summary", () => {
    const r = checkBookingRequest(valid({ name: "  Deniz Kaya " }), NOW);
    expect(r).toEqual({
      ok: true,
      summary: {
        service: "Plumbing",
        date: "2026-12-29 (Tue, Dec 29, 2026)",
        time: "Morning (9–12)",
        name: "Deniz Kaya",
        phone: "+90 532 111 22 33",
        email: "",
        message: "",
      },
    });
  });

  it("refuses without consent, with the form's own message", () => {
    const r = checkBookingRequest(valid({ consent: false }), NOW);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.field).toBe("consent");
      expect(r.reason).toContain(en.booking.errors.consent);
    }
  });

  it("refuses a day outside the 90-day window", () => {
    expect(checkBookingRequest(valid({ date: "2026-12-25" }), NOW).ok).toBe(false);
    expect(checkBookingRequest(valid({ date: "2027-03-26" }), NOW).ok).toBe(true);
    expect(checkBookingRequest(valid({ date: "2027-03-27" }), NOW).ok).toBe(false);
  });
});

describe("submitBookingRequest through the real API handler", () => {
  it("sends the same record for the form and the assistant", async () => {
    const notify = vi.fn<Notifier>(async () => {});
    const a = await submitBookingRequest(valid({ email: "d@example.com", message: "Leak" }), { fetchImpl: apiFetch(notify), now: NOW, source: "assistant" });
    const f = await submitBookingRequest(valid({ email: "d@example.com", message: "Leak" }), { fetchImpl: apiFetch(notify), now: NOW, source: "form" });
    expect(a.ok && f.ok).toBe(true);
    const [first, second] = notify.mock.calls.map(([b]) => ({ ...b, reference: "x" }));
    expect(first).toEqual(second);
    expect(latestRequest()?.source).toBe("form");
  });

  it("does not call the API when the site's check refuses", async () => {
    const fetchImpl = vi.fn();
    const r = await submitBookingRequest(valid({ phone: "abc" }), { fetchImpl: fetchImpl as unknown as typeof fetch, now: NOW });
    expect(r.ok).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(latestRequest()).toBeNull();
  });

  it("reports a failing notifier as 'nothing was sent', not as success", async () => {
    const notify: Notifier = async () => {
      throw new Error("webhook down");
    };
    vi.spyOn(console, "error").mockImplementation(() => {});
    const r = await submitBookingRequest(valid(), { fetchImpl: apiFetch(notify), now: NOW });
    expect(r).toMatchObject({ ok: false });
    expect(latestRequest()).toBeNull();
  });

  it("throws (unknown outcome) when the network fails", async () => {
    const fetchImpl = (async () => {
      throw new TypeError("network down");
    }) as unknown as typeof fetch;
    await expect(submitBookingRequest(valid(), { fetchImpl, now: NOW })).rejects.toThrow("network down");
  });
});

describe("siteUrl", () => {
  it("prefers NEXT_PUBLIC_SITE_URL, then the Vercel production domain", () => {
    expect(siteUrl({ NEXT_PUBLIC_SITE_URL: "https://lumen.example/" })).toBe("https://lumen.example");
    expect(siteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "lumen.vercel.app" })).toBe("https://lumen.vercel.app");
    expect(siteUrl({})).toBe("http://localhost:3000");
  });
});
