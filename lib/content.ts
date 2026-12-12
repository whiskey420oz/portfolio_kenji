export interface Capability {
  number: string;
  title: string;
  summary: string;
  detail: string;
  skills: string[];
  projectSlug: string;
}

export const capabilities: Capability[] = [
  {
    number: "01",
    title: "Network Infrastructure",
    summary: "TCP/IP, VLANs, DNS, NAT, routing, switching, and network troubleshooting.",
    detail:
      "Designing and verifying small-to-medium networks from the addressing plan up: subnetting and VLAN segmentation, inter-VLAN routing, core services, and disciplined layer-by-layer fault isolation when traffic does not flow.",
    skills: ["TCP/IP & Subnetting", "VLANs & Trunking", "Inter-VLAN Routing", "DNS & NAT", "Routing & Switching"],
    projectSlug: "network-infrastructure",
  },
  {
    number: "02",
    title: "Cybersecurity Operations",
    summary: "SIEM monitoring, Wazuh, OpenSearch, security event analysis, and threat visibility.",
    detail:
      "Operating a Wazuh + OpenSearch monitoring pipeline: enrolling agents, indexing security events, and turning noisy telemetry into investigated findings through dashboards, filters, and documented observations.",
    skills: ["Wazuh Agents & Manager", "OpenSearch Dashboards", "Event Triage", "Log Analysis", "Threat Visibility"],
    projectSlug: "siem-monitoring",
  },
  {
    number: "03",
    title: "Systems Administration",
    summary: "Linux environments, system monitoring, troubleshooting, and infrastructure support.",
    detail:
      "Hands-on Linux administration, service and user management, log review, and system monitoring, paired with an evidence-first troubleshooting habit: check logs and captures before changing configurations.",
    skills: ["Linux Administration", "Log Review", "Service Monitoring", "Endpoint Support", "Documentation"],
    projectSlug: "it-systems-support",
  },
  {
    number: "04",
    title: "IT Operations & Technical Support",
    summary: "Hardware, software, connectivity troubleshooting, and technical assistance.",
    detail:
      "Practical support work across hardware, software, and connectivity: reproducing issues, isolating faults by layer, resolving them, verifying with the affected workflow, and recording the case for future reference.",
    skills: ["Connectivity Diagnostics", "Wireshark Analysis", "Hardware & Software Support", "User Support", "Case Documentation"],
    projectSlug: "it-systems-support",
  },
];

export interface Credential {
  title: string;
  issuer: string;
  status: "Completed" | "In Progress";
  note: string;
}

export const completedCredentials: Credential[] = [
  {
    title: "BS Information Technology",
    issuer: "Cum Laude",
    status: "Completed",
    note: "Degree completed with academic distinction (Cum Laude).",
  },
  {
    title: "Fortinet Certified Fundamentals in Cybersecurity (NSE 1)",
    issuer: "Fortinet Training Institute",
    status: "Completed",
    note: "Achieved April 24, 2026, valid until April 24, 2028. Getting Started in Cybersecurity, Exam v3.0. Validation number printed on the certificate.",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    status: "Completed",
    note: "Completed February 27, 2026 through the Cisco Networking Academy program.",
  },
  {
    title: "Events Management Services NC III",
    issuer: "TESDA",
    status: "Completed",
    note: "National Certificate III in Events Management Services.",
  },
  {
    title: "Best Presenter, Provincial Research Forum (SIKAP 2026)",
    issuer: "Provincial Government of Quezon · Southern Luzon State University",
    status: "Completed",
    note: "Awarded to Kenji R. Decena for presenting “Basa Santa Rosa: A Phonetic-Based Learning Application for Learners at Santa Rosa Elementary School, Mulanay, Quezon”, December 9, 2026, Lucban, Quezon.",
  },
  {
    title: "Outstanding Research Paper, Basa Santa Rosa (Research Track 1)",
    issuer: "Provincial Government of Quezon · Southern Luzon State University",
    status: "Completed",
    note: "Certificate of Recognition for the research paper “Basa Santa Rosa: A Phonetic-Based Learning Application for Learners at Santa Rosa Elementary School, Mulanay, Quezon”, Education, Culture, and Community Development track, December 9, 2026.",
  },
  {
    title: "ASEAN AI Hackathon 2026, Workshop 1 (Participation)",
    issuer: "Mapúa Malayan Colleges Laguna · Passage to ASEAN (P2A)",
    status: "Completed",
    note: "Certificate of Participation for “Human-Centric AI and Regional Problem Solving,” held April 23, 2026 in hybrid mode at the Mapúa MCL Global Classroom.",
  },
];

export const inProgressCredentials: Credential[] = [
  {
    title: "CCNA Studies",
    issuer: "Cisco Certified Network Associate track",
    status: "In Progress",
    note: "Ongoing self-directed study toward CCNA-level networking competence. Not yet certified, listed here as development in progress.",
  },
];

/** Development-pathway skill groups shown on /development. */
export const developmentSkills = [
  {
    number: "01",
    title: "Languages",
    summary: "TypeScript and JavaScript for application logic; semantic HTML and modern CSS for precise, accessible interfaces.",
    detail:
      "Interfaces are built by hand, custom CSS design systems rather than templates, with attention to typography, spacing, responsive behavior, and reduced-motion accessibility.",
    skills: ["Java", "TypeScript", "JavaScript", "Python", "C++", "PHP", "Dart", "HTML5 Semantics", "Modern CSS", "Responsive Design"],
  },
  {
    number: "02",
    title: "Frameworks & Mobile",
    summary: "React and Next.js component development with the App Router, server/client boundaries, and static generation.",
    detail:
      "This portfolio is itself an exercise in that stack: reusable components, typed data models for case studies, accessible navigation patterns, and a production build verified end to end.",
    skills: ["React", "Next.js (App Router)", "Flutter", "Firebase", "Component Architecture", "Server Components", "Static Generation"],
  },
  {
    number: "03",
    title: "Automation",
    summary: "Practical scripts and tooling that remove repetitive manual work from IT and development workflows.",
    detail:
      "Automation work is documented case by case as scripts are completed, purpose, inputs, outputs, and verification, rather than presented as vague claims. Add your verified scripts in lib/projects.ts.",
    skills: ["Scripting", "Workflow Automation", "Data Handling", "Tooling", "Documentation"],
  },
  {
    number: "04",
    title: "Build & Quality",
    summary: "Lint-clean, type-checked production builds deployed on modern static hosting.",
    detail:
      "Development is finished only when it verifies: ESLint, strict TypeScript, production builds, route-by-route HTTP checks, and browser testing across desktop, tablet, and mobile layouts.",
    skills: ["TypeScript (strict)", "ESLint", "Next.js Production Builds", "Vercel-ready Deployment", "Browser QA"],
  },
];
