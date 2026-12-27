# nextjs-business-site · Lumen Desk

[![CI](https://github.com/sarvin-tech/nextjs-business-site/actions/workflows/ci.yml/badge.svg)](https://github.com/sarvin-tech/nextjs-business-site/actions/workflows/ci.yml)

A bilingual (English / Turkish) website for a small home-services business, with a
booking-request form and **Lumen Desk**, an in-browser agent network that answers
visitors' questions from the site's own data and sends a visit request for them after
they confirm it. The site is an *open agentic website*: it publishes its agent network
as public files that follow the
[Minimum Viable Specification for a Worldwide Agentic Web](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md)
(MVP profile 0.3), so other agentic websites can load and run it too.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Zod. The business,
"Lumen Home Services", is fictional; swap the texts in `src/lib/dictionaries/` and the
details in `src/lib/site.ts` to reuse it.

- **Live site:** https://lumen-desk-eight.vercel.app/en (Turkish: https://lumen-desk-eight.vercel.app/tr)
- **Agent network URL:** `https://lumen-desk-eight.vercel.app/lumen_desk` (opening it returns the network definition JSON, the same as `/lumen_desk.network.json`)
- **Manifest:** https://lumen-desk-eight.vercel.app/agent-manifest.json

## Screenshots

Taken with headless Chromium from a local production build (`npm run build && npm start`).

<p>
  <img src="docs/screenshots/home-en.png" alt="English home page: hero and services" width="640">
  <img src="docs/screenshots/booking-errors-tr-mobile.png" alt="Turkish booking form on a phone, with validation errors after an empty submit" width="220">
</p>
<p>
  <img src="docs/screenshots/assistant-en.png" alt="The Lumen Desk assistant section with the chat, the agents panel and the AI model settings" width="640">
  <img src="docs/screenshots/confirm-dialog-tr.png" alt="Turkish confirmation dialog listing the visit request details before anything is sent" width="640">
</p>

## Why an agent network on a small business site

A plumber or an electrician gets the same questions every day: what do you fix, do you
work on Saturdays, can someone come tomorrow morning. A chatbot subscription or a monthly
model bill rarely makes sense for a one-van business. Here the business publishes what its
assistant knows and is allowed to do, and the **visitor brings the model and the key**:
the site itself pays for no model calls and holds no provider key.

## What the assistant does

- Answers in English or Turkish (it replies in the visitor's language) about services,
  opening hours, the service area, time slots and how a request works. Every fact comes
  from a site action that reads the same data the page renders; nothing is copied into
  the prompts.
- Turns "next Tuesday morning" into a real date: the business-info action returns today,
  the next 14 days with weekdays and the last bookable day.
- Checks a visit request with the **same Zod schema** the booking form and the
  `POST /api/booking` route use, and tells the visitor exactly what is missing.
- Sends the request only after a confirmation dialog that shows the details in the
  page's language. The browser runtime, not the model, opens that dialog. The result
  then shows up in the booking section, where the form's own result would.
- Says plainly what the business cannot do here (prices or quotes, payments, exact
  appointment times, emergency call-outs, changing or tracking a request) and points to
  the phone number and email instead.

## Agent network

| Agent | Job | Website tools |
| --- | --- | --- |
| `lumen_desk_assistant` (front agent) | Talks to the visitor, reads business facts, collects missing details | `website_get_business_info`, `website_check_booking_request`, delegates to `lumen_bookings` |
| `lumen_bookings` | The only agent that can send a request; checks first, never asks the visitor itself | `website_check_booking_request`, `website_submit_booking_request` |

| Site action | Effect | Wraps |
| --- | --- | --- |
| `get_business_info` | read | `pageState()` in `src/lib/agent/desk.ts` (services, hours, slots, dates, this visitor's latest request reference) |
| `check_booking_request` | read | `checkBookingRequest()`: the shared Zod schema in `src/lib/booking.ts` |
| `submit_booking_request` | irreversible (visitor confirms) | `submitBookingRequest()`: `POST /api/booking`, the same function the form calls |

Splitting the send action into its own agent keeps the front agent from sending anything
by mistake. A timeout or a non-JSON answer from the API is reported as an *unknown*
outcome and never retried; a refusal says that nothing was sent.

### Called by other agentic websites

Another agentic website can add `https://lumen-desk-eight.vercel.app/lumen_desk` as a partner tool. Its visitor's
browser then loads this network after the visitor agrees, and runs it on that visitor's
own model and key. Through the action bridge (`public/bridge/`), such callers get one
read-only action, `get_business_info`, shared with every origin because it returns only
what the public page shows. Visit requests cannot be sent from another site: personal
details stay on this site's own page, and the assistant points the visitor to it.

## How it is built

```text
public/                            served as-is at the site root
  agent-manifest.json              the agent-site manifest (networks, router, peer policy, actions)
  lumen_desk.hocon                 the network source (Neuro SAN HOCON subset)
  lumen_desk.network.json          resolved network, generated from the HOCON
  links.json, agent-mcp.json       peer-link map and discovery metadata
  .well-known/nsdeploy*.json       optional discovery files (generated)
  site-actions.js                  registers the three site actions with the runtime
  site.js                          mounts the runtime in #agent-app, bilingual confirm dialog
  bridge/                          action bridge other sites load in a hidden frame
  runtime/                         the browser runtime, an unchanged copy (Apache-2.0, see runtime/LICENSE.txt)
  js/lumen-desk.js                 generated by scripts/build-agent.mjs (git-ignored)
scripts/build-agent.mjs            bundles src/lib/agent/desk.ts for the browser runtime
src/
  lib/agent/desk.ts                front-desk operations shared by the form and the assistant
  components/AssistantSection.tsx  mount point; imports /site.js after hydration
  components/BookingForm.tsx       uses submitBookingRequest(), shows assistant-sent requests
  app/assistant.css                assistant styles in the site's palette
  lib/booking.ts, booking-handler.ts, notify.ts, site.ts, dictionaries/
tests/
  *.test.ts                        Vitest: schema, API route, SEO, desk operations
  agent/*.test.mjs                 Node tests: network + manifest + actions + dialog + bridge with the real runtime
```

Headers (see `next.config.ts`): `Access-Control-Allow-Origin: *` on the public agent files
only; a locked-down Content-Security-Policy on `runtime/sandbox-worker.js`;
`X-Frame-Options: DENY` everywhere except `bridge/`, which callers frame.

The page keeps working without the assistant: the runtime is imported only after the page
has loaded, and if it fails the status line says so and the form is still there.

## Try it

No key? Choose **Try a sample (no key needed)** under **Ask Lumen Desk**. It plays a
scripted sample in English or Turkish (fixed answers built from the site's own data, then
the `submit_booking_request` confirmation dialog, then the result). It uses no AI model and
no key, and it never sends a booking request. The steps below are for the real assistant.

1. Open the live site and scroll to **Ask Lumen Desk**.
2. Open **⚙ AI model settings** and connect a provider (or paste a key from any
   OpenAI-compatible provider that allows browser calls). Use a key with a low spending
   limit. The key is stored only in this browser, for this site, and sent only to that
   provider.

   A free option: a [Groq](https://console.groq.com/keys) key. Paste it and the panel
   fills in Groq's address (`https://api.groq.com/openai/v1`). Then set **Model** to
   `qwen/qwen3.8-27b`, the Groq model this network was tested with end to end in English
   and Turkish (with the default `openai/gpt-oss-120b`, some booking turns ended with an
   empty answer in our test). Groq's free tier allows about 8,000 tokens a minute, and a
   visit request takes 6–8 model calls, so a long turn can stop with "limit reached":
   wait a minute and send again. The confirmation dialog still comes before anything is
   sent.
3. Try the sample queries:
   - "Which services do you offer, and are you open on Saturdays?"
   - "Yarın sabah tesisat için gelebilir misiniz? Nasıl talep oluşturabilirim?"
   - "I'd like a plumbing visit next Tuesday morning. My name is Deniz Kaya, phone +90 532 111 22 33, and you may call me." (a confirmation dialog opens before anything is sent)
   - "Can you fix my car's brakes?" (it declines and says what it can do)
4. When you are done, choose **Delete setup** under *Advanced settings (optional)* and
   close the tab.

Your messages, and the page data the assistant reads, go to the provider you choose.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000 (also bundles public/js/lumen-desk.js)
```

Other scripts:

```bash
npm run lint           # ESLint (next/core-web-vitals + TypeScript rules)
npm run typecheck      # route types + tsc --noEmit
npm test               # Vitest
npm run test:agent     # Node tests for the agent network, with the real runtime and a scripted model
npm run build          # bundles the desk module, then the production build
```

After changing `public/lumen_desk.hocon` or `public/agent-manifest.json`, rebuild the
network with the build script from the
[agentic-web repository](https://github.com/cognizant-ai-labs/agentic-web)
(CI pins the commit in `.github/workflows/ci.yml` and runs it with `--check`):

```bash
node <agentic-web>/skills/agentify-website/scripts/build_network.mjs \
  public/lumen_desk.hocon --manifest public/agent-manifest.json
```

The repository's conformance check runs against a local production build too:

```bash
npm run build && npm start
node <agentic-web>/conformance/check_site.mjs http://localhost:3000/ --local-site
```

## Booking API

```text
$ curl -X POST localhost:3000/api/booking -H 'content-type: application/json' \
    -d '{"name":"Test User","phone":"+90 532 111 22 33","service":"plumbing",
         "date":"2026-12-28","slot":"morning","consent":true}'
{"ok":true,"reference":"REQ-261223-V809"}

$ curl -X POST localhost:3000/api/booking -H 'content-type: application/json' -d '{"name":"T"}'
{"ok":false,"errors":{"name":"name","phone":"required","service":"required","date":"required","slot":"required","consent":"required"}}
```

Valid requests are POSTed to `BOOKING_WEBHOOK_URL` (Slack, n8n, a CRM...) or only logged
when it is not set. The public demo deployment sets no webhook, so requests sent there,
from the form or the assistant, are only logged and reach no real business.

## Other features

- **EN/TR routes**: `/en` and `/tr`, statically generated; `/` redirects to `/en`.
  Translations are typed, so a missing Turkish key fails the type check.
- **SEO**: per-locale title/description, canonical and `hreflang` alternates, Open Graph,
  `LocalBusiness` JSON-LD, `sitemap.xml`, `robots.txt`, and a
  `<link rel="agent-manifest">` for agents.
- **Accessibility basics**: skip link, `lang` per page, labelled sections, real
  `<label>`s, `aria-invalid` + `aria-describedby` on errors, focus moved to the first
  invalid field, polite live region for the result, focus kept in the chat after the
  confirmation dialog.

## Limits

- The network runs only while the page is open (tab-scoped), on the visitor's own key.
  A visitor without a key can still use the form.
- The LLM provider must allow browser calls (CORS).
- The network file, including its instructions, is public by design.
- Other sites get only the public business facts; they cannot send a request.
- The runtime UI (settings panel, agent panel) is in English; the assistant's answers,
  the greeting and the confirmation dialog follow the page language.

## License

MIT, see [LICENSE](LICENSE). `public/runtime/` and `tests/agent/stubs/` are unchanged
copies from [cognizant-ai-labs/agentic-web](https://github.com/cognizant-ai-labs/agentic-web)
under the Apache License 2.0 (`public/runtime/LICENSE.txt`).

---
Built by [Sarvin Behyad](https://sarvinbehyad.com) · [ASAMENTIS](https://asamentis.com)
