import { z } from "zod";

import { SERVICE_IDS, TIME_SLOTS } from "./site";

/** Error codes double as keys into `dictionary.booking.errors`. */
export type BookingErrorCode =
  | "required"
  | "name"
  | "phone"
  | "email"
  | "service"
  | "date"
  | "slot"
  | "message"
  | "consent";

const PHONE_RE = /^\+?[0-9(][0-9\s()-]{5,20}[0-9]$/;
const MAX_DAYS_AHEAD = 90;

function startOfDayUTC(d: Date): number {
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export function bookingSchema(now: Date = new Date()) {
  const today = startOfDayUTC(now);
  const last = today + MAX_DAYS_AHEAD * 86_400_000;

  return z.object({
    name: z.string().trim().min(2, "name").max(80, "name"),
    phone: z
      .string()
      .trim()
      .regex(PHONE_RE, "phone")
      .refine((v) => {
        const digits = v.replace(/\D/g, "").length;
        return digits >= 7 && digits <= 15;
      }, "phone"),
    email: z.union([z.literal(""), z.email("email")]).optional().default(""),
    service: z.enum(SERVICE_IDS, "service"),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "date")
      .refine((v) => {
        const t = Date.parse(`${v}T00:00:00Z`);
        return !Number.isNaN(t) && t >= today && t <= last;
      }, "date"),
    slot: z.enum(TIME_SLOTS, "slot"),
    message: z.string().trim().max(1000, "message").optional().default(""),
    consent: z.literal(true, "consent"),
    // honeypot: real people never see or fill this field
    website: z.string().max(200).optional().default(""),
  });
}

export type BookingInput = z.input<ReturnType<typeof bookingSchema>>;
export type Booking = z.output<ReturnType<typeof bookingSchema>>;

export type BookingResult =
  | { ok: true; data: Booking }
  | { ok: false; errors: Partial<Record<keyof Booking, BookingErrorCode>> };

const KNOWN: ReadonlySet<string> = new Set([
  "required", "name", "phone", "email", "service", "date", "slot", "message", "consent",
]);

export function validateBooking(input: unknown, now: Date = new Date()): BookingResult {
  const result = bookingSchema(now).safeParse(input);
  if (result.success) return { ok: true, data: result.data };

  const errors: Partial<Record<keyof Booking, BookingErrorCode>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof Booking | undefined;
    if (!field || errors[field]) continue;
    const raw = typeof input === "object" && input !== null ? (input as Record<string, unknown>)[field] : undefined;
    const missing = raw === undefined || raw === null || (typeof raw === "string" && raw.trim() === "");
    errors[field] = missing
      ? "required"
      : KNOWN.has(issue.message)
        ? (issue.message as BookingErrorCode)
        : "required";
  }
  return { ok: false, errors };
}

export function isSpam(data: Booking): boolean {
  return data.website.length > 0;
}

export function bookingReference(now: Date = new Date(), random: () => number = Math.random): string {
  const stamp = now.toISOString().slice(2, 10).replace(/-/g, "");
  const tail = Math.floor(random() * 36 ** 4)
    .toString(36)
    .toUpperCase()
    .padStart(4, "0");
  return `REQ-${stamp}-${tail}`;
}
