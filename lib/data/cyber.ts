import { siteConfig } from "@/lib/site-config";
import type { KeyDetail } from "./edge-iot";

/** Cyber Security track key details (more content follows when the organisers' document arrives). */
export const cyberKeyDetails: KeyDetail[] = [
  { label: "Dates", value: "11–12 December 2026", note: "24 hours, starts after the inauguration on 11 December" },
  { label: "Venue", value: "HKBK College of Engineering, Bengaluru", note: "Offline" },
  { label: "Team size", value: "2–4 members" },
  { label: "Registration fee", value: siteConfig.fee },
  { label: "Last date to register", value: "9 December 2026" },
  { label: "Contact", value: "Mr. Mateenullah", note: "8088184930", href: "tel:+918088184930" },
];
