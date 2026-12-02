/**
 * Track 1 (Edge IoT) page content from "Nexora 2.0 — Track 1 (Edge IoT) Website Content".
 * Problem statements are intentionally not published yet.
 */
import { siteConfig } from "@/lib/site-config";

export const edgeIotWhyJoin = {
  eyebrow: "Why join",
  title: "Build. Compete. Make an impact.",
  cards: [
    {
      icon: "trophy" as const,
      label: "Prizes & recognition",
      headline: "Cash prizes for top teams",
      text: "Merit certificates for winners and participation certificates for every team that completes the 24 hours.",
    },
    {
      icon: "graduation" as const,
      label: "Who can join",
      headline: "UG & PG students",
      text: "From ECE, EEE, CSE, AI-ML, IT and related branches of any recognised institution in India, in teams of 2–4.",
    },
  ],
};

export const edgeIotKeyDetails = [
  { label: "Dates", value: "11–12 December 2026", note: "24 hours, starts after the inauguration on 11 December" },
  { label: "Venue", value: "HKBK College of Engineering, Bengaluru", note: "Offline" },
  { label: "Team size", value: "2–4 members" },
  { label: "Registration fee", value: siteConfig.fee },
  { label: "Last date to register", value: "9 December 2026" },
  { label: "Contact", value: "Mr. Mohammed Afnan", note: "8431258970", href: "tel:+918431258970" },
];

/** Edge IoT rules & guidelines, numbered continuously across groups (1–15). */
export const edgeIotRules: { title: string; items: string[] }[] = [
  {
    title: "Eligibility and teams",
    items: [
      "Open to UG and PG students of any recognised institution in India. A valid college ID is required at the registration desk.",
      "Teams have 2–4 members. Each participant can join only one team.",
      "Registration is ₹800 per team, paid through the Scan to Pay QR. Register by 9 December 2026.",
    ],
  },
  {
    title: "During the hackathon",
    items: [
      "The hackathon runs for 24 hours, from the afternoon of 11 December after the inauguration to the afternoon of 12 December. Full problem briefs are shared at the opening ceremony. Teams collect their own data during the hackathon.",
      "All project work must be done during the 24 hours. Ideas may be planned beforehand, but no pre-built project code.",
      "Open-source libraries, frameworks and pre-trained models may be used, but must be credited in the README.",
      "Bring your own laptops, development boards, sensors and chargers. The venue provides power and Wi-Fi.",
      "Simulated prototypes (Wokwi, Proteus, Edge Impulse and so on) are accepted if hardware is not available. Working hardware scores higher.",
      "For safety, use low-voltage circuits only (12 V DC or less); mains wiring is not allowed.",
      "All team members must be present throughout and stay within the hackathon area. Overnight stay is on campus, with separate resting areas.",
      "Mentors check progress at set times. Teams must show their progress when asked.",
    ],
  },
  {
    title: "Submission and judging",
    items: [
      "Submit every item on the submission checklist before the deadline announced at the venue. Late entries are not evaluated.",
      "The jury scores teams on the published criteria. The jury's decision is final.",
      "Plagiarism, copied projects or misconduct mean immediate disqualification.",
    ],
  },
  {
    title: "Certificates",
    items: [
      "Every participant who completes the hackathon receives a participation certificate. Winners receive merit certificates.",
      "The organisers may change the schedule or rules; any change will be announced at the venue.",
    ],
  },
];
