import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

/**
 * TODO (Kenji): replace /images/kenji-portrait.png with your professional portrait
 * (portrait orientation recommended, at least 1200px tall).
 */
export default function GatewayProfile() {
  return (
    <section
      className="section profile"
      id="profile"
      aria-labelledby="gateway-profile-heading"
      style={{ paddingTop: "clamp(36px, 5vw, 52px)", paddingBottom: "clamp(40px, 5.5vw, 60px)" }}
    >
      <div className="container">
        <div className="profile-grid">
          <Reveal className="profile-media">
            <div className="profile-frame">
              <Image
                src="/images/kenji-portrait-2.jpg"
                alt="Professional portrait of Kenji Decena"
                width={1080}
                height={1240}
                sizes="(max-width: 920px) 100vw, 45vw"
              />
            </div>
            <p className="profile-caption">
              Kenji Decena: Connect. Protect. Engineer.
            </p>
          </Reveal>

          <div className="profile-copy">
            <Reveal>
              <p className="eyebrow">Professional Profile</p>
              <h2 className="section-title" id="gateway-profile-heading" style={{ marginTop: 20 }}>
                I build things that work,{" "}
                <span className="serif" style={{ fontStyle: "italic" }}>
                  and fix them when they break.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <p>
                I&apos;m Kenji Decena, a <strong>BS Information Technology graduate
                (Cum Laude)</strong> from the Polytechnic University of the Philippines.
                I work on both sides of IT: software development, mainly in Java (with
                React and Next.js on the web side), and infrastructure (networks, security
                monitoring, firewalls, Linux). Most of it started in labs and school
                projects. I wrote it down here the way I actually did it.
              </p>
              <p>
                No inflated titles, no &ldquo;expert&rdquo; claims. If something is still
                in progress, I say so. CCNA included.{" "}
                <span className="serif">
                  Everything here is work I did, or work I&apos;m doing now.
                </span>
              </p>
            </Reveal>
            <Reveal delay={2}>
              <dl className="profile-facts">
                <div className="profile-fact">
                  <dt>Education</dt>
                  <dd>BS Information Technology, Cum Laude</dd>
                </div>
                <div className="profile-fact">
                  <dt>Dev Career</dt>
                  <dd>Software Development &amp; Technical Solutions</dd>
                </div>
                <div className="profile-fact">
                  <dt>Networking Career</dt>
                  <dd>Network Infrastructure · Cybersecurity Operations · IT Operations</dd>
                </div>
                <div className="profile-fact">
                  <dt>In Development</dt>
                  <dd>CCNA studies, in progress</dd>
                </div>
              </dl>
              <div className="profile-actions" style={{ justifyContent: "center" }}>
                <Link className="btn btn-pill" href="/credentials">
                  View Credentials
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
