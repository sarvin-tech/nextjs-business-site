"use client";

import { useEffect } from "react";

import type { Dictionary, Locale } from "@/lib/i18n";

import { SampleDemo } from "./SampleDemo";

/**
 * The mount point for the in-browser agent runtime (public/site.js).
 *
 * The slots stay empty in the server HTML; site.js is imported only after hydration, so
 * the runtime fills them without React seeing a mismatch. If the runtime fails to load,
 * the status line says so and the booking form keeps working.
 */
export function AssistantSection({
  t,
  networkUrl,
  locale,
}: {
  t: Dictionary["assistant"];
  networkUrl: string;
  locale: Locale;
}) {
  useEffect(() => {
    // Plain ES module served from /public; the bundler must not touch it.
    import(/* webpackIgnore: true */ "/site.js" as string).catch((error: unknown) => {
      const status = document.querySelector("#assistant-status");
      if (status) status.textContent = t.connecting;
      console.error("Assistant module failed to load", error);
    });
  }, [t.connecting]);

  return (
    <section id="assistant" aria-labelledby="assistant-heading" className="mx-auto max-w-5xl px-4 py-16">
      <h2 id="assistant-heading" className="text-2xl font-bold text-brand-900">
        {t.title}
      </h2>
      <p className="mt-2 max-w-3xl text-slate-700">{t.intro}</p>
      <p className="assistant-note mt-2 max-w-3xl text-sm text-slate-600">{t.note}</p>
      <SampleDemo t={t.sample} locale={locale} />
      <p id="assistant-status" role="status" className="mt-3 text-sm text-slate-700">
        {t.connecting}
      </p>
      <div id="agent-app" className="mt-4">
        <div data-ns-slot="header"></div>
        <div className="assistant-panels">
          <div data-ns-slot="chat"></div>
          <div data-ns-slot="agents"></div>
        </div>
        <div data-ns-slot="settings"></div>
      </div>
      <p className="mt-4 text-xs text-slate-500">
        {t.forAgents} <code className="break-all">{networkUrl}</code>
      </p>
    </section>
  );
}
