# nextjs-business-site

[![CI](https://github.com/sarvin-tech/nextjs-business-site/actions/workflows/ci.yml/badge.svg)](https://github.com/sarvin-tech/nextjs-business-site/actions/workflows/ci.yml)

A bilingual (English / Turkish) website for a small service business, with a
booking-request form that is validated on both the client and the server.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Zod. The business,
"Lumen Home Services", is fictional; swap the texts in `src/lib/dictionaries/` and the
details in `src/lib/site.ts` to reuse it.

## Screenshots

Taken with headless Chromium from a local production build (`npm run build && npm start`).

<p>
  <img src="docs/screenshots/home-en.png" alt="English home page: hero and services" width="640">
  <img src="docs/screenshots/booking-errors-tr-mobile.png" alt="Turkish booking form on a phone, with validation errors after an empty submit" width="220">
</p>

## Features

- **EN/TR routes**: `/en` and `/tr`, statically generated; `/` redirects to `/en`.
  Translations are typed, so a missing Turkish key fails the type check.
- **Sections**: hero, services, how it works, booking request, contact.
- **Booking form**: one Zod schema shared by the browser and the `POST /api/booking`
  route handler. Field errors come back as codes and are shown in the visitor's language.
  Rules: name, phone format, optional email, service from a fixed list, date from today
  up to 90 days ahead, time slot, message length, consent. A honeypot field quietly
  drops simple bots.
- **Delivery**: valid requests are POSTed to `BOOKING_WEBHOOK_URL` (Slack, n8n, a CRM...)
  or just logged when it is not set.
- **SEO**: per-locale title/description, canonical and `hreflang` alternates, Open Graph,
  `LocalBusiness` JSON-LD, `sitemap.xml` and `robots.txt`.
- **Accessibility basics**: skip link, `lang` per page, landmark and labelled sections,
  real `<label>`s, `aria-invalid` + `aria-describedby` on errors, focus moved to the first
  invalid field, a polite live region for the result, visible focus styles, reduced-motion
  friendly scrolling.
- Basic security headers and no `X-Powered-By`.

## Example

Real responses from the production build:

```text
$ curl -X POST localhost:3000/api/booking -H 'content-type: application/json' \
    -d '{"name":"Test User","phone":"+90 532 111 22 33","service":"plumbing",
         "date":"2026-12-28","slot":"morning","consent":true}'
{"ok":true,"reference":"REQ-261223-V809"}

$ curl -X POST localhost:3000/api/booking -H 'content-type: application/json' -d '{"name":"T"}'
{"ok":false,"errors":{"name":"name","phone":"required","service":"required","date":"required","slot":"required","consent":"required"}}
```

Production build output:

```text
Route (app)
┌ ○ /_not-found
├   /[locale]
│ ├ ● /en
│ └ ● /tr
├ ƒ /api/booking
├ ○ /robots.txt
└ ○ /sitemap.xml
```

## Quickstart

```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

Other scripts:

```bash
npm run lint           # ESLint (next/core-web-vitals + TypeScript rules)
npm run typecheck      # route types + tsc --noEmit
npm test               # Vitest
npm run build          # production build
```

## Architecture

```mermaid
flowchart LR
    V[Visitor] --> P["/en or /tr page (static)"]
    P --> F[BookingForm]
    F -->|client check| Z[Zod schema in lib/booking.ts]
    F -->|POST JSON| R["/api/booking route"]
    R --> H[handleBookingRequest]
    H -->|server check| Z
    H --> N[notify: webhook or log]
    N --> W[BOOKING_WEBHOOK_URL: Slack, n8n, CRM]
```

```text
src/
  app/
    [locale]/layout.tsx    <html lang>, header, language switcher, metadata per locale
    [locale]/page.tsx      page sections + JSON-LD
    api/booking/route.ts   thin route handler
    sitemap.ts, robots.ts
  components/
    BookingForm.tsx        client component, validates before sending
    LanguageSwitcher.tsx
  lib/
    booking.ts             Zod schema, error codes, reference ids
    booking-handler.ts     request handling with no Next.js imports (easy to test)
    notify.ts              webhook / log notifier
    i18n.ts, dictionaries/ typed EN and TR texts
    site.ts                business details, service ids, time slots
```

The route handler is a two-line wrapper around `handleBookingRequest(request, notify)`,
which takes a standard `Request` and returns a `Response`. Tests call it directly with
a mocked notifier.

## Tests

31 Vitest tests:

- schema: valid input, every rejection rule, date window, honeypot, reference format
- API: 201 / 422 / 400 / 413 / 415 / 503 paths, notifier not called on invalid or spam
- webhook notifier with a mocked `fetch`
- EN and TR dictionaries have identical keys and no empty strings
- sitemap and robots output

## License

MIT, see [LICENSE](LICENSE).
