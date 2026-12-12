import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ResumePanel from "@/components/ResumePanel";
import { completedCredentials, inProgressCredentials, type Credential } from "@/lib/content";

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Credentials and professional development of Kenji Decena: BS Information Technology (Cum Laude), TESDA NC III, Fortinet-related training, and CCNA studies in progress.",
};

function CredentialPanel({
  title,
  badge,
  badgeClass,
  items,
  footnote,
}: {
  title: string;
  badge: string;
  badgeClass?: string;
  items: Credential[];
  footnote?: string;
}) {
  return (
    <div className="cred-panel">
      <div className="cred-panel-head">
        <h3 className="cred-panel-title">{title}</h3>
        <span className={`status-badge ${badgeClass ?? ""}`}>{badge}</span>
      </div>
      <ul>
        {items.map((cred) => (
          <li key={cred.title} className="cred-item">
            <h4 className="cred-item-title">{cred.title}</h4>
            <p className="cred-item-issuer">{cred.issuer}</p>
            <p className="cred-item-note">{cred.note}</p>
          </li>
        ))}
      </ul>
      {footnote && (
        <p className="cred-item-note" style={{ marginTop: 18 }}>
          {footnote}
        </p>
      )}
    </div>
  );
}

export default function CredentialsPage() {
  return (
    <>
      <PageHero
        crumb="Credentials"
        title={
          <>
            Completed, in progress: <span className="grad">labeled precisely.</span>
          </>
        }
        lede="Qualifications earned, training completed, and study still underway are kept in separate columns. Nothing in progress is presented as a finished certification."
      />

      <section
        className="section credentials"
        aria-label="Credentials and development"
        style={{ paddingBottom: "clamp(36px, 5vw, 48px)" }}
      >
        <div className="container">
          <Reveal>
            <div className="credentials-grid" style={{ marginTop: 0 }}>
              <CredentialPanel
                title="Completed Credentials"
                badge="Completed"
                items={completedCredentials}
                footnote="Certificate images are shown below. Dates and validation details are printed on each certificate."
              />
              <CredentialPanel
                title="Ongoing Development"
                badge="In Progress"
                badgeClass="is-progress"
                items={inProgressCredentials}
                footnote="Development entries move to the Completed column only when the corresponding credential is earned and verifiable."
              />
            </div>
          </Reveal>

          <Reveal delay={2}>
            <h2
              className="section-title"
              style={{ marginTop: 56, fontSize: "clamp(28px, 3vw, 38px)" }}
            >
              Networking certificates.
            </h2>
            <div className="awards-photos" style={{ marginTop: 28 }}>
              <figure className="award-figure">
                <Image
                  src="/images/awards/cert-fortinet-fundamentals.jpg"
                  alt="Fortinet Certified Fundamentals in Cybersecurity certificate awarded to Kenji Decena"
                  width={1200}
                  height={675}
                  sizes="(max-width: 920px) 100vw, 50vw"
                />
                <figcaption className="award-caption">
                  Fortinet Certified Fundamentals in Cybersecurity (NSE 1), Fortinet Training
                  Institute. Achieved April 24, 2026, valid until April 24, 2028.
                </figcaption>
              </figure>
              <figure className="award-figure">
                <Image
                  src="/images/awards/cert-cisco-networking-basics.jpg"
                  alt="Cisco Networking Academy Networking Basics certificate awarded to Kenji Decena"
                  width={1200}
                  height={675}
                  sizes="(max-width: 920px) 100vw, 50vw"
                />
                <figcaption className="award-caption">
                  Networking Basics, Cisco Networking Academy. Completed February 27, 2026.
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <ResumePanel />
        </div>
      </section>

    </>
  );
}
