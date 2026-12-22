import type { Booking } from "./booking";

export type Notifier = (booking: Booking & { reference: string }) => Promise<void>;

/**
 * Sends the booking to BOOKING_WEBHOOK_URL (Slack, n8n, a CRM...) when it is set.
 * Without it, the request is only logged, which is enough for local development.
 */
export function webhookNotifier(
  url: string | undefined = process.env.BOOKING_WEBHOOK_URL,
  fetchImpl: typeof fetch = fetch,
): Notifier {
  return async (booking) => {
    if (!url) {
      console.info(`[booking] ${booking.reference} ${booking.service} ${booking.date} ${booking.slot}`);
      return;
    }
    const res = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(booking),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  };
}
