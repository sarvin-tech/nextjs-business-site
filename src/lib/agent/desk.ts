/**
 * The "front desk" operations of the site, shared by the page's own booking form and the
 * in-browser agent network (public/site-actions.js and public/bridge/bridge-actions.js).
 *
 * Everything here is framework-free so it can be bundled for the browser runtime
 * (scripts/build-agent.mjs writes public/js/lumen-desk.js) and unit tested in Node.
 * Business rules are not copied: validation is the same Zod schema the API route uses.
 */
import { validateBooking, type BookingErrorCode, type BookingInput } from "../booking";
import { en } from "../dictionaries/en";
import { tr } from "../dictionaries/tr";
import { SERVICE_IDS, TIME_SLOTS, site, type ServiceId, type TimeSlot } from "../site";

export const MAX_DAYS_AHEAD = 90;
const UPCOMING_DAYS = 14;
const DAY_MS = 86_400_000;

type Bilingual = { en: string; tr: string };

export type BookingRequestArgs = {
  name: string;
  phone: string;
  email?: string;
  service: string;
  date: string;
  slot: string;
  message?: string;
  consent: boolean;
};

export type LatestRequest = {
  reference: string;
  service: ServiceId;
  date: string;
  slot: TimeSlot;
  source: "form" | "assistant";
};

export type CheckResult =
  | {
      ok: true;
      summary: {
        service: string;
        date: string;
        time: string;
        name: string;
        phone: string;
        email: string;
        message: string;
      };
    }
  | {
      ok: false;
      reason: string;
      field: string;
      errors: Partial<Record<string, BookingErrorCode>>;
      messages: Partial<Record<string, string>>;
    };

export type SubmitResult =
  | { ok: true; reference: string; summary: Extract<CheckResult, { ok: true }>["summary"]; next: string }
  | Extract<CheckResult, { ok: false }>
  | { ok: false; reason: string; field?: undefined };

/** Fired on window after any successful request, from the form or the assistant. */
export const SENT_EVENT = "lumen:booking-sent";

const STATE_KEY = Symbol.for("lumen-home-services.desk-state");

type SharedState = { latest: LatestRequest | null };

/**
 * One state object per page, even when two copies of this module are loaded (the
 * Next.js bundle used by the form and the standalone bundle used by the agent runtime).
 */
function sharedState(): SharedState {
  const holder = globalThis as unknown as Record<symbol, SharedState | undefined>;
  if (!holder[STATE_KEY]) holder[STATE_KEY] = { latest: null };
  return holder[STATE_KEY]!;
}

function utcDay(now: Date): number {
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

export function isoDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** "Tue, Dec 29, 2026": the weekday spelled out so the model never has to work it out. */
export function dateLabel(iso: string, locale: "en" | "tr" = "en"): string {
  const t = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(t)) return iso;
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(t));
}

function bilingual(pick: (d: typeof en) => string): Bilingual {
  return { en: pick(en), tr: pick(tr) };
}

/** Public facts about the business plus the booking rules, worked out from the clock. */
export function businessInfo(now: Date = new Date()) {
  const today = utcDay(now);
  const last = today + MAX_DAYS_AHEAD * DAY_MS;
  const upcomingDays = [];
  for (let i = 0; i < UPCOMING_DAYS; i++) {
    const iso = isoDate(today + i * DAY_MS);
    upcomingDays.push({ date: iso, label: dateLabel(iso) });
  }
  return {
    business: {
      name: site.name,
      city: site.city,
      serviceArea: bilingual(() => site.city),
      phone: site.phone,
      email: site.email,
      openingHours: bilingual((d) => d.contact.hours),
      note: bilingual((d) => d.footer.demo),
    },
    services: SERVICE_IDS.map((id) => ({
      id,
      name: bilingual((d) => d.services.items[id].name),
      description: bilingual((d) => d.services.items[id].description),
    })),
    timeSlots: TIME_SLOTS.map((id) => ({ id, label: bilingual((d) => d.booking.slots[id]) })),
    howItWorks: { en: en.howItWorks.steps, tr: tr.howItWorks.steps },
    booking: {
      what: bilingual((d) => d.booking.intro),
      today: isoDate(today),
      todayLabel: dateLabel(isoDate(today)),
      firstDate: isoDate(today),
      lastDate: isoDate(last),
      lastDateLabel: dateLabel(isoDate(last)),
      upcomingDays,
      needs: ["name", "phone", "service", "date", "slot", "consent to be contacted"],
      optional: ["email", "message"],
      pageLink: "#booking",
    },
  };
}

export type BusinessInfo = ReturnType<typeof businessInfo>;

