import type { LogoAsset } from "@/components/features/brand-logo";

import { edgeIotRules } from "./edge-iot";
import { logos } from "./logos";
import type { TrackSlug } from "./tracks";

export type Partner = { name: string; role: string; description: string; tracks: TrackSlug[]; logo?: LogoAsset; url?: string };

export const partners: Partner[] = [
  {
    name: "IEEE Bangalore",
    role: "In association with — IEEE Bangalore Chapter",
    description:
      "Nexora 2.0 is organised by HKBK College of Engineering in association with the IEEE Bangalore Chapter, connecting participants with IEEE's professional community, mentors and judges.",
    tracks: ["edge-iot", "cyber-security"],
    logo: logos.ieeeBangalore,
  },
  {
    name: "IEEE CASS",
    role: "Technical Collaborator — Edge IoT",
    description:
      "The IEEE Circuits and Systems Society advances the theory, design and application of circuits and systems — the foundation of every edge device. CASS mentors shape the Edge IoT track.",
    tracks: ["edge-iot"],
    logo: logos.ieeeCass,
  },
  {
    name: "C-DAC",
    role: "Knowledge Partner — Both Tracks",
    logo: logos.cdac,
    description:
      "The Centre for Development of Advanced Computing is India's premier R&D organisation for IT and electronics, spanning embedded systems, HPC and cyber security.",
    tracks: ["edge-iot", "cyber-security"],
  },
  {
    name: "DEFSEC",
    role: "Security Collaborator — Cyber Security",
    description:
      "DEFSEC brings defensive-security practitioners who run the Cyber Security track's CTF, mentor teams and judge the security track.",
    tracks: ["cyber-security"],
    logo: logos.defsec,
  },
  {
    name: "QuantumX School",
    role: "Technical Partner",
    description:
      "QuantumX School teaches quantum computing hands-on, with a research-first approach built around real tools such as Qiskit, Cirq and QuTiP. An official host of IBM Quantum's Qiskit Fall Fest, it supports Nexora 2.0 as our technical partner.",
    tracks: ["edge-iot", "cyber-security"],
    logo: logos.quantumx,
    url: "https://quantumx.school/",
  },
];

export const prizes = {
  pool: "₹70,000",
  poolShort: "₹70,000",
  positions: ["Winner", "1st Runner-up", "2nd Runner-up"],
  certificates: [
    { title: "Winner's certificate", text: "Awarded to every member of the winning teams." },
    { title: "Certificate of participation", text: "For every participant who takes part in the hackathon." },
  ],
};

export const faqs: { q: string; a: string }[] = [
  { q: "Who can participate?", a: "Undergraduate and postgraduate students from any recognised institution in India. Teams may be inter-college." },
  { q: "What is the team size?", a: "2 to 4 members. Solo entries are not accepted, but you can find teammates in our community channel." },
  { q: "When will the problem statements be released?", a: "Edge IoT problem statements are published on the Edge IoT track page. Cyber Security problem statements will be revealed on the day of the hackathon, at the venue." },
  { q: "Is there a registration fee?", a: "Yes — the registration fee is ₹800 per team. Meals, snacks and a workspace are provided during the event." },
  { q: "Is there a cancellation or refund policy?", a: "No — there is no cancellation and the registration fee is not refunded. If your team cannot attend, you can ask another team to participate in your place; they should fill in the registration form using the same UTR (payment transaction reference)." },
  { q: "Can we switch tracks after registering?", a: "Yes, until registration closes. After shortlisting, your track is locked." },
  { q: "Do we need our own hardware for the Edge IoT track?", a: "Yes — bring your own laptops, development boards, sensors and chargers. The venue provides power and Wi-Fi. Simulated prototypes (Wokwi, Proteus, Edge Impulse) are accepted if hardware is not available, but working hardware scores higher." },
  { q: "Is offensive security allowed in the Cyber Security track?", a: "Only against targets you own or that are provided by the organisers. Any testing of third-party systems is grounds for disqualification." },
  { q: "Can we start building before the event?", a: "You may research and plan, but all code and hardware builds must be done during the 24 hours. Pre-existing libraries and open-source tools are fine." },
  { q: "Will accommodation be provided?", a: "The venue stays open overnight for hacking. Accommodation for outstation teams will be shared with shortlisted participants." },
  { q: "Who owns the IP of our project?", a: "Your team does. Partners may offer incubation or collaboration, but nothing is assigned without your consent." },
];

