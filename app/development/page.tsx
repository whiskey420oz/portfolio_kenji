import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import SpecializationHero from "@/components/SpecializationHero";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectLibrary from "@/components/ProjectLibrary";
import Reveal from "@/components/Reveal";
import { developmentProjects } from "@/lib/projects";
import { developmentSkills } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dev Career: Software Development & Technical Solutions",
  description:
    "Development portfolio of Kenji Decena: software and application development with React, Next.js, and TypeScript, automation, and technical solutions, verified with production builds.",
};

export default function DevelopmentPage() {
  return (
    <>
      <SpecializationHero
        eyebrow="Dev Career: Software Development"
        titleTop="Software Development."
        titleGradient="Technical Solutions."
        sub="Web apps, mobile apps, and tools. Built clean, tested properly."
        image="/images/dev-hero.jpg"
        bright
        primaryLabel="View Dev Career Work"
        primaryHref="#selected-work"
        resumeLabel="Download Development CV"
        resumeHref={SITE.developmentResumePath}
        metaSide={[]}
      />

      {/* Awards & recognition, Basa Santa Rosa */}
      <section
        className="section"
        aria-labelledby="awards-heading"
        style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
      >
        <div className="container">
          <Reveal>
            <p className="eyebrow">Awards &amp; Recognition</p>
            <h2 className="section-title" id="awards-heading" style={{ marginTop: 20 }}>
              Outstanding research,
              <br />
              <span className="grad">presented and awarded provincially.</span>
            </h2>
            <p className="lede" style={{ marginTop: 18, marginBottom: 44 }}>
              “Basa Santa Rosa: A Phonetic-Based Learning Application for Learners at Santa
              Rosa Elementary School, Mulanay, Quezon”, Outstanding Research Paper and Best
              Presenter at the Provincial Research Forum (SIKAP 2026), Southern Luzon State
              University, December 9, 2026.
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className="awards-photos">
              <figure className="award-figure award-photo">
                <Image
                  src="/images/awards/award-receiving-2.jpg"
                  alt="Kenji Decena holding the Certificate of Recognition during the awarding at Southern Luzon State University"
                  width={1200}
                  height={800}
                  sizes="(max-width: 920px) 100vw, 50vw"
                />
                <figcaption className="award-caption">
                  Receiving the Certificate of Recognition, Provincial Research Forum, SLSU
                  Lucban, December 9, 2026 (Quezon Provincial Information Office).
                </figcaption>
              </figure>
              <figure className="award-figure award-photo">
                <Image
                  src="/images/awards/award-receiving-1.jpg"
                  alt="Kenji Decena with fellow researchers and officials holding participation certificates"
                  width={1200}
                  height={800}
                  sizes="(max-width: 920px) 100vw, 50vw"
                />
                <figcaption className="award-caption">
                  With fellow researchers and officials at the awarding ceremony , 
                  certificates from the Provincial Research Forum (SIKAP 2026).
                </figcaption>
              </figure>
            </div>

            <div className="awards-certs">
              <figure className="award-figure">
                <Image
                  src="/images/awards/cert-outstanding-research.jpg"
                  alt="Certificate of Recognition for Outstanding Research Paper awarded to Basa Santa Rosa"
                  width={1200}
                  height={948}
                  sizes="(max-width: 920px) 100vw, 33vw"
                />
                <figcaption className="award-caption">
                  Outstanding Research Paper, Research Track 1: Education, Culture, and
                  Community Development.
                </figcaption>
              </figure>
              <figure className="award-figure">
                <Image
                  src="/images/awards/cert-best-presenter.jpg"
                  alt="Certificate of Recognition for Best Presenter awarded to Kenji R. Decena"
                  width={1200}
                  height={950}
                  sizes="(max-width: 920px) 100vw, 33vw"
                />
                <figcaption className="award-caption">
                  Best Presenter, awarded to Kenji R. Decena at the same forum.
                </figcaption>
              </figure>
              <figure className="award-figure">
                <Image
                  src="/images/awards/cert-participation.jpg"
                  alt="Certificate of Participation awarded to Kenji R. Decena for the Provincial Research Forum"
                  width={1200}
                  height={945}
                  sizes="(max-width: 920px) 100vw, 33vw"
                />
                <figcaption className="award-caption">
                  Certificate of Participation, Provincial Research Forum, December 9, 2026.
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <p style={{ marginTop: 36 }}>
              <Link className="link-arrow" href="/projects/basa-santa-rosa">
                Read the Basa Santa Rosa case study <ArrowRight aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>


      <FeaturedProjects items={developmentProjects} title="Featured Development Work" />

      {/* Technical skills: compact rows, tags only */}
      <section
        className="section"
        aria-labelledby="dev-skills-heading"
        style={{ paddingTop: "clamp(36px, 5vw, 52px)", paddingBottom: "clamp(44px, 6vw, 64px)" }}
      >
        <div className="container">
          <Reveal>
            <p className="eyebrow">Development Skills</p>
            <h2 className="section-title" id="dev-skills-heading" style={{ marginTop: 20 }}>
              What I code with.
            </h2>
          </Reveal>

          <Reveal delay={1}>
            <div className="expertise-list skills-compact" style={{ marginTop: 28 }}>
              {developmentSkills.map((skill) => (
                <div key={skill.number} className="expertise-row">
                  <span className="expertise-num" aria-hidden="true">
                    {skill.number}
                  </span>
                  <h3 className="expertise-row-title">{skill.title}</h3>
                  <ul className="tag-list" style={{ marginTop: 0 }} aria-label={`${skill.title} skills`}>
                    {skill.skills.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Automation approach band */}
      <section className="section profile" aria-labelledby="automation-heading">
        <div className="container">
          <div className="profile-grid">
            <Reveal className="profile-media">
              <div className="profile-frame">
                <Image
                  src="/images/project-automation.jpg"
                  alt="Kenji at his Ardent workstation during his internship, working at dual monitors and a laptop"
                  style={{ objectPosition: "35% 25%" }}
                  width={1080}
                  height={1240}
                  sizes="(max-width: 920px) 100vw, 45vw"
                />
              </div>
              <p className="profile-caption">Automation &amp; technical solutions</p>
            </Reveal>
            <div className="profile-copy">
              <Reveal>
                <p className="eyebrow">Automation &amp; Technical Solutions</p>
                <h2 className="section-title" id="automation-heading" style={{ marginTop: 20 }}>
                  Hours of manual email work,{" "}
                  <span className="serif" style={{ fontStyle: "italic" }}>
                    now automatic.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={1}>
                <p>
                  At Ardent, I built a Power Automate flow that translates and categorizes
                  sales emails into the Systems Engineering team&apos;s shared sheets. Work
                  that took hours now runs on its own, so the team can focus on their
                  other jobs.
                </p>
              </Reveal>
              <Reveal delay={2}>
                <dl className="profile-facts">
                  <div className="profile-fact">
                    <dt>Focus</dt>
                    <dd>Power Automate workflow for sales email routing</dd>
                  </div>
                  <div className="profile-fact">
                    <dt>Standard</dt>
                    <dd>Translated and categorized into the team&apos;s shared sheets</dd>
                  </div>
                  <div className="profile-fact">
                    <dt>Status</dt>
                    <dd>Hours of manual sorting, now automatic</dd>
                  </div>
                </dl>
                <div className="profile-actions">
                  <Link className="btn btn-pill" href="/projects/email-automation-power-automate">
                    Read the case study <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Development project library */}
      <section className="section" aria-labelledby="dev-projects-heading">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Development Projects</p>
            <h2 className="section-title" id="dev-projects-heading" style={{ marginTop: 20, marginBottom: 44 }}>
              Documented case studies,
              <br />
              <span className="grad">entry by entry.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <ProjectLibrary items={developmentProjects} />
          </Reveal>
        </div>
      </section>

      {/* Development résumé band */}
      <section aria-label="Development résumé download">
        <div className="container" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
          <Reveal>
            <div
              style={{
                background: "var(--color-obsidian)",
                color: "#fff",
                padding: "clamp(32px, 4vw, 52px)",
                display: "flex",
                flexWrap: "wrap",
                gap: 28,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ maxWidth: 560 }}>
                <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 700, lineHeight: 1.2 }}>
                  Dev Career résumé.
                </h2>
                <p style={{ marginTop: 12, color: "rgba(255,255,255,0.72)", fontSize: 16, lineHeight: 1.7 }}>
                  Software development &amp; technical solutions, distinct from the
                  networking CV, which covers infrastructure and cybersecurity operations.
                </p>
              </div>
              <div className="resume-actions-row">
                <a className="btn btn-pill" href={SITE.developmentResumePath} download>
                  <Download aria-hidden="true" /> Kenji_Decena_Development_CV.pdf
                </a>
                <a className="btn btn-square-outline-light" href={SITE.networkingResumePath} download>
                  Networking CV instead
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
