export interface ProjectScreenshot {
  caption: string;
  /** Instruction shown inside the placeholder slot until a real capture is added. */
  placeholder: string;
  /** When set, renders the real image instead of the placeholder slot. */
  image?: string;
  imageAlt?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  environment: string[];
  image: string;
  imageAlt: string;
  /** Portrait-orientation hero (tall frame instead of the default wide crop). */
  heroPortrait?: boolean;
  /** object-position for the featured-strip square thumb crop. */
  thumbPosition?: string;
  status: string;
  overview: string[];
  implementation: string[];
  challenges: string[];
  results: string[];
  lessons: string[];
  screenshots: ProjectScreenshot[];
}

export const networkingProjects: Project[] = [
  {
    slug: "siem-monitoring",
    title: "SIEM Monitoring & Security Analysis",
    category: "Cybersecurity Operations",
    summary:
      "Centralized security monitoring with Wazuh and OpenSearch, collecting endpoint and system logs into a searchable dashboard for event analysis and threat visibility.",
    technologies: ["Wazuh", "OpenSearch", "Linux", "Log Management", "Security Monitoring"],
    environment: ["Linux server environment", "Wazuh manager & agents", "OpenSearch indexing", "Lab network"],
    image: "/images/project-siem.jpg",
    imageAlt: "Wazuh login screen, the open source security platform",
    status: "Lab implementation, documentation in progress",
    overview: [
      "This project explores how a SIEM can centralize security telemetry from multiple systems into one searchable view. Wazuh agents on monitored endpoints forward system and security events to a manager, which indexes them through OpenSearch so events can be filtered, correlated, and reviewed from dashboards.",
      "The goal was practical: understand the full pipeline from log generation to visible, analyzable security events, agent enrollment, log forwarding, indexing, and dashboard-based investigation.",
    ],
    implementation: [
      "Prepared a Linux environment to host the Wazuh manager and agents, then enrolled monitored endpoints so their security events were forwarded centrally.",
      "Connected the Wazuh indexer pipeline to OpenSearch, verifying that incoming events were parsed and stored with searchable fields such as timestamp, source, rule level, and originating agent.",
      "Used the dashboards to review authentication events, system alerts, and agent activity, practicing how analysts triage noisy event streams into meaningful findings.",
    ],
    challenges: [
      "Coordinating agent enrollment and confirming reliable event forwarding required careful checking of connectivity between endpoints and the manager.",
      "High-volume, low-signal events made indexing performance and dashboard readability a practical concern, reinforcing the need for deliberate rule and retention tuning.",
    ],
    results: [
      "Events from monitored systems became centrally searchable, giving a single view of authentication activity, system alerts, and endpoint health.",
      "The workflow demonstrated the core analyst loop: collect, index, search, correlate, and document observations.",
      // TODO: replace with verified specifics from your own lab (agent counts, rules reviewed, notable findings).
    ],
    lessons: [
      "A SIEM is only as useful as its log quality, agent coverage and parsing correctness matter before dashboards do.",
      "Security monitoring is an investigation discipline: baselines, filtering, and documentation turn raw events into decisions.",
    ],
    screenshots: [
      {
        caption: "Wazuh dashboard, security events overview",
        placeholder: "Add your Wazuh dashboard screenshot here (e.g. Overview → Security events).",
      },
      {
        caption: "OpenSearch indexing and agent enrollment status",
        placeholder: "Add a screenshot of indexed events or the agent list confirming enrollment.",
      },
      {
        caption: "Example event investigation",
        placeholder: "Add a screenshot of a filtered event search you performed, with sensitive details redacted.",
      },
    ],
  },
  {
    slug: "network-infrastructure",
    title: "Network Infrastructure",
    category: "Network Infrastructure",
    summary:
      "Foundational networking built on TCP/IP, VLAN segmentation, inter-VLAN routing, DNS and NAT services, and structured troubleshooting across switched and routed topologies.",
    technologies: ["TCP/IP", "VLANs", "DNS", "NAT", "Routing & Switching", "Subnetting"],
    environment: ["Cisco Packet Tracer / lab devices where available", "Managed switch & router concepts", "Segmented lab networks"],
    image: "/images/project-network-lab.jpg",
    imageAlt: "Patch panel with blue Ethernet cables and a laptop during network setup",
    heroPortrait: true,
    status: "Lab implementation, documentation in progress",
    overview: [
      "This project covers the fundamentals of building and operating a small network: IP addressing and subnetting, VLAN segmentation for departments or functions, routed connectivity between segments, and core services such as DNS and NAT.",
      "It was approached as infrastructure engineering rather than abstract theory, every configuration choice was validated by reachability and service checks between hosts.",
    ],
    implementation: [
      "Designed an IP addressing plan with documented subnets per VLAN, then configured switching with access ports assigned to the appropriate VLANs.",
      "Configured inter-VLAN routing so segmented networks could communicate under controlled rules, and verified connectivity with ping and traceroute between segments.",
      "Implemented DNS for name-based access inside the lab network and NAT for outbound connectivity, checking translation behavior from both sides of the boundary.",
    ],
    challenges: [
      "Inter-VLAN reachability failures traced back to details that are easy to miss: native VLAN consistency, trunk encapsulation, and gateway assignments on each segment.",
      "Name resolution issues showed how DNS mistakes can look like total network outages even when routing is healthy, a useful reminder to test layer by layer.",
    ],
    results: [
      "Segmented networks communicated through defined routed paths while local traffic stayed within its VLAN, matching the intended design.",
      "Core services (DNS resolution and NAT translation) behaved as planned, verified from end hosts rather than assumed from configuration alone.",
      // TODO: add your topology diagram and addressing table here.
    ],
    lessons: [
      "Documentation is part of the network: an addressing table and topology diagram make troubleshooting dramatically faster.",
      "Always verify from the endpoint. Configuration output is a hypothesis until a host proves it works.",
    ],
    screenshots: [
      {
        caption: "Topology diagram",
        placeholder: "Add your network topology diagram here (Packet Tracer or drawn diagram).",
      },
      {
        caption: "IP addressing and VLAN table",
        placeholder: "Add the addressing/VLAN documentation table used during implementation.",
      },
      {
        caption: "Verification, inter-VLAN connectivity checks",
        placeholder: "Add ping/traceroute verification screenshots between VLANs and to external services.",
      },
    ],
  },
  {
    slug: "firewall-network-security",
    title: "Firewall & Network Security",
    category: "Network Security",
    summary:
      "Perimeter and internal traffic control using FortiGate and FortiSwitch concepts, security policies, zone-based rules, and switching controls that enforce who can reach what.",
    technologies: ["FortiGate", "FortiSwitch", "Security Policies", "Network Segmentation", "Traffic Logging"],
    environment: ["FortiGate firewall (lab/training environment)", "FortiSwitch managed switching", "Policy & logging review"],
    image: "/images/project-firewall.jpg",
    imageAlt: "Vertiv server cabinets with illuminated racks",
    status: "Training-based implementation, documentation in progress",
    overview: [
      "This project examines how firewalls and managed switches work together to enforce network security: zone-based policies on a FortiGate decide which traffic may pass, while FortiSwitch VLANs and port controls decide where traffic is allowed to exist in the first place.",
      "The focus is on policy thinking, least-privilege rules between zones, explicit deny defaults, and log review to confirm that intended-versus-actual traffic behavior matches.",
    ],
    implementation: [
      "Reviewed FortiGate interface and zone design, then drafted policies governing traffic between user, server, and management zones with explicit allow and deny intent.",
      "Linked switching design to the security model by mapping FortiSwitch VLANs and access ports to the same zone structure used in firewall policies.",
      "Inspected traffic logs to validate policy matches, confirm blocked traffic was hitting intended deny rules, and spot unintended paths between segments.",
    ],
    challenges: [
      "Policy order matters: a broad early allow rule can quietly shadow stricter rules below it, which only became visible through log review.",
      "Aligning switch VLANs with firewall zones required disciplined naming and documentation to avoid mismatches between layers.",
    ],
    results: [
      "Traffic between zones followed the intended policy model, with logs confirming both permitted flows and denied attempts.",
      "The exercise clarified how switching and firewall layers complement each other, segmentation below, enforcement at the boundary.",
      // TODO: replace with your verified lab details (policy count, zones used, log examples).
    ],
    lessons: [
      "Write the policy intent down before configuring: source, destination, service, and business reason for every rule.",
      "Logs are the ground truth. A firewall policy that is never reviewed is an assumption, not a control.",
    ],
    screenshots: [
      {
        caption: "Firewall policy table (redacted)",
        placeholder: "Add a redacted screenshot of your FortiGate policy list.",
      },
      {
        caption: "Traffic log validation",
        placeholder: "Add a screenshot showing allowed/denied traffic in logs matching your policies.",
      },
      {
        caption: "Switch VLAN/port configuration",
        placeholder: "Add FortiSwitch VLAN or port configuration screenshots with documentation.",
      },
    ],
  },
  {
    slug: "network-engineering-labs",
    title: "Network Engineering Labs",
    category: "Network Simulation",
    summary:
      "Hands-on routing and switching laboratories in Cisco Packet Tracer, building, breaking, and diagnosing topologies to internalize how packets actually move.",
    technologies: ["Cisco Packet Tracer", "Static & Dynamic Routing", "Switching", "ACLs", "Network Troubleshooting"],
    environment: ["Cisco Packet Tracer simulation", "Routed & switched lab topologies", "Guided lab scenarios"],
    image: "/images/project-labs.jpg",
    imageAlt: "Cisco Packet Tracer physical topology plan of the PUP campus ground floor, showing IT Lab 1 and Lab 2",
    status: "Lab-based, scenarios documented selectively",
    overview: [
      "A series of Packet Tracer laboratories designed to build routing and switching intuition through repetition: configure a topology, verify end-to-end behavior, then deliberately introduce faults and diagnose them.",
      "Each lab reinforced a layer of the stack, cabling and interfaces, IP addressing, VLANs and trunking, static routing, and basic access control, before moving to combined scenarios.",
    ],
    implementation: [
      "Built multi-router and multi-switch topologies and applied addressing plans, verifying connectivity hop by hop with ping and traceroute.",
      "Configured VLANs with trunk links between switches and routed between segments, documenting where traffic succeeded or failed at each step.",
      "Practiced fault isolation on intentionally broken scenarios: checking interface status, addressing, gateways, and routing tables in a fixed order.",
    ],
    challenges: [
      "Several labs failed silently, configurations applied without errors but no traffic flowed, which taught the value of structured verification over configuration review.",
      "Routing loops and missing routes in multi-hop topologies required drawing the intended path before touching configuration.",
    ],
    results: [
      "Repeated lab cycles built a reliable troubleshooting order: physical/link state, addressing, gateway, route, then policy.",
      "Combined scenarios (switching + routing + services) could be reasoned about end-to-end rather than device by device.",
      // TODO: name your specific lab scenarios and outcomes here as they are documented.
    ],
    lessons: [
      "Simulation is only valuable when verification is honest, test connectivity from real endpoints, every time.",
      "Breaking a working topology on purpose is one of the fastest ways to learn what each configuration line actually does.",
    ],
    screenshots: [
      {
        caption: "Lab topology, multi-segment routed network",
        placeholder: "Add a Packet Tracer topology screenshot for a representative lab.",
      },
      {
        caption: "Device configuration excerpts",
        placeholder: "Add configuration screenshots (running-config) for key devices, with notes.",
      },
      {
        caption: "Troubleshooting evidence",
        placeholder: "Add before/after verification output from a fault-isolation exercise.",
      },
    ],
  },
  {
    slug: "it-systems-support",
    title: "IT Systems & Troubleshooting",
    category: "IT Operations & Support",
    summary:
      "Day-to-day systems administration and technical support practice, Linux environments, system monitoring, connectivity troubleshooting with Wireshark, and methodical problem resolution.",
    technologies: ["Linux", "Wireshark", "System Monitoring", "Hardware & Software Support", "Connectivity Troubleshooting"],
    environment: ["Linux systems", "Wireshark packet analysis", "Endpoint & network support scenarios"],
    image: "/images/project-support.jpg",
    imageAlt: "Traffic analytics dashboard showing unique visitors, total requests, and percent cached over 24 hours",
    status: "Ongoing practice, cases documented selectively",
    overview: [
      "This body of work covers the operational side of IT: keeping systems running, diagnosing user-facing problems, and distinguishing whether a fault lives in hardware, software, configuration, or the network.",
      "Packet-level analysis with Wireshark complements host-level checks, captures show whether traffic leaves a machine, where it stops, and what the other side answers.",
    ],
    implementation: [
      "Worked in Linux environments for routine administration tasks: user and service checks, log review, and monitoring system state to catch problems early.",
      "Used Wireshark captures to separate local faults from network faults, for example, confirming ARP/DHCP exchanges, DNS queries, and TCP handshakes before suspecting applications.",
      "Handled connectivity and endpoint troubleshooting with a consistent method: reproduce, isolate by layer, fix, verify with the affected user workflow, and document the case.",
    ],
    challenges: [
      "Intermittent symptoms are the hardest class of problem: without captures and logs taken at the time of failure, diagnosis becomes guesswork.",
      "Several issues presented as application failures but traced back to name resolution or gateway configuration, reinforcing layer-by-layer isolation.",
    ],
    results: [
      "A repeatable troubleshooting method replaced ad-hoc fixes, shortening time-to-diagnosis on connectivity problems.",
      "Packet captures provided evidence instead of opinions when faults sat between systems.",
      // TODO: add documented cases (symptom, isolation steps, root cause, fix) as they accumulate.
    ],
    lessons: [
      "Document every case. Future troubleshooting is faster when past root causes are searchable.",
      "Evidence beats instinct: a packet capture or log line settles arguments that opinions cannot.",
    ],
    screenshots: [
      {
        caption: "Wireshark capture analysis",
        placeholder: "Add a Wireshark screenshot with filters applied and your interpretation noted.",
      },
      {
        caption: "Linux administration / monitoring",
        placeholder: "Add screenshots of Linux log review or service monitoring you performed.",
      },
      {
        caption: "Troubleshooting case documentation",
        placeholder: "Add a sanitized example of a documented support case (symptom → cause → resolution).",
      },
    ],
  },
];

