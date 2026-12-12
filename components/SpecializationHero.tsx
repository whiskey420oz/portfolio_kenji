import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Download } from "lucide-react";

interface SpecializationHeroProps {
  eyebrow: string;
  titleTop: string;
  titleGradient: string;
  sub: string;
  image: string;
  /** Stronger left grade for brighter photography (development hero). */
  bright?: boolean;
  primaryLabel: string;
  primaryHref: string;
  resumeLabel: string;
  resumeHref: string;
  metaSide: string[];
}

/**
 * Reusable cinematic hero for specialization pages (/development,
 * /networking), same enterprise composition as the gateway hero,
 * with pathway-specific imagery and résumé download.
 */
export default function SpecializationHero({
  eyebrow,
  titleTop,
  titleGradient,
  sub,
  image,
  bright = false,
  primaryLabel,
  primaryHref,
  resumeLabel,
  resumeHref,
  metaSide,
}: SpecializationHeroProps) {
  return (
    <section className={`hero hero--spec${bright ? " hero--bright" : ""}`} aria-label={`${titleTop} ${titleGradient}`}>
      <div className="hero-media" aria-hidden="true">
        <Image src={image} alt="" fill priority sizes="100vw" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <p className="hero-meta hero-anim hero-anim-4" aria-hidden="true">
        {metaSide.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      <div className="container hero-content">
        <p className="hero-eyebrow hero-anim hero-anim-1">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="hero-title hero-anim hero-anim-2">
          {titleTop}
          <span className="grad-line">{titleGradient}</span>
        </h1>
        <p className="hero-sub hero-anim hero-anim-3">{sub}</p>
        <div className="hero-actions hero-anim hero-anim-4">
          <Link className="btn btn-outline-pill" href={primaryHref}>
            {primaryLabel}
            <ArrowRight aria-hidden="true" />
          </Link>
          <a className="link-underline" href={resumeHref} download>
            <Download aria-hidden="true" />
            {resumeLabel}
          </a>
        </div>
      </div>

      <a className="hero-scroll" href="#selected-work" aria-label="Scroll to selected work">
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
