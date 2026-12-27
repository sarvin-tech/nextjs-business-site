"use client";

import { useEffect, useRef, useState } from "react";

import { sampleScript, type SampleScript } from "@/lib/agent/sample";
import type { Dictionary, Locale } from "@/lib/i18n";

type Stage = "closed" | "info" | "confirm" | "sent" | "cancelled";

/**
 * "Try a sample (no key needed)": a scripted walkthrough of the assistant's flow for
 * visitors (and judges) who have no AI key. Fixed answers from the site's own data; no
 * model, no key, and no request is ever sent. The real BYOK assistant below is unchanged.
 */
export function SampleDemo({ t, locale }: { t: Dictionary["assistant"]["sample"]; locale: Locale }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [script, setScript] = useState<SampleScript | null>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (stage === "confirm") confirmRef.current?.focus();
  }, [stage]);

  function open() {
    // Built on click, so the server HTML never depends on the clock.
    setScript(sampleScript(locale));
    setStage("info");
  }

  if (stage === "closed" || !script) {
    return (
      <button
        type="button"
        onClick={open}
        data-testid="sample-open"
        className="mt-4 rounded-md border border-brand-600 px-4 py-2 font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
      >
        {t.open}
      </button>
    );
  }

  const [turn1, turn2] = script.turns;
  const summary = turn2.check.summary;
  const showTurn2 = stage !== "info";

  return (
    <div
      data-testid="sample-demo"
      role="region"
      aria-label={t.title}
      className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4"
    >
      <p className="text-sm font-semibold text-amber-900">{t.title}</p>
      <p className="mt-1 text-sm text-amber-900">{t.banner}</p>

      <ol className="mt-4 space-y-3" aria-live="polite">
        <Bubble who={t.visitor} text={turn1.user} side="user" />
        <ToolChip label={t.tool} name={turn1.tool} />
        <Bubble who={t.assistant} text={turn1.answer} side="agent" />
        {showTurn2 && (
          <>
            <Bubble who={t.visitor} text={turn2.user} side="user" />
            <ToolChip label={t.tool} name={turn2.tool} />
            <Bubble who={t.assistant} text={turn2.answer} side="agent" />
          </>
        )}
        {stage === "sent" && (
          <>
            <ToolChip label={t.tool} name={`${script.confirmTool} (${t.sampleTag})`} />
            <Bubble who={t.assistant} text={script.sent} side="agent" />
          </>
        )}
        {stage === "cancelled" && <Bubble who={t.assistant} text={script.cancelled} side="agent" />}
      </ol>

      {stage === "confirm" && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="sample-dialog-title"
          data-testid="sample-dialog"
          className="mt-4 rounded-lg border border-slate-300 bg-white p-4 shadow-md"
        >
          <h3 id="sample-dialog-title" className="font-semibold text-brand-900">
            {t.dialogTitle}
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            <code>{script.confirmTool}</code> · {t.dialogNote}
          </p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-slate-600">{t.fields.service}</dt>
            <dd>{summary.service}</dd>
            <dt className="text-slate-600">{t.fields.date}</dt>
            <dd>{summary.date}</dd>
            <dt className="text-slate-600">{t.fields.time}</dt>
            <dd>{summary.time}</dd>
            <dt className="text-slate-600">{t.fields.name}</dt>
            <dd>{summary.name}</dd>
            <dt className="text-slate-600">{t.fields.phone}</dt>
            <dd>{summary.phone}</dd>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              ref={confirmRef}
              type="button"
              onClick={() => setStage("sent")}
              className="rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
            >
              {t.confirm}
            </button>
            <button
              type="button"
              onClick={() => setStage("cancelled")}
              className="rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {stage === "info" && (
          <button
            type="button"
            onClick={() => setStage("confirm")}
            className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            {t.next}
          </button>
        )}
        {(stage === "sent" || stage === "cancelled") && (
          <button
            type="button"
            onClick={open}
            className="rounded-md border border-brand-600 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-white"
          >
            {t.restart}
          </button>
        )}
        <button
          type="button"
          onClick={() => setStage("closed")}
          className="rounded-md px-4 py-2 text-sm font-semibold text-slate-700 underline hover:text-slate-900"
        >
          {t.close}
        </button>
      </div>
    </div>
  );
}

function Bubble({ who, text, side }: { who: string; text: string; side: "user" | "agent" }) {
  return (
    <li className={side === "user" ? "ml-8 rounded-lg bg-white p-3" : "mr-8 rounded-lg bg-brand-50 p-3"}>
      <span className="block text-xs font-semibold text-slate-600">{who}</span>
      <span className="text-sm text-slate-800">{text}</span>
    </li>
  );
}

function ToolChip({ label, name }: { label: string; name: string }) {
  return (
    <li className="mr-8 text-xs text-slate-600">
      {label}: <code className="rounded bg-white px-1 py-0.5">{name}</code>
    </li>
  );
}
