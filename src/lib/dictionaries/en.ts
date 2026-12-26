export const en = {
  meta: {
    title: "Lumen Home Services | Repairs and installation in Ankara",
    description:
      "Plumbing, electrical work, appliance installation and yearly maintenance for homes and small offices in Ankara. Request a visit online.",
  },
  nav: { services: "Services", howItWorks: "How it works", assistant: "Assistant", booking: "Book a visit", contact: "Contact" },
  skipToContent: "Skip to main content",
  languageLabel: "Language",
  hero: {
    title: "Home repairs, done properly the first time",
    subtitle:
      "Licensed technicians for plumbing, electrical work and installations. Tell us what you need and we'll call you back to confirm a time.",
    cta: "Request a visit",
    askCta: "Ask the assistant",
  },
  services: {
    title: "Services",
    items: {
      plumbing: { name: "Plumbing", description: "Leaks, blocked drains, taps, water heaters." },
      electrical: { name: "Electrical", description: "Sockets, lighting, fuse boxes, safety checks." },
      installation: { name: "Installation", description: "Appliances, fixtures, shelving and mounting." },
      maintenance: { name: "Yearly maintenance", description: "One visit a year to catch problems early." },
    },
  },
  howItWorks: {
    title: "How it works",
    steps: [
      "Send a request with the service and a preferred day.",
      "We call you to confirm the time and a price range.",
      "A technician visits, fixes it and explains what was done.",
    ],
  },
  booking: {
    title: "Request a visit",
    intro: "No payment now. We'll contact you to confirm.",
    fields: {
      name: "Full name",
      phone: "Phone",
      email: "Email (optional)",
      service: "Service",
      servicePlaceholder: "Choose a service",
      date: "Preferred date",
      slot: "Preferred time",
      message: "What do you need? (optional)",
      consent: "I agree to be contacted about this request.",
    },
    slots: { morning: "Morning (9–12)", afternoon: "Afternoon (12–17)", evening: "Evening (17–20)" },
    submit: "Send request",
    sending: "Sending…",
    success: "Thanks! Your request was received. Reference: {id}",
    successAssistant: "The assistant sent your request. Reference: {id}",
    failure: "Something went wrong. Please try again or call us.",
    errors: {
      required: "This field is required.",
      name: "Please enter your name (2–80 characters).",
      phone: "Please enter a valid phone number.",
      email: "Please enter a valid email address.",
      service: "Please choose a service.",
      date: "Please pick a date from today up to 90 days ahead.",
      slot: "Please choose a time.",
      message: "Please keep the message under 1000 characters.",
      consent: "Please confirm we may contact you.",
    },
  },
  assistant: {
    title: "Ask Lumen Desk",
    intro:
      "Ask about our services, hours and service area in English or Turkish, or let the assistant fill in a visit request for you. You review and confirm the request before it is sent.",
    note:
      "The assistant runs in your browser on the AI provider and key you choose in the settings below; your key stays in this browser and is sent only to that provider. Your messages and the page data the assistant reads go to that provider too. You can delete the saved setup in the settings at any time.",
    connecting:
      "Connecting the assistant… If this message stays, the assistant could not load. You can still use the booking form directly.",
    forAgents: "For other agentic websites: this page publishes its agent network at",
  },
  contact: { title: "Contact", hours: "Mon–Sat, 08:00–20:00" },
  footer: { rights: "All rights reserved.", demo: "Demo site with a fictional business." },
  notFound: { title: "Page not found", back: "Back to home" },
};

export type Dictionary = typeof en;
