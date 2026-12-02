/**
 * Track 1 (Edge IoT) page content from the organisers' documents: "Track 1 (Edge IoT) Website Content"
 * and the "Participant Problem Statement & Guidelines Handbook" (the handbook wins where they differ).
 * Problem statements are intentionally not published yet; lines that only apply to them are left out.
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

export const edgeIotOverview = {
  intro:
    "Edge IoT focuses on intelligent sensing, embedded systems, edge processing and efficient hardware/software design. Participants will work on one clearly defined sustainability challenge. The challenge is to develop a minimum viable prototype that can be demonstrated and validated within the 24-hour hackathon.",
  features: [
    { label: "Track lead", value: "IEEE CASS" },
    { label: "Theme", value: "Intelligent Circuits, Edge AI and Embedded Systems for Sustainable Development" },
    { label: "Team size", value: "2–4 students" },
    { label: "Duration", value: "24 hours" },
    { label: "Venue", value: "HKBK College of Engineering, Bengaluru" },
  ],
  howToParticipate: [
    "Problem statements will be revealed on the day of the hackathon.",
    "Teams must build their project-specific implementation during the 24-hour hackathon. Prior planning and familiarisation with tools and components are permitted, but pre-built project solutions are not.",
    "The minimum requirements of the selected challenge are mandatory. Additional scope is optional and should be attempted only after the minimum prototype works.",
    "All teams will be evaluated using the same judging rubric and weightage.",
  ],
};

export const edgeIotExpectations = [
  "The core sensing, processing, detection or decision function must be demonstrated. A presentation or static mock-up alone is not a working prototype.",
  "Teams must prepare and demonstrate suitable test cases. For simulated data or simulated inputs, teams must clearly identify what is simulated.",
  "Teams must explain how their solution supports sustainability and identify the relevant SDG(s).",
  "Teams should prioritise a working minimum viable prototype before attempting optional extensions.",
  "Equivalent components, development boards, programming languages and libraries may be used if the mandatory requirements are met.",
  "Any third-party libraries, frameworks, datasets or pre-trained models must be acknowledged in the submission.",
];

export const edgeIotSafety = [
  "Teams building hardware solutions must bring their own development boards, sensors, actuators, displays, breadboards, jumper wires, cables, connectors, power supplies and other required components.",
  "The organisers do not guarantee the availability of specific components, sensors, tools or replacement parts at the venue.",
  "Teams should test that their laptops can communicate with and program their selected development boards before arriving.",
  "Only low-voltage DC circuits of 12 V or below are permitted. Mains AC wiring, exposed mains connections and unsafe high-current experiments are strictly prohibited.",
  "Use suitable relay or MOSFET driver circuits for motors, pumps and other loads. Do not drive motors or pumps directly from microcontroller GPIO pins.",
  "Use appropriate power supplies for actuators and follow safe wiring practices. Keep water away from exposed electronics and electrical connections.",
  "Teams building software solutions must bring their own laptops and ensure their development environment and required software packages are ready.",
  "Personal tools and equipment must be used responsibly and kept within the designated work area.",
];

/** Edge IoT rules and guidelines (handbook section 9), numbered continuously across groups. */
export const edgeIotRules: { title: string; items: string[] }[] = [
  {
    title: "A. Eligibility and registration",
    items: [
      "The hackathon is open to UG and PG students from any recognised institution in India.",
      "A valid college ID must be presented at the registration desk.",
      "Teams must consist of 2–4 members. Each participant may be part of only one team.",
      "Registration fee is ₹800 per team. The last date to register is 9 December 2026.",
    ],
  },
  {
    title: "B. During the hackathon",
    items: [
      "The 24-hour hackathon will run from the afternoon of 11 December to the afternoon of 12 December 2026. The exact start time and checkpoints will be communicated at the venue.",
      "All project-specific coding, circuit integration, implementation and testing must be completed during the hackathon period.",
      "Prior planning, reading documentation, familiarisation with tools and bringing unprogrammed or general-purpose hardware kits are permitted. Pre-built project solutions and pre-written project-specific implementations are not permitted.",
      "Open-source libraries, frameworks and properly attributed pre-trained models may be used. Their use must be documented in the README.",
      "Teams must bring their own laptops, chargers and all components required for their project.",
      "All team members must remain available for mentor checkpoints and jury reviews and must follow instructions from the organisers.",
      "Teams must work within the designated hackathon area and comply with venue, safety and overnight arrangements communicated by the organisers.",
    ],
  },
  {
    title: "C. Submission and evaluation",
    items: [
      "All required deliverables must be submitted before the deadline announced at the venue. Late submissions may not be evaluated.",
      "The same published judging rubric and weightage apply to every team.",
      "Teams must be able to explain their own design, code, circuit, data, model and results.",
      "The jury's decision will be final.",
    ],
  },
  {
    title: "D. Certificates and event administration",
    items: [
      "Every participant who completes the hackathon will receive a participation certificate. Winning teams will receive merit certificates.",
      "The organisers reserve the right to make necessary operational changes; any changes will be communicated to participants.",
    ],
  },
];
