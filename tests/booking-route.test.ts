import { describe, expect, it, vi } from "vitest";

import { handleBookingRequest } from "@/lib/booking-handler";
import { webhookNotifier } from "@/lib/notify";

const now = () => new Date("2026-03-10T09:00:00Z");
const body = {
  name: "Mehmet Kaya",
  phone: "0532 111 22 33",
  service: "electrical",
  date: "2026-03-11",
  slot: "evening",
  consent: true,
};

function post(payload: unknown, contentType = "application/json") {
  return new Request("http://localhost/api/booking", {
    method: "POST",
    headers: { "content-type": contentType },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

describe("POST /api/booking", () => {
  it("returns 201 with a reference and notifies", async () => {
    const notify = vi.fn().mockResolvedValue(undefined);
    const res = await handleBookingRequest(post(body), notify, now);
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.reference).toMatch(/^REQ-260310-/);
    expect(notify).toHaveBeenCalledWith(
      expect.objectContaining({ service: "electrical", reference: json.reference }),
    );
  });

  it("returns 422 with field error codes", async () => {
    const notify = vi.fn();
    const res = await handleBookingRequest(post({ ...body, phone: "x" }), notify, now);
    expect(res.status).toBe(422);
    expect(await res.json()).toEqual({ ok: false, errors: { phone: "phone" } });
    expect(notify).not.toHaveBeenCalled();
  });

  it("rejects bad JSON, wrong content type and huge bodies", async () => {
    const notify = vi.fn();
    expect((await handleBookingRequest(post("{oops"), notify, now)).status).toBe(400);
    expect((await handleBookingRequest(post("a=b", "text/plain"), notify, now)).status).toBe(415);
    expect((await handleBookingRequest(post("x".repeat(20_000)), notify, now)).status).toBe(413);
  });

  it("pretends success for honeypot hits without notifying", async () => {
    const notify = vi.fn();
    const res = await handleBookingRequest(post({ ...body, website: "spam" }), notify, now);
    expect(res.status).toBe(201);
    expect(notify).not.toHaveBeenCalled();
  });

  it("returns 503 when the notifier fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const notify = vi.fn().mockRejectedValue(new Error("down"));
    expect((await handleBookingRequest(post(body), notify, now)).status).toBe(503);
  });
});

describe("webhookNotifier", () => {
  const booking = { ...body, email: "", message: "", website: "", consent: true as const, reference: "REQ-1" } as const;

  it("posts JSON to the webhook", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    await webhookNotifier("https://hooks.example/x", fetchImpl)(booking as never);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://hooks.example/x");
    expect(JSON.parse(init.body).reference).toBe("REQ-1");
  });

  it("throws on a non-2xx webhook response", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 500 }));
    await expect(webhookNotifier("https://hooks.example/x", fetchImpl)(booking as never)).rejects.toThrow("500");
  });

  it("only logs when no webhook is configured", async () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const fetchImpl = vi.fn();
    await webhookNotifier(undefined, fetchImpl)(booking as never);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalled();
  });
});
