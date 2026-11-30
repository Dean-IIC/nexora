import type { LogoAsset } from "@/components/features/brand-logo";

import { logos } from "./logos";
import type { TrackSlug } from "./tracks";

export type Partner = { name: string; role: string; description: string; tracks: TrackSlug[]; logo?: LogoAsset };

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
      "DEFSEC brings defensive-security practitioners who design the Cyber Security problem statements, run the CTF side quest and judge the security track.",
    tracks: ["cyber-security"],
    logo: logos.defsec,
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
  { q: "Is there a registration fee?", a: "Yes — the registration fee is ₹800 per team. Meals, snacks and a workspace are provided during the event." },
  { q: "Can we switch tracks after registering?", a: "Yes, until registration closes. After shortlisting, your track is locked." },
  { q: "Do we need our own hardware for the Edge IoT track?", a: "Bring what you have. A shared hardware lab with dev boards, sensors and tools is available on a first-come basis. Simulated prototypes are also accepted." },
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
      "Organisers may disqualify any team that violates these rules.",
    ],
  },
];

/** Track-specific rules, shown on the Rules page below the general rules. */
export const trackRules: { track: TrackSlug; title: string; sections: { title: string; items: string[] }[] }[] = [
  {
    track: "edge-iot",
    title: "Edge IoT rules",
    sections: [
      {
        title: "Hardware",
        items: [
          "Teams may bring their own boards, sensors and modules; list them in your submission.",
          "Hardware borrowed from the lab must be signed out and returned in working condition before the valedictory.",
          "Pre-built modules and breakout boards are allowed; the system design and firmware must be built during the event.",
          "A simulated prototype is accepted if hardware is unavailable, but a physical demo scores higher.",
        ],
      },
      {
        title: "Safety",
        items: [
          "No mains-voltage (230 V) work without an organiser present.",
          "Soldering only at the designated hardware lab stations.",
          "LiPo and other batteries must be handled with care and never left charging unattended.",
        ],
      },
      {
        title: "Demo & judging",
        items: [
          "Your solution must run meaningful computation on an edge device, not only in the cloud.",
          "Show live data from sensors or a recorded data stream during the review.",
          "Share power, latency or accuracy measurements where they apply.",
        ],
      },
    ],
  },
  {
    track: "cyber-security",
    title: "Cyber Security rules",
    sections: [
      {
        title: "Authorized testing",
        items: [
          "Participants may test, scan and exploit only the systems, applications and challenge environments explicitly provided by the organizers.",
          "Attacking or accessing anything outside the authorized competition scope, including college networks and event infrastructure, is strictly prohibited.",
        ],
      },
      {
        title: "CTF competition rules",
        items: [
          "All challenges must be solved and flags submitted through the official CTFd platform within the competition period.",
          "Participants must use the specified flag format: ZDA{...}.",
          "Participants may collaborate only with their registered teammates. Sharing flags, solutions or hints with other teams during the competition is prohibited.",
          "Sharing accounts, creating multiple accounts or attempting to manipulate scores and submissions is prohibited.",
        ],
      },
      {
        title: "Device restrictions",
        items: [
          "Mobile phones must remain switched off or stored as instructed by the organizers throughout official competition hours.",
          "Participants may use their laptops and approved cybersecurity tools. Unauthorized USB devices, hotspots and communication equipment are prohibited.",
        ],
      },
      {
        title: "AI and external assistance",
        items: [
          "Using AI tools such as ChatGPT, Gemini, Claude or similar services to obtain challenge solutions, flags, hints or scripts is prohibited.",
          "Participants must not seek live solutions or assistance from people or online communities outside their registered teams, including through VPNs or alternative networks.",
        ],
      },
      {
        title: "Network and system security",
        items: [
          "DoS, DDoS, network flooding, malware deployment and attacks intended to disrupt services are strictly prohibited.",
          "Participants must not access other teams' systems, challenge environments, files or network traffic without authorization.",
          "Attempts to bypass challenge isolation, access the hosting server or interfere with the CTF platform are prohibited.",
        ],
      },
      {
        title: "Tools and challenge files",
        items: [
          "Standard cybersecurity tools such as Nmap, Wireshark, Burp Suite, Gobuster and CyberChef may be used for authorized challenges.",
          "Automated scripts are permitted as long as they do not disrupt competition services.",
          "Participants may download and analyze only the challenge files and artifacts provided by the organizers.",
        ],
      },
      {
        title: "Technical viva",
        items: [
          "Shortlisted teams may be required to attend a technical viva to explain their challenge-solving methods, tools and findings.",
          "Participants may be asked to demonstrate how they solved selected challenges.",
        ],
      },
      {
        title: "Technical issues and violations",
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
