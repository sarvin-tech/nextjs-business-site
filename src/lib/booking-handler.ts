import { bookingReference, isSpam, validateBooking } from "./booking";
import type { Notifier } from "./notify";

const MAX_BODY_BYTES = 10_000;

/** Framework-free handler so it can be unit tested with a plain Request. */
export async function handleBookingRequest(
  req: Request,
  notify: Notifier,
  now: () => Date = () => new Date(),
): Promise<Response> {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ ok: false, error: "unsupported_media_type" }, { status: 415 });
  }
  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const result = validateBooking(body, now());
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const reference = bookingReference(now());
  if (isSpam(result.data)) {
    // look successful so bots learn nothing, but do not forward anything
    return Response.json({ ok: true, reference }, { status: 201 });
  }
  try {
    await notify({ ...result.data, reference });
  } catch (err) {
    console.error("[booking] notify failed", err);
    return Response.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
  return Response.json({ ok: true, reference }, { status: 201 });
}