export const developmentProjects: Project[] = [
  {
    slug: "basa-santa-rosa",
    title: "Basa Santa Rosa: Phonetic-Based Learning Application",
    category: "Software Development",
    summary:
      "A phonetic-based learning application for learners at Santa Rosa Elementary School, Mulanay, Quezon, Outstanding Research Paper and Best Presenter at the Provincial Research Forum (SIKAP 2026).",
    technologies: ["Learning Application", "Phonetic-Based Instruction", "Research Project"],
    environment: [
      "Santa Rosa Elementary School, Mulanay, Quezon (learner beneficiaries)",
      "Provincial Research Forum, SIKAP, Southern Luzon State University, Lucban (December 9, 2026)",
    ],
    image: "/images/project-basa.jpg",
    thumbPosition: "22% 50%",
    imageAlt: "Kenji Decena presenting the Basa Santa Rosa research at the Provincial Research Forum",
    status: "Award-winning research project, Provincial Research Forum 2026",
    overview: [
      "“Basa Santa Rosa: A Phonetic-Based Learning Application for Learners at Santa Rosa Elementary School, Mulanay, Quezon” is a software project aimed at strengthening learners' reading foundations through phonetic-based instruction delivered through an application.",
      "The work was presented at the Provincial Research Forum with the theme “SIKAP: Students' Innovation and Knowledge for Advancing Provincial Development through the HEALING Agenda” (Research Track 1: Education, Culture, and Community Development), held December 9, 2026 at Southern Luzon State University, Main Campus, Lucban, Quezon. It received the Outstanding Research Paper recognition, and Kenji R. Decena was awarded Best Presenter. Kenji also took part in the ASEAN AI Hackathon 2026 (Workshop 1, “Human-Centric AI and Regional Problem Solving,” April 23, 2026), documented in the gallery below.",
    ],
    implementation: [
      "Add: application platform and stack (e.g. web/mobile, language, framework), document from the actual build.",
      "Add: how the phonetic-based learning flow works for learners (lessons, exercises, feedback) with screenshots.",
      "Add: deployment/testing context at Santa Rosa Elementary School, devices used, sessions conducted, teacher involvement.",
    ],
    challenges: [
      "Add: the hardest problems encountered (learner engagement, device constraints, aligning content with the school's reading program) and how they were addressed.",
    ],
    results: [
      "Recognized as Outstanding Research Paper (Research Track 1: Education, Culture, and Community Development) at the Provincial Research Forum, December 9, 2026, awarded by the Provincial Government of Quezon (Office of the Provincial Planning and Development Coordinator) in partnership with Southern Luzon State University.",
      "Kenji R. Decena awarded Best Presenter for the research presentation at the same forum.",
      // TODO (Kenji): add verified application outcomes (learners reached, reading improvement measures, teacher feedback) here.
    ],
    lessons: [
      "Presenting technical work to a provincial panel rewards clarity: explaining the phonetic approach and its classroom purpose plainly mattered as much as the build itself.",
      // TODO (Kenji): add personal lessons from development and school deployment as you document them.
    ],
    screenshots: [
      {
        caption:
          "Certificate of Recognition, Outstanding Research Paper, “Basa Santa Rosa” (Provincial Research Forum, December 9, 2026)",
        placeholder: "",
        image: "/images/awards/cert-outstanding-research.jpg",
        imageAlt: "Certificate of Recognition for Outstanding Research Paper awarded to Basa Santa Rosa",
      },
      {
        caption: "Certificate of Recognition, Best Presenter, Kenji R. Decena (SIKAP Provincial Research Forum, 2026)",
        placeholder: "",
        image: "/images/awards/cert-best-presenter.jpg",
        imageAlt: "Certificate of Recognition for Best Presenter awarded to Kenji R. Decena",
      },
      {
        caption: "Awarding at Southern Luzon State University, Lucban, Quezon (Quezon Provincial Information Office)",
        placeholder: "",
        image: "/images/awards/award-receiving-2.jpg",
        imageAlt: "Kenji Decena holding the Certificate of Recognition during the awarding ceremony",
      },
      {
        caption: "ASEAN AI Hackathon 2026, Da Nang City, Vietnam (event title graphic).",
        placeholder: "",
        image: "/images/awards/asean-hackathon-2026.jpg",
        imageAlt: "ASEAN AI Hackathon 2026 title graphic with venue Da Nang City, Vietnam",
      },
      {
        caption:
          "ASEAN AI Hackathon 2026 in hybrid mode: Philippine hub schools joining the workshops and sessions.",
        placeholder: "",
        image: "/images/awards/asean-hackathon-hubs.jpg",
        imageAlt: "Video call grid of Philippine university hubs during the ASEAN AI Hackathon workshops",
      },
      {
        caption:
          "Certificate of Participation, ASEAN AI Hackathon 2026 Workshop 1, “Human-Centric AI and Regional Problem Solving” (Mapúa MCL Global Classroom, April 23, 2026).",
        placeholder: "",
        image: "/images/awards/cert-asean-participation.jpg",
        imageAlt: "Certificate of Participation awarded to Kenji R. Decena for the ASEAN AI Hackathon 2026 Workshop 1",
      },
      {
        caption: "Application interface and classroom deployment",
        placeholder:
          "Add screenshots of the Basa Santa Rosa application and photos from Santa Rosa Elementary School sessions.",
      },
    ],
  },
  {
    slug: "american-ribs-wings-pos",
    title: "American Ribs & Wings: POS & Management System",
    category: "Software Development",
    summary:
      "Web application for American Ribs & Wings with FreshStart PH: overall management plus reports and analytics, moving the business from manual to digital operations.",
    technologies: ["Web Application Development", "Order Management", "Reports & Analytics"],
    environment: ["FreshStart Information Technology PH (official technology partner)", "Client: American Ribs & Wings"],
    image: "/images/project-american-ribs.jpg",
    imageAlt: "American Ribs and Wings management system screens showing order completion, overall management, and reports and analytics",
    status: "Client project via FreshStart PH",
    overview: [
      "Web application developed with FreshStart PH as official technology partner for American Ribs & Wings, framed by the project itself as “From Manual to Digital Operations.”",
      "The system is built around two labeled areas: Overall Management (menu items, orders, order completion with payment and change computation) and Reports & Analytics (sales trend and performance views). Screens shown in the gallery are from the delivered system.",
    ],
    implementation: [
      "Order flow covering item selection, order completion, payment entry, and change computation (see gallery).",
      "Management views for overall operations, plus a reports and analytics area tracking sales performance over time.",
      // TODO (Kenji): add stack, your specific role, and table/menu workflows as documented.
    ],
    challenges: [
      "Add: the hardest part of this build (e.g. order/payment edge cases, dashboard data) and how it was handled.",
    ],
    results: [
      "Manual operations digitized into a single web system for orders, management, and reporting, delivered under the FreshStart PH technology partnership.",
      // TODO (Kenji): add verified outcomes (live URL, transactions processed, staff feedback).
    ],
    lessons: [
      "Add: lessons from building for a real business operation, where screens must make sense under counter pressure, not just in a demo.",
    ],
    screenshots: [
      {
        caption: "American Ribs & Wings × FreshStart PH, Official Technology Partner: From Manual to Digital Operations.",
        placeholder: "",
        image: "/images/project-american-partner.jpg",
        imageAlt: "American Ribs and Wings and FreshStart PH partnership graphic",
      },
      {
        caption: "System screens: order completion with payment and change, overall management, and sales reports and analytics.",
        placeholder: "",
        image: "/images/project-american-ribs.jpg",
        imageAlt: "American Ribs and Wings system screens for order completion, management, and analytics",
      },
      {
        caption: "More interface screenshots",
        placeholder: "Add further screens (menu management, transaction history) as they are cleared for publishing.",
      },
    ],
  },
  {
    slug: "katubig-water-refilling",
    title: "Katubig Water Refilling Station: Management System",
    category: "Software Development",
    summary:
      "Web application for Katubig Water Refilling Station with FreshStart PH: dashboard, customer management, and reports, moving the station from manual to digital operations.",
    technologies: ["Web Application Development", "Dashboard & Customer Management", "Reports & Analytics"],
    environment: [
      "FreshStart Information Technology PH (official technology partner)",
      "Client: Katubig Water Refilling Station, Purok 4, Brgy. Sto. Domingo, Calauag, Quezon",
    ],
    image: "/images/project-katubig.jpg",
    imageAlt: "Katubig dashboard and customers screens showing overall management and reports",
    status: "Client project via FreshStart PH",
    overview: [
      "Web application developed with FreshStart PH as official technology partner for Katubig Water Refilling Station (Calauag, Quezon), framed by the project itself as “From Manual to Digital Operations.”",
      "The screens cover Overall Management through a dashboard overview and a dedicated Customers area, with Reports & Analytics alongside. Gallery images are from the delivered system.",
    ],
    implementation: [
      "Dashboard view summarizing station activity at a glance (see gallery).",
      "Customers management area for handling customer records alongside overall operations.",
      // TODO (Kenji): add stack, your specific role, and order/delivery workflows as documented.
    ],
    challenges: [
      "Add: the hardest part of this build (e.g. customer records, daily operations flow) and how it was handled.",
    ],
    results: [
      "Manual station operations digitized into a single web system for management, customers, and reporting, delivered under the FreshStart PH technology partnership.",
      // TODO (Kenji): add verified outcomes (live URL, records digitized, staff feedback).
    ],
    lessons: [
      "Add: lessons from building for a local business operation with non-technical daily users.",
    ],
    screenshots: [
      {
        caption: "Katubig Water Refilling Station × FreshStart PH, Official Technology Partner: From Manual to Digital Operations.",
        placeholder: "",
        image: "/images/project-katubig-partner.jpg",
        imageAlt: "Katubig Water Refilling Station and FreshStart PH partnership graphic",
      },
      {
        caption: "System screens: dashboard overview, customers management, and reports and analytics.",
        placeholder: "",
        image: "/images/project-katubig.jpg",
        imageAlt: "Katubig system screens for dashboard, customers, and management",
      },
      {
        caption: "More interface screenshots",
        placeholder: "Add further screens (orders, deliveries, transactions) as they are cleared for publishing.",
      },
    ],
  },
  {
    slug: "email-automation-power-automate",
    title: "Email Automation with Power Automate (Ardent)",
    category: "Software Development",
    summary:
      "A Power Automate workflow at Ardent that translates and categorizes sales emails into the Systems Engineering team's shared sheets, turning hours of manual sorting into an automatic process.",
    technologies: ["Microsoft Power Automate", "Email Translation & Categorization", "Shared Sheets"],
    environment: ["Ardent (internship workplace)", "Sales email workflow", "Systems Engineering team shared sheets"],
    image: "/images/project-automation.jpg",
    imageAlt: "Kenji at his Ardent workstation during his internship, working at dual monitors and a laptop",
    status: "Internship automation project",
    overview: [
      "At Ardent, sales emails had to be translated and sorted into the Systems Engineering team's shared sheets entirely by hand. That manual pass took hours.",
      "I built a Power Automate flow to handle it: incoming sales emails are translated and categorized automatically, then filed into the team's shared sheets. The team gets the sorted information without spending hours on manual transcription and routing.",
    ],
    implementation: [
      "Flow monitors incoming sales emails entering the workflow.",
      "Each email is translated and categorized as part of the automated pass.",
      "Results are written into the Systems Engineering team's shared sheets, ready for the team to work from.",
      // TODO (Kenji): add the flow diagram/screenshots and any triggers or conditions you used.
    ],
    challenges: [
      "Add: the hardest part (translation accuracy, categorization rules, sheet structure) and how you handled it.",
    ],
    results: [
      "Hours of manual translation and sorting replaced by an automatic Power Automate flow.",
      "The Systems Engineering team receives categorized emails in their shared sheets and can focus on their other jobs.",
      // TODO (Kenji): add specifics if available (emails processed, time saved estimates).
    ],
    lessons: [
      "Start with the repetitive routing work. That is where the hours hide, and automating it pays back immediately.",
    ],
    screenshots: [
      {
        caption: "My workstation at Ardent during the internship, where this automation was built and run.",
        placeholder: "",
        image: "/images/project-automation.jpg",
        imageAlt: "Kenji at his Ardent workstation during his internship, working at dual monitors and a laptop",
      },
      {
        caption: "Power Automate flow",
        placeholder: "Add a screenshot of the Power Automate flow (triggers, translation/categorization steps, sheet writes).",
      },
    ],
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website: Next.js & TypeScript",
    category: "Software Development",
    summary:
      "This website: a dual-specialization portfolio gateway and case-study platform designed and built with Next.js, React, and TypeScript, custom CSS design system, no template.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Custom CSS", "Lucide"],
    environment: ["Next.js App Router", "Typed content models (lib/)", "Static generation (SSG)", "Production build on Node 24"],
    image: "/images/project-portfolio-site.jpg",
    imageAlt: "Screenshot of the Kenji Decena portfolio website homepage",
    status: "Live project, this site",
    overview: [
      "Designed and implemented as a real engineering exercise rather than a template: an enterprise-style composition (white utility bar, transparent navigation over a cinematic hero, dark featured strip) rebuilt with original branding and a custom CSS design system.",
      "The architecture grew from a single-specialization portfolio into a dual-pathway site, gateway homepage, a development pathway, and a networking pathway, sharing one component library, one case-study template, and separate résumé assets per specialization.",
    ],
    implementation: [
      "Built reusable components (header with scroll-state navigation, featured-projects carousel, reveal-on-scroll, case-study layout) and typed data models in lib/ so project content is edited in one place.",
      "Implemented the cinematic hero system, full-bleed imagery, warm dark grade, staggered entrance, slow background drift, with a reusable specialization variant for the development and networking heroes.",
      "Verified the result end to end: ESLint clean, strict TypeScript, production build, every route returning HTTP 200, and browser testing for overflow, console errors, and responsive behavior.",
    ],
    challenges: [
      "The transparent-over-hero navigation needs three states (utility bar visible, collapsed on scroll, solid on inner pages) without layout shift, solved with max-height transitions on the utility bar and a scrolled class on the fixed header.",
      "Keeping two specialization identities coherent but distinct, separate heroes, carousels, and résumé downloads, required parameterized components instead of copy-pasted pages.",
    ],
    results: [
      "A production build that prerenders every route statically, with lint and type checks passing and zero console errors in browser testing.",
      "One codebase serving both professional identities: gateway, development, and networking pages share components while each résumé download resolves to its own PDF.",
      // TODO: add deployment URL and any performance/accessibility measurements once deployed.
    ],
    lessons: [
      "A design system in plain CSS variables keeps an enterprise look precise, and honest, without framework bloat or template fingerprints.",
      "Typed content models make a portfolio maintainable: adding a case study is data entry, not surgery.",
    ],
    screenshots: [
      {
        caption: "Homepage gateway composition, this site (live screenshot).",
        placeholder: "",
        image: "/images/project-portfolio-site.jpg",
        imageAlt: "Screenshot of the Kenji Decena portfolio website homepage",
      },
      {
        caption: "Development pathway hero",
        placeholder: "Add a screenshot of /development once deployed.",
      },
      {
        caption: "Case-study template",
        placeholder: "Add a screenshot of a project case-study page (e.g. this one).",
      },
    ],
  },
];

/** All projects across both specializations (project library + routing). */
export const projects: Project[] = [...networkingProjects, ...developmentProjects];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