export const rules: { title: string; items: string[] }[] = [
  {
    title: "Eligibility & teams",
    items: [
      "Teams of 2–4 students with valid institutional ID.",
      "A participant may be part of only one team.",
      "Every team must pick exactly one track: Edge IoT or Cyber Security.",
    ],
  },
  {
    title: "Registration & refunds",
    items: [
      "The registration fee is non-refundable and registrations cannot be cancelled.",
      "A team that cannot attend may ask another team to take its place; that team must fill in the registration form with the same UTR.",
    ],
  },
  {
    title: "Building",
    items: [
      "All project work must be done during the 24-hour hacking window.",
      "Open-source libraries, frameworks and public datasets are allowed with attribution.",
      "Repositories must be public by code freeze and show commit history from the event.",
    ],
  },
  {
    title: "Security conduct",
    items: [
      "Test only systems you own or targets provided by the organisers.",
      "Do not attack the venue network, other teams or partner infrastructure.",
      "Report any real vulnerability you discover responsibly to the organisers.",
    ],
  },
  {
    title: "Judging",
    items: [
      "Projects are judged against the published per-track criteria.",
      "The jury's decision is final.",
      "Teams that miss the code freeze will not be evaluated.",
    ],
  },
  {
    title: "Code of conduct",
    items: [
      "Be respectful and inclusive — harassment of any kind is not tolerated.",
      "Look after shared equipment and return borrowed hardware.",
      "Unethical behaviour of any kind will result in disqualification.",
      "Organisers may disqualify any team that violates these rules.",
    ],
  },
];

/** Track-specific rules, shown on the Rules page below the general rules. */
export const trackRules: { track: TrackSlug; title: string; sections: { title: string; items: string[] }[] }[] = [
  {
    track: "edge-iot",
    title: "Edge IoT rules",
    sections: edgeIotRules,
  },
  {
    track: "cyber-security",
    title: "Cyber Security rules",
    sections: [
      {
        title: "Authorized Testing",
        items: [
          "Participants may test, scan and exploit only the systems, applications and challenge environments explicitly provided by the organizers.",
          "Attacking or accessing anything outside the authorized competition scope, including college networks and event infrastructure, is strictly prohibited.",
        ],
      },
      {
        title: "CTF Competition Rules",
        items: [
          "All challenges must be solved and flags submitted through the official CTFd platform within the competition period.",
          "Participants must use the specified flag format: ZDA{...}.",
          "Participants may collaborate only with their registered teammates. Sharing flags, solutions or hints with other teams during the competition is prohibited.",
          "Sharing accounts, creating multiple accounts or attempting to manipulate scores and submissions is prohibited.",
        ],
      },
      {
        title: "Network and System Security",
        items: [
          "DoS, DDoS, network flooding, malware deployment and attacks intended to disrupt services are strictly prohibited.",
          "Participants must not access other teams' systems, challenge environments, files or network traffic without authorization.",
          "Attempts to bypass challenge isolation, access the hosting server or interfere with the CTF platform are prohibited.",
        ],
      },
      {
        title: "Tools and Challenge Files",
        items: [
          "Standard cybersecurity tools such as Nmap, Wireshark, Burp Suite, Gobuster and CyberChef may be used for authorized challenges.",
          "Automated scripts are permitted as long as they do not disrupt competition services.",
          "Participants may download and analyze only the challenge files and artifacts provided by the organizers.",
        ],
      },
      {
        title: "Technical Viva",
        items: [
          "Shortlisted teams may be required to attend a technical viva to explain their challenge-solving methods, tools and findings.",
          "Participants may be asked to demonstrate how they solved selected challenges.",
        ],
      },
      {
        title: "Technical Issues and Violations",
        items: [
          "Participants must report technical issues, exposed flags or vulnerabilities to the technical team immediately.",
          "Participants must not exploit platform errors or challenge misconfigurations to gain unauthorized points.",
          "The technical team may monitor platform activity and investigate suspicious behavior.",
          "Violations may result in warnings, suspension or disqualification following review by the organizing committee.",
        ],
      },
    ],
  },
];
