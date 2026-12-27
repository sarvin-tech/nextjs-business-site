export const SERVICE_IDS = ["plumbing", "electrical", "installation", "maintenance"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const TIME_SLOTS = ["morning", "afternoon", "evening"] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

/**
 * Public URL for canonical links, Open Graph, the sitemap and the agent network URL.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel the project's production domain is used.
 */
export function siteUrl(
  env: { NEXT_PUBLIC_SITE_URL?: string; VERCEL_PROJECT_PRODUCTION_URL?: string } = {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  },
): string {
  const raw =
    env.NEXT_PUBLIC_SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
  return raw.replace(/\/$/, "");
}

export const site = {
  name: "Lumen Home Services",
  url: siteUrl(),
  phone: "+90 312 000 00 00",
  email: "hello@example.com",
  city: "Ankara",
};

/**
 * The footer's copyright line as one string, so no renderer or text extractor can drop
 * the spaces between the year, the name and the rights notice.
 */
export function copyrightLine(year: number, name: string, rights: string): string {
  return `© ${year} ${name}. ${rights}`;
}
