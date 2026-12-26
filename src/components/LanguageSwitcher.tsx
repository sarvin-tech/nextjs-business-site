import { LOCALES, type Locale } from "@/lib/i18n";

const LABELS: Record<Locale, string> = { en: "English", tr: "Türkçe" };

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex gap-2 text-sm">
        {LOCALES.map((locale) => (
          <li key={locale}>
            <a
              href={`/${locale}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              className={
                locale === current
                  ? "rounded px-2 py-1 font-semibold text-brand-900 underline"
                  : "rounded px-2 py-1 text-slate-600 hover:text-brand-700"
              }
            >
              {LABELS[locale]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
