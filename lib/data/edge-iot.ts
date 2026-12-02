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

export type KeyDetail = { label: string; value: string; note?: string; href?: string };

export const edgeIotKeyDetails: KeyDetail[] = [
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
    "Each team works on one of the four problem statements listed below.",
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

export type EdgeProblem = {
  id: string;
  kind: "Hardware" | "Software";
  title: string;
  domain: string;
  sdgs: string;
  scenario: string;
  challenge: string;
  requirements: string[];
  toolsLabel: string;
  tools: string;
  minimumDemo: string;
  extension: string;
};

/** Edge IoT problem statements (handbook section 3). */
export const edgeIotProblems: EdgeProblem[] = [
  {
    id: "EDGE-HW-01",
    kind: "Hardware",
    title: "Intelligent Energy Waste Detection and Automatic Load Management",
    domain: "Intelligent sensing, embedded control and energy efficiency",
    sdgs: "SDG 7 – Affordable and Clean Energy; SDG 12 – Responsible Consumption and Production",
    scenario:
      "Electrical equipment in educational institutions and commercial buildings may remain switched on unnecessarily. Abnormal operating conditions, such as excessive current draw or an unexpected change in load behaviour, may go unnoticed and lead to energy wastage or equipment damage.",
    challenge:
      "Design and develop an embedded energy-monitoring system that measures the electrical parameters of a low-voltage DC appliance, identifies abnormal consumption locally and activates an alert or load-control response.",
    requirements: [
      "Measure voltage and current, and calculate power consumption for a low-voltage DC load.",
      "Establish a baseline or normal operating range for the selected load.",
      "Detect at least TWO abnormal operating conditions. Examples include overload, unusually high current, or a significant deviation from the baseline.",
      "Process the readings locally on the microcontroller; continuous cloud connectivity must not be required for detection.",
      "Generate a visible or audible alert when an abnormal condition is detected.",
      "Demonstrate a controlled response, such as switching off a low-voltage load through a suitable relay or MOSFET driver, or activating a clear warning state.",
      "Display live readings and system status using a local display or dashboard.",
    ],
    toolsLabel: "Suggested components",
    tools:
      "ESP32 development board; INA219 voltage/current sensor (preferred) or ACS712 current sensor; 12 V DC bulb, small DC fan or motor as the test load; relay module or suitable MOSFET driver; OLED/LCD display; buzzer; LEDs; breadboard; jumper wires; and a suitable low-voltage DC supply.",
    minimumDemo:
      "A working prototype that displays voltage, current and power; demonstrates normal and at least two abnormal test conditions; generates a local alert; and demonstrates the load-control or warning response. Teams must show the test conditions and the system response to the jury.",
    extension: "Log energy usage locally and estimate avoidable energy consumption or potential savings when the abnormal condition is corrected.",
  },
  {
    id: "EDGE-HW-02",
    kind: "Hardware",
    title: "Intelligent Water Management and Leak Detection System",
    domain: "Sensor fusion, embedded decision-making and water conservation",
    sdgs: "SDG 6 – Clean Water and Sanitation; SDG 12 – Responsible Consumption and Production",
    scenario:
      "Water may be wasted in buildings and institutions due to overflowing storage tanks, unnoticed leakage or inefficient pumping. Manual monitoring may not identify abnormal flow or stop a pump at the right time.",
    challenge:
      "Develop an embedded water-management prototype that monitors tank level, detects a simulated leakage or abnormal-flow condition and controls a low-voltage pump using local decision-making.",
    requirements: [
      "Measure and display the water level in a model storage tank or container.",
      "Monitor water flow using a flow sensor, or demonstrate a clearly defined sensor-based leakage condition.",
      "Detect at least TWO conditions from the following: low tank level, high/full tank level, abnormal flow or simulated leakage.",
      "Generate a local alert when an abnormal condition is detected.",
      "Automatically control a low-voltage DC mini pump based on predefined tank-level conditions.",
      "Perform the core monitoring and control locally without depending on continuous cloud connectivity.",
      "Demonstrate the system using a safe tabletop setup with water contained in a suitable vessel.",
    ],
    toolsLabel: "Suggested components",
    tools:
      "ESP32 or Arduino Uno; HC-SR04 ultrasonic sensor for tank-level measurement; YF-S201 or equivalent water-flow sensor; water-leak detection sensor (or a clearly explained simulated leakage input); 5 V mini DC water pump; relay module or MOSFET driver; buzzer; OLED/LCD; water container; tubing; breadboard; jumper wires; and a separate suitable low-voltage pump supply.",
    minimumDemo:
      "A working tabletop prototype that displays tank level, identifies at least two defined abnormal conditions, raises an alert and controls the mini pump. The team must demonstrate the normal condition and the abnormal test cases.",
    extension: "Estimate water consumption or water wastage prevented, add a manual override, or display a simple water-use history.",
  },
  {
    id: "EDGE-HW-03",
    kind: "Hardware",
    title: "Smart Waste Segregation and Resource Recovery System",
    domain: "Intelligent sensing, embedded actuation and waste management",
    sdgs: "SDG 11 – Sustainable Cities and Communities; SDG 12 – Responsible Consumption and Production",
    scenario:
      "When waste is not segregated at the source, recycling and responsible disposal become difficult. Manual segregation is time-consuming, and bins may overflow before collection.",
    challenge:
      "Build a miniature smart waste-segregation system that uses sensors to identify at least two basic waste categories, directs a sample into the appropriate compartment and monitors bin fill level.",
    requirements: [
      "Detect when an object/sample is placed in the prototype collection area.",
      "Use sensor readings to distinguish at least TWO explicitly defined demonstration categories, such as wet and dry samples. Teams must explain the limitations of the chosen sensing method.",
      "Process the sensor readings locally on the microcontroller.",
      "Activate a servo-controlled flap or equivalent mechanism to direct the sample into the selected compartment.",
      "Monitor the fill level of at least one compartment.",
      "Generate an alert when a predefined fill-level threshold is reached.",
      "Demonstrate the system using safe, clean sample materials; hazardous, sharp or contaminated waste must not be used.",
    ],
    toolsLabel: "Suggested components",
    tools:
      "ESP32 or Arduino Uno; moisture sensor; IR/proximity sensor; HC-SR04 ultrasonic sensor for bin-level monitoring; SG90 or equivalent servo motor; buzzer; LEDs; OLED/LCD display; two-compartment model bin; breadboard; jumper wires; and suitable low-voltage supply.",
    minimumDemo:
      "A working miniature prototype that detects a sample, classifies it into the two categories defined by the team, moves the flap to the selected compartment, monitors bin fill level and provides an alert.",
    extension: "Display category-wise sample counts or a simple waste-collection priority status.",
  },
  {
    id: "EDGE-SW-04",
    kind: "Software",
    title: "GreenCampus — Predictive Resource Consumption and Optimisation",
    domain: "Edge intelligence, data analytics and sustainable resource optimisation",
    sdgs: "SDG 6 – Clean Water and Sanitation; SDG 7 – Affordable and Clean Energy; SDG 11 – Sustainable Cities and Communities; SDG 12 – Responsible Consumption and Production",
    scenario:
      "Educational institutions consume electricity and water across classrooms, laboratories and common facilities. Consumption data may be available as periodic readings, but it is not always analysed to identify abnormal usage early or recommend corrective action. A useful solution should process resource data locally and provide actionable information even when internet connectivity is unavailable.",
    challenge:
      "Develop a local software application that analyses energy or water consumption data from at least THREE simulated campus zones, detects abnormal usage using an anomaly-detection or prediction approach, identifies the affected zone and recommends practical conservation actions. The system must demonstrate local processing and must not be merely a static dashboard.",
    requirements: [
      "Create or ingest time-stamped energy or water consumption readings for at least THREE simulated campus zones, such as classrooms, computer laboratories and seminar halls.",
      "Include relevant context fields in the data, such as occupancy status, time of day, day type or operating hours.",
      "Implement an anomaly-detection method or a predictive model. A transparent statistical or machine-learning method is acceptable; a dashboard with only manually entered threshold alerts is not sufficient.",
      "Identify and explain at least TWO abnormal scenarios, such as high energy use in an unoccupied zone or unusual water consumption outside operating hours.",
      "Display zone-wise readings, trends and detected anomalies in an interactive dashboard.",
      "Generate a specific recommendation linked to the detected condition, rather than a generic conservation message.",
      "Estimate potential energy or water savings using clearly stated assumptions. Clearly distinguish estimated savings from measured savings.",
      "Store and process data locally and demonstrate core functionality without requiring continuous internet access.",
    ],
    toolsLabel: "Suggested software tools",
    tools:
      "Python 3; Pandas and NumPy for data handling; Scikit-learn or a transparent statistical anomaly-detection method; Streamlit or Flask for the local application; SQLite or CSV for local storage; Matplotlib or Plotly for visualisation. MQTT or a simulated sensor stream may be added but is optional.",
    minimumDemo:
      "A functioning local application that loads or generates time-stamped data for at least three zones, runs an anomaly-detection or prediction method, detects at least two test scenarios, displays the results on a dashboard and provides zone-specific conservation recommendations with an estimated savings calculation. The team must explain its data, method, test cases and assumptions.",
    extension: "Forecast next-period consumption, rank zones by conservation priority, or provide a what-if comparison of expected consumption before and after a proposed action.",
  },
];
