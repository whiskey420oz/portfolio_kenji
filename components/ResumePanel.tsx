import { Download } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

/**
 * Shared résumé download panel (checkered black-and-orange, centered).
 * Used identically on Credentials, Dev Career, and Networking Career.
 * Both CV buttons are always labeled by career path.
 */
export default function ResumePanel() {
  return (
    <Reveal>
      <div className="resume-panel-checker" style={{ marginTop: 36 }}>
        <div style={{ maxWidth: 720 }}>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 700, lineHeight: 1.2 }}>
            Download my résumé.
          </h2>
          <p style={{ marginTop: 12, color: "rgba(255,255,255,0.72)", fontSize: 16, lineHeight: 1.7 }}>
            Development or Networking, whichever you need. You can also email me for a copy.
          </p>
        </div>
        <div className="resume-actions-row">
          <a className="btn btn-pill" href={SITE.developmentResumePath} download>
            <Download aria-hidden="true" /> Development CV (PDF)
          </a>
          <a className="btn btn-square-outline-light" href={SITE.networkingResumePath} download>
            <Download aria-hidden="true" /> Networking CV (PDF)
          </a>
        </div>
      </div>
    </Reveal>
  );
}
