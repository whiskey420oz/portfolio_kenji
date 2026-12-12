/**
 * Generates the two specialization résumé placeholder PDFs:
 *   public/Kenji_Decena_Development_CV.pdf
 *   public/Kenji_Decena_Networking_CV.pdf
 * so every download button resolves to the correct, distinct file.
 *
 * TODO (Kenji): overwrite both PDFs (same filenames) with your final
 * curriculum vitae per specialization before publishing.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public");

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

function buildPdf(sections) {
  const lines = [];
  let y = 752;
  const text = (x, yy, size, font, t) =>
    lines.push(`BT /${font} ${size} Tf 1 0 0 1 ${x} ${yy} Tm (${esc(t)}) Tj ET`);

  text(56, y, 26, "F2", "KENJI DECENA"); y -= 22;
  text(56, y, 13, "F1", sections.tagline); y -= 34;
  text(56, y, 11, "F1", "Email: kenjidecena101@gmail.com"); y -= 16;
  text(56, y, 11, "F1", "LinkedIn: linkedin.com/in/kenji-decena-16180a296"); y -= 16;
  text(56, y, 11, "F1", "WhatsApp: +63 948 829 6124"); y -= 16;
  text(56, y, 11, "F1", "Philippines"); y -= 40;

  const section = (title) => {
    text(56, y, 13, "F2", title); y -= 8;
    lines.push(`56 ${y} 500 1.5 re f`); y -= 24;
  };
  const body = (t) => { text(56, y, 11.5, "F1", t); y -= 17; };
  const indent = (t) => { text(74, y, 11.5, "F1", t); y -= 17; };

  for (const sec of sections.blocks) {
    section(sec.title);
    for (const line of sec.lines) {
      if (line.startsWith("  ")) indent(line.trim());
      else body(line);
    }
    y -= 14;
  }

  y -= 10;
  text(56, y, 10, "F1", "Placeholder resume - replace with final curriculum vitae before publishing.");
  text(56, y - 16, 10, "F1", "Connect. Protect. Engineer. - Technology with Purpose.");

  const content = lines.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((bodyText, i) => {
    offsets[i] = Buffer.byteLength(pdf, "latin1");
    pdf += `${i + 1} 0 obj\n${bodyText}\nendobj\n`;
  });
  const xrefPos = Buffer.byteLength(pdf, "latin1");
  pdf += "xref\n0 7\n0000000000 65535 f \n";
  offsets.forEach((off) => { pdf += `${String(off).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return pdf;
}

const developmentCV = {
  tagline: "Software Development & Technical Solutions",
  blocks: [
    {
      title: "PROFESSIONAL SUMMARY",
      lines: [
        "IT professional (BS Information Technology, Cum Laude) building software and",
        "technical solutions with React, Next.js, and TypeScript - custom design systems,",
        "typed components, responsive and accessible interfaces, verified production builds.",
      ],
    },
    {
      title: "EDUCATION",
      lines: ["BS Information Technology - Cum Laude"],
    },
    {
      title: "SELECTED DEVELOPMENT WORK",
      lines: [
        "  - This portfolio website: Next.js 15, React 19, TypeScript, custom CSS",
        "    design system, dual-specialization architecture, static generation.",
        "  - Automation & technical solutions: documented per verified entry.",
      ],
    },
    {
      title: "TECHNICAL SKILLS",
      lines: [
        "  - Languages: Java, TypeScript, JavaScript, Python, C++, PHP, Dart",
        "  - Frameworks & platforms: React, Next.js, Flutter, Firebase, web/mobile apps",
        "  - Quality: strict TypeScript, ESLint, production builds, browser QA",
        "  - Deployment: Vercel-ready static output",
      ],
    },
    {
      title: "ALSO",
      lines: [
        "  - Network infrastructure & cybersecurity operations (see Networking CV)",
      ],
    },
  ],
};

const networkingCV = {
  tagline: "Network Infrastructure / Cybersecurity / IT Operations",
  blocks: [
    {
      title: "PROFESSIONAL SUMMARY",
      lines: [
        "IT professional with a BS in Information Technology (Cum Laude) and a systems",
        "engineering internship. Practical capabilities across network infrastructure,",
        "IT operations, systems administration, and cybersecurity operations, developed",
        "through coursework, laboratories, and hands-on technical work.",
      ],
    },
    {
      title: "EDUCATION",
      lines: ["BS Information Technology - Cum Laude"],
    },
    {
      title: "EXPERIENCE",
      lines: [
        "  - Systems Engineering Internship (infrastructure support, configuration,",
        "    disciplined troubleshooting in a professional setting)",
      ],
    },
    {
      title: "TECHNICAL SKILLS",
      lines: [
        "  - Networking: TCP/IP, VLANs, DNS, NAT, routing and switching",
        "  - Cybersecurity Operations: Wazuh, OpenSearch, security event analysis",
        "  - Network Security: FortiGate, FortiSwitch concepts and policy review",
        "  - Systems: Linux administration, system monitoring, troubleshooting",
        "  - Support: hardware/software support, Wireshark packet analysis",
      ],
    },
    {
      title: "CREDENTIALS & DEVELOPMENT",
      lines: [
        "  - TESDA Events Management Services NC III",
        "  - Fortinet-related training (exact titles under verification)",
        "  - CCNA studies - IN PROGRESS (not yet certified)",
      ],
    },
  ],
};

mkdirSync(outDir, { recursive: true });
for (const [filename, data] of [
  ["Kenji_Decena_Development_CV.pdf", developmentCV],
  ["Kenji_Decena_Networking_CV.pdf", networkingCV],
]) {
  const pdf = buildPdf(data);
  writeFileSync(join(outDir, filename), pdf, "latin1");
  console.log(`Wrote ${filename} (${Buffer.byteLength(pdf, "latin1")} bytes)`);
}
