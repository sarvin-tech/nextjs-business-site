import Link from "next/link";

import { getDictionary } from "@/lib/i18n";

export default function NotFound() {
  const t = getDictionary("en");
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-brand-900">{t.notFound.title}</h1>
      <Link href="/en" className="mt-6 inline-block underline hover:text-brand-700">
        {t.notFound.back}
      </Link>
    </div>
  );
}