/** Business info plus what this visitor already sent from this page. */
export function pageState(now: Date = new Date()) {
  const lang = typeof document !== "undefined" ? document.documentElement?.lang || "en" : "en";
  return {
    ...businessInfo(now),
    pageLanguage: lang === "tr" ? "tr" : "en",
    latestRequestOnThisPage: sharedState().latest ? { ...sharedState().latest! } : null,
  };
}

function toInput(args: BookingRequestArgs): BookingInput {
  return {
    name: args.name,
    phone: args.phone,
    email: args.email ?? "",
    service: args.service as ServiceId,
    date: args.date,
    slot: args.slot as TimeSlot,
    message: args.message ?? "",
    consent: args.consent as true,
    website: "",
  };
}

function refusal(errors: Partial<Record<string, BookingErrorCode>>) {
  const fields = Object.keys(errors);
  const messages: Partial<Record<string, string>> = {};
  for (const f of fields) messages[f] = `${f}: ${en.booking.errors[errors[f]!]}`;
  return {
    ok: false as const,
    reason: fields.map((f) => messages[f]).join(" "),
    field: fields[0] ?? "",
    errors,
    messages,
  };
}

/**
 * Read-only check with the site's own schema. Changes nothing. The confirmation dialog
 * and the submit operation both call it first.
 */
export function checkBookingRequest(
  args: BookingRequestArgs,
  now: Date = new Date(),
  locale: "en" | "tr" = "en",
): CheckResult {
  const result = validateBooking(toInput(args), now);
  if (!result.ok) return refusal(result.errors);
  const d = result.data;
  const dict = locale === "tr" ? tr : en;
  return {
    ok: true,
    summary: {
      service: dict.services.items[d.service].name,
      date: `${d.date} (${dateLabel(d.date, locale)})`,
      time: dict.booking.slots[d.slot],
      name: d.name,
      phone: d.phone,
      email: d.email,
      message: d.message,
    },
  };
}

function remember(latest: LatestRequest) {
  sharedState().latest = latest;
  if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") {
    window.dispatchEvent(new CustomEvent(SENT_EVENT, { detail: { ...latest } }));
  }
}

export type SubmitOptions = {
  fetchImpl?: typeof fetch;
  endpoint?: string;
  source?: "form" | "assistant";
  now?: Date;
  /** Hidden honeypot value from the page's own form. The assistant never sets it. */
  honeypot?: string;
};

/**
 * Send a booking request to the site's own API (POST /api/booking), the same call the
 * page's form makes. Refusals come back as {ok:false, reason}. A network failure or an
 * unexpected answer throws, so the agent runtime reports the outcome as "unknown" and
 * never retries it.
 */
export async function submitBookingRequest(
  args: BookingRequestArgs,
  options: SubmitOptions = {},
): Promise<SubmitResult> {
  const now = options.now ?? new Date();
  const check = checkBookingRequest(args, now);
  if (!check.ok) return check;

  const fetchImpl = options.fetchImpl ?? globalThis.fetch.bind(globalThis);
  const endpoint = options.endpoint ?? "/api/booking";
  const res = await fetchImpl(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...toInput(args), website: options.honeypot ?? "" }),
  });
  let data: { ok?: boolean; reference?: string; errors?: Record<string, BookingErrorCode>; error?: string } = {};
  try {
    data = await res.json();
  } catch {
    throw new Error(`The booking endpoint answered ${res.status} without JSON; the request may or may not have been received.`);
  }
  if (res.status === 201 && data.ok && typeof data.reference === "string") {
    const latest: LatestRequest = {
      reference: data.reference,
      service: args.service as ServiceId,
      date: args.date,
      slot: args.slot as TimeSlot,
      source: options.source ?? "form",
    };
    remember(latest);
    return {
      ok: true,
      reference: data.reference,
      summary: check.summary,
      next: en.howItWorks.steps[1],
    };
  }
  if (res.status === 422 && data.errors) return refusal(data.errors);
  if (res.status === 503) {
    return {
      ok: false,
      reason: "The business could not receive requests just now, so nothing was sent. Try again later or call the phone number on the page.",
    };
  }
  if (res.status >= 400 && res.status < 500) {
    return { ok: false, reason: `The site refused the request (${data.error ?? res.status}). Nothing was sent.` };
  }
  throw new Error(`The booking endpoint answered ${res.status}; the request may or may not have been received.`);
}

/** The latest request sent from this page, if any (form or assistant). */
export function latestRequest(): LatestRequest | null {
  return sharedState().latest ? { ...sharedState().latest! } : null;
}

/** For tests only. */
export function resetDeskState() {
  sharedState().latest = null;
}

export const serviceIds = (): string[] => [...SERVICE_IDS];
export const slotIds = (): string[] => [...TIME_SLOTS];
