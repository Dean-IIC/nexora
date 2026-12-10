/**
 * Single source of truth for event facts. Edit here — every page reads from this file.
 * Values marked TODO are placeholders the organising committee should confirm.
 */
export const siteConfig = {
  name: "Nexora 2.0",
  shortName: "Nexora",
  tagline: "Secure the Edge. Build the Future.",
  host: "HKBK College of Engineering",
  association: "IEEE Bangalore Chapter",
  /** The official line — shown in the top banner, hero and footer. */
  officialLine: "Nexora 2.0 · HKBK College of Engineering in association with IEEE Bangalore Chapter",
  description:
    "Nexora 2.0 — a 24-hour hackathon on Cyber Security and Edge IoT by HKBK College of Engineering in association with IEEE Bangalore Chapter. 11–12 December 2026.",
  theme: "Cyber Security & Edge IoT",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // Registration opens 09:00 IST on 11 Dec 2026; valedictory ends 13:00 IST on 12 Dec.
  startsAt: "2026-12-11T09:00:00+05:30",
  endsAt: "2026-12-12T13:00:00+05:30",
  dateLabel: "11 – 12 December 2026",
  registrationDeadline: "2026-12-11T23:59:00+05:30",
  registrationDeadlineLabel: "11 December 2026, 11:59 PM IST",
  venue: "HKBK College of Engineering, Bengaluru",
  mode: "Offline · 24-hour sprint",
  teamSize: { min: 2, max: 4 },
  fee: "₹800 per team",
  /** Shown on both track pages and in the FAQ. */
  problemStatementNote: "Problem statements will be revealed on the day of the hackathon.",
  /** Official registration form (Google Forms). */
  registrationFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfOz1YvlA0QRnlmRveTRpe4ztPI2TW0JA0G8Cw8CX6QN7qFaw/viewform",
  contact: {
    email: "nexora@hkbk.edu.in",
    phone: "+91 8088184930",
  },
  socials: {
    instagram: "https://www.instagram.com/nexorahackathon2.0/",
  },
  /** From this moment the site switches to "event over" mode (POST_EVENT_FROM can override it for testing). */
  postEventFrom: process.env.POST_EVENT_FROM ?? "2026-12-13T00:00:00+05:30",
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/tracks", label: "Tracks" },
  { href: "/schedule", label: "Schedule" },
  { href: "/prizes", label: "Prizes" },
  { href: "/partners", label: "Partners" },
  { href: "/rules", label: "Rules" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
