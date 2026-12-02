export type TrackSlug = "edge-iot" | "cyber-security";

export type Track = {
  slug: TrackSlug;
  number: string;
  name: string;
  short: string;
  /** Optional line shown under the title on the track page. */
  subtitle?: string;
  tagline: string;
  description: string;
  /** Optional dates/venue line under the hero buttons. */
  infoLine?: string;
  /** Track contact person shown in the hero. */
  contact?: { name: string; phone: string };
  accent: "iot" | "cyber";
  leadPartner: string;
  focusAreas: { title: string; text: string }[];
  stack: string[];
  /** Optional grouped stack (shown instead of `stack` when present). */
  stackGroups?: { area: string; items: string[] }[];
  /** `focus` is the optional "assessment focus" shown under each criterion. */
  judging: { criterion: string; weight: number; focus?: string }[];
  deliverables: string[];
};

export const tracks: Track[] = [
  {
    slug: "edge-iot",
    number: "01",
    name: "Edge IoT",
    short: "IoT",
    subtitle: "National Hackathon on Intelligent Circuits, Edge AI and Embedded Systems for Sustainable Development",
    tagline: "Intelligence where the data is born — for a sustainable future.",
    description:
      "Design intelligent circuits and embedded systems that sense, decide and act at the edge: low-latency, low-power and resilient when the cloud is out of reach. Build solutions for energy, agriculture, industry, smart campuses and disaster response. Hardware, firmware, TinyML and system-level design all welcome.",
    infoLine: "11–12 December 2026 · 24 hours · Offline at HKBK College of Engineering, Bengaluru",
    contact: { name: "Mr. Mohammed Afnan", phone: "8431258970" },
    accent: "iot",
    leadPartner: "IEEE CASS",
    focusAreas: [
      { title: "TinyML & on-device AI", text: "Run inference on microcontrollers and edge accelerators within tight memory and power budgets." },
      { title: "Low-power intelligent sensing", text: "Energy-harvesting nodes, duty-cycling and sensor fusion for long-life, sustainable deployments." },
      { title: "Edge-to-cloud pipelines", text: "MQTT, CoAP and LoRaWAN pipelines with offline-first sync and graceful degradation." },
      { title: "Intelligent circuits & systems", text: "Hardware/software co-design, signal conditioning and energy-efficient embedded architectures." },
    ],
    // Judging rubric and suggested stack are not published for this track (organisers' request).
    stack: [],
    judging: [],
    deliverables: [
      "Working prototype and live demonstration appropriate to the selected challenge.",
      "Source code and a README containing setup instructions, dependencies and operating steps.",
      "System architecture diagram; hardware teams must also provide a circuit/block diagram.",
      "Test cases and validation evidence, such as sensor readings, sample data, anomaly outputs, screenshots, response times or resource-use calculations.",
      "A short explanation of the sustainability problem addressed and the relevant SDG(s).",
      "A five-minute pitch deck covering problem, solution, architecture, implementation, demonstration, validation, impact and future scope.",
      "Acknowledgement of third-party libraries, datasets, frameworks and pre-trained models used.",
    ],
  },
  {
    slug: "cyber-security",
    number: "02",
    name: "Cyber Security",
    short: "Cyber",
    tagline: "Defend what the world depends on.",
    description:
      "Build tools that detect, prevent and respond to threats — from hardened firmware to AI-driven SOC workflows. Offensive research is welcome when it leads to a defensive outcome.",
    accent: "cyber",
    leadPartner: "DEFSEC",
    // Judging, stack, focus areas and checklist will be added from the organisers' Cyber Security document.
    focusAreas: [],
    stack: [],
    judging: [],
    deliverables: [],
    infoLine: "11–12 December 2026 · 24 hours · Offline at HKBK College of Engineering, Bengaluru",
    contact: { name: "Mr. Mateenullah", phone: "8088184930" },
  },
];

export function getTrack(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}
