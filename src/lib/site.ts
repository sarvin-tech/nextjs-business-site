export const SERVICE_IDS = ["plumbing", "electrical", "installation", "maintenance"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const TIME_SLOTS = ["morning", "afternoon", "evening"] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

export const site = {
  name: "Lumen Home Services",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  phone: "+90 312 000 00 00",
  email: "hello@example.com",
  city: "Ankara",
};
