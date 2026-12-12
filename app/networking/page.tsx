import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SpecializationHero from "@/components/SpecializationHero";
import FeaturedProjects from "@/components/FeaturedProjects";
import ExpertiseSection from "@/components/ExpertiseSection";
import ResumePanel from "@/components/ResumePanel";
import { networkingProjects } from "@/lib/projects";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Networking Career: Infrastructure, Cybersecurity & IT Operations",
  description:
    "Networking portfolio of Kenji Decena: network infrastructure, NOC and IT operations, SIEM monitoring with Wazuh and OpenSearch, FortiGate technologies, Linux, and troubleshooting.",
};

export default function NetworkingPage() {
  return (
    <>
      <SpecializationHero
        eyebrow="Networking Career: NOC & IT Operations"
        titleTop="Network Infrastructure."
        titleGradient="Cybersecurity & IT Operations."
        sub="Routing and switching, NOC-minded operations, SIEM monitoring, FortiGate policy, and Linux systems, engineered, verified, and documented."
        image="/images/networking-hero.jpg"
        primaryLabel="View Networking Career Work"
        primaryHref="#selected-work"
        resumeLabel="Download Networking CV"
        resumeHref={SITE.networkingResumePath}
        metaSide={["SIEM Monitoring", "FortiGate", "Linux · NOC Operations"]}
      />
      <FeaturedProjects items={networkingProjects} title="Selected Technical Work" />

      {/* Internship showcase */}
      <section className="section" aria-labelledby="internship-heading">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Internship</p>
            <h2 className="section-title" id="internship-heading" style={{ marginTop: 20 }}>
              What my internship actually looked like.
            </h2>
            <p className="lede" style={{ marginTop: 16, marginBottom: 36 }}>
              Most days, this desk: a laptop, two monitors, and Fortinet equipment to set
              up and check. In between, team meetings and training.
            </p>
          </Reveal>
          <Reveal delay={1}>
            <figure className="award-figure" style={{ margin: 0 }}>
              <Image
                src="/images/networking-internship.jpg"
                alt="Kenji during his systems engineering internship, working with a laptop and Fortinet devices at his desk, with monitoring screens and a team session"
                width={1600}
                height={900}
                sizes="100vw"
              />
              <figcaption className="award-caption">
                Left: setting up and checking equipment at my desk. Top right: monitoring
                work. Bottom right: a team session.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <ExpertiseSection />

      <div className="container" style={{ paddingBottom: "clamp(36px, 5vw, 48px)" }}>
        <ResumePanel />
      </div>
    </>
  );
}
