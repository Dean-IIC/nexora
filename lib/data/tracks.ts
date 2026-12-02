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
  accent: "iot" | "cyber";
  leadPartner: string;
  focusAreas: { title: string; text: string }[];
  stack: string[];
  judging: { criterion: string; weight: number }[];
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
    accent: "iot",
    leadPartner: "IEEE CASS",
    focusAreas: [
      { title: "TinyML & on-device AI", text: "Run inference on microcontrollers and edge accelerators within tight memory and power budgets." },
      { title: "Low-power intelligent sensing", text: "Energy-harvesting nodes, duty-cycling and sensor fusion for long-life, sustainable deployments." },
      { title: "Edge-to-cloud pipelines", text: "MQTT, CoAP and LoRaWAN pipelines with offline-first sync and graceful degradation." },
      { title: "Intelligent circuits & systems", text: "Hardware/software co-design, signal conditioning and energy-efficient embedded architectures." },
    ],
    stack: ["ESP32 / STM32", "Raspberry Pi", "Arduino", "TensorFlow Lite Micro", "Edge Impulse", "MQTT", "LoRaWAN", "Zephyr / FreeRTOS", "Node-RED", "Grafana"],
    judging: [
      { criterion: "Innovation & originality", weight: 25 },
      { criterion: "Technical depth (edge compute, efficiency)", weight: 30 },
      { criterion: "Working prototype / demo", weight: 25 },
      { criterion: "Real-world impact, sustainability & scalability", weight: 10 },
      { criterion: "Presentation", weight: 10 },
    ],
    deliverables: [
      "Working hardware or simulated prototype with live demo",
      "Public repository with README and architecture diagram",
      "Power / latency measurements where applicable",
      "One line on the sustainability goal your solution supports",
      "5-minute pitch deck",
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
    focusAreas: [
      { title: "Threat detection & response", text: "Anomaly detection, SIEM rules and automated triage for modern networks." },
      { title: "IoT & firmware security", text: "Secure boot, OTA integrity, device attestation and firmware analysis." },
      { title: "Applied cryptography", text: "Post-quantum readiness, lightweight crypto and privacy-preserving computation." },
      { title: "Digital forensics", text: "Evidence collection, malware analysis and incident reconstruction." },
    ],
    stack: ["Wireshark", "Zeek / Suricata", "Wazuh", "Ghidra", "Python / Rust", "Kali Linux", "OpenSSL / liboqs", "Docker", "Elastic Stack", "YARA"],
    judging: [
      { criterion: "Innovation & originality", weight: 25 },
      { criterion: "Security rigour & threat model", weight: 30 },
      { criterion: "Working prototype / demo", weight: 25 },
      { criterion: "Real-world impact & usability", weight: 10 },
      { criterion: "Presentation", weight: 10 },
    ],
    deliverables: [
      "Working prototype with live attack/defence demo",
      "Public repository with README and threat model",
      "Responsible-disclosure note for any real findings",
      "5-minute pitch deck",
    ],
  },
];

export function getTrack(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}
