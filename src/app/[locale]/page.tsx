import { AssistantSection } from "@/components/AssistantSection";
import { BookingForm } from "@/components/BookingForm";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { SERVICE_IDS, site } from "@/lib/site";

function localBusinessJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description: t.meta.description,
    url: `${site.url}/${locale}`,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "TR" },
    openingHours: "Mo-Sa 08:00-20:00",
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(locale)) }}
      />

      <section className="bg-brand-50">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#booking"
              className="inline-block rounded-md bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              {t.hero.cta}
            </a>
            <a
              href="#assistant"
              className="inline-block rounded-md border border-brand-600 px-5 py-3 font-semibold text-brand-700 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              {t.hero.askCta}
            </a>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="mx-auto max-w-5xl px-4 py-16">
        <h2 id="services-title" className="text-2xl font-bold text-brand-900">
          {t.services.title}
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {SERVICE_IDS.map((id) => (
            <li key={id} className="rounded-lg border border-slate-200 p-6">
              <h3 className="text-lg font-semibold">{t.services.items[id].name}</h3>
              <p className="mt-2 text-slate-700">{t.services.items[id].description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" aria-labelledby="how-title" className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 id="how-title" className="text-2xl font-bold text-brand-900">
            {t.howItWorks.title}
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {t.howItWorks.steps.map((step, i) => (
              <li key={step} className="rounded-lg bg-white p-6 shadow-sm">
                <span className="text-sm font-semibold text-brand-600" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-slate-800">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AssistantSection t={t.assistant} locale={locale} networkUrl={`${site.url}/lumen_desk`} />

      <section id="booking" aria-labelledby="booking-title" className="mx-auto max-w-3xl px-4 py-16">
        <h2 id="booking-title" className="text-2xl font-bold text-brand-900">
          {t.booking.title}
        </h2>
        <p className="mt-2 text-slate-700">{t.booking.intro}</p>
        <div className="mt-8">
          <BookingForm t={t.booking} services={t.services.items} />
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 id="contact-title" className="text-2xl font-bold text-brand-900">
            {t.contact.title}
          </h2>
          <address className="mt-4 not-italic text-slate-800">
            <p>{site.city}</p>
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="underline hover:text-brand-700">
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="underline hover:text-brand-700">
                {site.email}
              </a>
            </p>
            <p className="mt-2 text-slate-600">{t.contact.hours}</p>
          </address>
        </div>
      </section>
    </>
  );
}
