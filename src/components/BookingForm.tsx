"use client";

import { useEffect, useId, useState, type FormEvent } from "react";

import { SENT_EVENT, submitBookingRequest, type LatestRequest } from "@/lib/agent/desk";
import { validateBooking, type BookingErrorCode } from "@/lib/booking";
import type { Dictionary } from "@/lib/i18n";
import { SERVICE_IDS, TIME_SLOTS } from "@/lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; reference: string; byAssistant: boolean }
  | { kind: "error" };
type FieldErrors = Partial<Record<string, BookingErrorCode>>;

const inputClass =
  "mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600 aria-[invalid=true]:border-red-600";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

type ServiceNames = Record<(typeof SERVICE_IDS)[number], { name: string }>;

export function BookingForm({ t, services }: { t: Dictionary["booking"]; services: ServiceNames }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const id = useId();

  // A request the assistant sends shows up here, where the form's own result would.
  // Only the status line changes: what the visitor may be typing in the form stays.
  useEffect(() => {
    function onSent(event: Event) {
      const detail = (event as CustomEvent<LatestRequest>).detail;
      if (detail?.source !== "assistant") return;
      setErrors({});
      setStatus({ kind: "done", reference: detail.reference, byAssistant: true });
    }
    window.addEventListener(SENT_EVENT, onSent);
    return () => window.removeEventListener(SENT_EVENT, onSent);
  }, []);

  const fieldProps = (name: string) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  const errorFor = (name: string) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-1 text-sm text-red-700">
        {t.errors[errors[name]!]}
      </p>
    ) : null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      service: String(fd.get("service") ?? ""),
      date: String(fd.get("date") ?? ""),
      slot: String(fd.get("slot") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
    };

    const local = validateBooking(payload);
    if (!local.ok) {
      setErrors(local.errors);
      const first = Object.keys(local.errors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      // Same function the assistant's submit_booking_request action calls.
      const result = await submitBookingRequest(
        {
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          service: payload.service,
          date: payload.date,
          slot: payload.slot,
          message: payload.message,
          consent: payload.consent,
        },
        { source: "form", honeypot: payload.website },
      );
      if (result.ok) {
        form.reset();
        setStatus({ kind: "done", reference: result.reference, byAssistant: false });
      } else if ("errors" in result && result.errors) {
        setErrors(result.errors);
        setStatus({ kind: "idle" });
      } else {
        setStatus({ kind: "error" });
      }
    } catch {
      setStatus({ kind: "error" });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className="block text-sm font-medium text-slate-800">
          {t.fields.name}
        </label>
        <input type="text" autoComplete="name" required className={inputClass} {...fieldProps("name")} />
        {errorFor("name")}
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-slate-800">
          {t.fields.phone}
        </label>
        <input type="tel" autoComplete="tel" required className={inputClass} {...fieldProps("phone")} />
        {errorFor("phone")}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="block text-sm font-medium text-slate-800">
          {t.fields.email}
        </label>
        <input type="email" autoComplete="email" className={inputClass} {...fieldProps("email")} />
        {errorFor("email")}
      </div>

      <div>
        <label htmlFor={`${id}-service`} className="block text-sm font-medium text-slate-800">
          {t.fields.service}
        </label>
        <ServiceSelect t={t} services={services} props={fieldProps("service")} />
        {errorFor("service")}
      </div>

      <div>
        <label htmlFor={`${id}-date`} className="block text-sm font-medium text-slate-800">
          {t.fields.date}
        </label>
        <input type="date" min={today()} required className={inputClass} {...fieldProps("date")} />
        {errorFor("date")}
      </div>

      <fieldset>
        <legend className="block text-sm font-medium text-slate-800">{t.fields.slot}</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {TIME_SLOTS.map((slot) => (
            <label key={slot} className="flex items-center gap-2 text-sm text-slate-800">
              <input
                type="radio"
                name="slot"
                value={slot}
                aria-describedby={errors.slot ? `${id}-slot-error` : undefined}
                className="h-4 w-4 accent-brand-600"
              />
              {t.slots[slot]}
            </label>
          ))}
        </div>
        {errorFor("slot")}
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="block text-sm font-medium text-slate-800">
          {t.fields.message}
        </label>
        <textarea rows={4} maxLength={1000} className={inputClass} {...fieldProps("message")} />
        {errorFor("message")}
      </div>

      {/* honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-2 text-sm text-slate-800">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-brand-600" {...fieldProps("consent")} />
          {t.fields.consent}
        </label>
        {errorFor("consent")}
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="rounded-md bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:opacity-60"
        >
          {status.kind === "sending" ? t.sending : t.submit}
        </button>
        <p role="status" aria-live="polite" className="mt-3 text-sm">
          {status.kind === "done" && (
            <span className="text-green-800">
              {(status.byAssistant ? t.successAssistant : t.success).replace("{id}", status.reference)}
            </span>
          )}
          {status.kind === "error" && <span className="text-red-700">{t.failure}</span>}
        </p>
      </div>
    </form>
  );
}

function ServiceSelect({
  t,
  services,
  props,
}: {
  t: Dictionary["booking"];
  services: ServiceNames;
  props: Record<string, unknown> & { id: string; name: string };
}) {
  return (
    <select defaultValue="" required className={inputClass} {...props}>
      <option value="" disabled>
        {t.fields.servicePlaceholder}
      </option>
      {SERVICE_IDS.map((sid) => (
        <option key={sid} value={sid}>
          {services[sid].name}
        </option>
      ))}
    </select>
  );
}
