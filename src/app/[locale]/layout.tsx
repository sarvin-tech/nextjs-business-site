import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary, isLocale, LOCALES } from "@/lib/i18n";
import { copyrightLine, site } from "@/lib/site";

import "../globals.css";
import "../assistant.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#1d5fd1" };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      url: `/${locale}`,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={locale}>
      <head>
        {/* Lets agents and tools find the agent network published by this site. */}
        <link rel="agent-manifest" href="/agent-manifest.json" />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow"
        >
          {t.skipToContent}
        </a>
        <header className="border-b border-slate-200">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
            {/* Full page loads (not client navigation), so the in-page agent runtime boots once per page. */}
            <a href={`/${locale}`} className="text-lg font-bold text-brand-900">
              {site.name}
            </a>
            <nav aria-label="Main">
              <ul className="flex flex-wrap gap-4 text-sm text-slate-700">
                <li><a href="#services" className="hover:text-brand-700">{t.nav.services}</a></li>
                <li><a href="#how" className="hover:text-brand-700">{t.nav.howItWorks}</a></li>
                <li><a href="#assistant" className="hover:text-brand-700">{t.nav.assistant}</a></li>
                <li><a href="#booking" className="hover:text-brand-700">{t.nav.booking}</a></li>
                <li><a href="#contact" className="hover:text-brand-700">{t.nav.contact}</a></li>
              </ul>
            </nav>
            <LanguageSwitcher current={locale} label={t.languageLabel} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-600">
          <p>
            {copyrightLine(new Date().getFullYear(), site.name, t.footer.rights)}
          </p>
          <p className="mt-1">{t.footer.demo}</p>
        </footer>
      </body>
    </html>
  );
}
