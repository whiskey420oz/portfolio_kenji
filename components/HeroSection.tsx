import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import HeroMotion from "@/components/HeroMotion";

const PARTICLES = [
  { left: "8%", top: "72%", size: 5, duration: 9, delay: 0 },
  { left: "18%", top: "84%", size: 3, duration: 12, delay: 2 },
  { left: "30%", top: "66%", size: 4, duration: 10, delay: 4 },
  { left: "44%", top: "88%", size: 3, duration: 13, delay: 1 },
  { left: "55%", top: "74%", size: 5, duration: 11, delay: 5 },
  { left: "63%", top: "86%", size: 3, duration: 9, delay: 3 },
  { left: "71%", top: "68%", size: 4, duration: 12, delay: 0.5 },
  { left: "80%", top: "82%", size: 3, duration: 10, delay: 6 },
  { left: "88%", top: "70%", size: 5, duration: 13, delay: 2.5 },
  { left: "94%", top: "86%", size: 3, duration: 11, delay: 4.5 },
  { left: "24%", top: "78%", size: 3, duration: 14, delay: 7 },
  { left: "67%", top: "92%", size: 4, duration: 12, delay: 8 },
];

/**
 * Personal gateway hero: Kenji presenting (Main Pic) as the cinematic
 * background, graded dark with the warm orange overlay, plus the
 * transparent studio portrait panel (bottom-faded via CSS mask)
 * beside the headline.
 *
 * YOUR PHOTOS:
 * - Background: replace `public/images/hero-presenting.jpg`
 * - Portrait:   replace `public/images/kenji-portrait.png`
 * Both are filename swaps, no code changes needed.
 */
export default function HeroSection() {
  return (
    <section className="hero hero--presenting" aria-label="Introduction">
      <div className="hero-media" aria-hidden="true">
        <Image src="/images/hero-presenting.jpg" alt="" fill priority sizes="100vw" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <HeroMotion />
      <div className="hero-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="hero-particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="container hero-content">
        <div className="hero-grid">
          <div>
            <p className="hero-eyebrow hero-anim hero-anim-1">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              Hi, I&apos;m Kenji Decena
            </p>
            <h1 className="hero-title hero-anim hero-anim-2">
              I build software.
              <span className="grad-line">I keep networks running.</span>
            </h1>
            <p className="hero-sub hero-anim hero-anim-3">
              BSIT graduate, Cum Laude. This site is my proof of work, projects,
              awards, and the things I&apos;m still learning. Written straight, no filler.
            </p>
            <div className="hero-actions hero-anim hero-anim-4">
              <Link className="btn btn-outline-pill" href="/development">
                Explore Dev Career
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="link-underline" href="/networking">
                Explore Networking Career
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-portrait-wrap hero-anim hero-anim-3">
            <div className="profile-frame hero-portrait">
              <Image
                src="/images/kenji-portrait.png"
                alt="Kenji Decena"
                width={920}
                height={1100}
                priority
                sizes="(max-width: 920px) 300px, 440px"
              />
            </div>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#pathways" aria-label="Scroll to professional pathways">
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
