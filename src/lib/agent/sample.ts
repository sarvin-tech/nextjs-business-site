/**
 * The no-key "Try a sample" walkthrough: a fixed, scripted conversation built from the
 * site's own data and booking rules. It never calls a model, never reads or stores a key,
 * and never sends a booking request (there is no fetch anywhere in this module).
 *
 * Pure and deterministic for a given locale and clock, so it is unit tested in Node.
 */
import { en } from "../dictionaries/en";
import { tr } from "../dictionaries/tr";
import { businessInfo, checkBookingRequest, isoDate, type BookingRequestArgs, type CheckResult } from "./desk";

/** Shown as the reference in the sample result; clearly not a real request id. */
export const SAMPLE_REFERENCE = "SAMPLE-0000";

const DAY_MS = 86_400_000;

/** The first Tuesday strictly after today (UTC), always 1 to 7 days ahead. */
export function nextTuesday(now: Date): string {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const weekday = new Date(today).getUTCDay(); // 0 = Sunday, 2 = Tuesday
  const ahead = ((2 - weekday + 7) % 7) || 7;
  return isoDate(today + ahead * DAY_MS);
}

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}

export type SampleScript = {
  locale: "en" | "tr";
  turns: [
    { user: string; tool: "website_get_business_info"; toolArgs: Record<string, never>; answer: string },
    {
      user: string;
      tool: "website_check_booking_request";
      toolArgs: BookingRequestArgs;
      answer: string;
      check: Extract<CheckResult, { ok: true }>;
    },
  ];
  /** The irreversible action the confirmation dialog stands in front of. Never executed. */
  confirmTool: "website_submit_booking_request";
  sent: string;
  cancelled: string;
};

export function sampleScript(locale: "en" | "tr", now: Date = new Date()): SampleScript {
  const dict = locale === "tr" ? tr : en;
  const s = dict.assistant.sample;
  const info = businessInfo(now);

  const services = info.services.map((svc) => svc.name[locale]).join(", ");
  const a1 = fill(s.a1, { services, hours: info.business.openingHours[locale], city: info.business.city });

  const args: BookingRequestArgs = {
    name: "Deniz Kaya",
    phone: "+90 532 111 22 33",
    email: "",
    service: "plumbing",
    date: nextTuesday(now),
    slot: "morning",
    message: "",
    consent: true,
  };
  const check = checkBookingRequest(args, now, locale);
  if (!check.ok) {
    // Cannot happen with the fixed arguments above; a test guards it.
    throw new Error(`Sample booking failed the site's own check: ${check.reason}`);
  }

  return {
    locale,
    turns: [
      { user: s.q1, tool: "website_get_business_info", toolArgs: {}, answer: a1 },
      { user: s.q2, tool: "website_check_booking_request", toolArgs: args, answer: s.a2, check },
    ],
    confirmTool: "website_submit_booking_request",
    sent: fill(s.sent, { ref: SAMPLE_REFERENCE }),
    cancelled: s.cancelled,
  };
}
