import { Download, Linkedin, Mail, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

/**
 * Homepage closing contact block, intentionally minimal:
 * one email action, plus quiet text links for LinkedIn and the CVs.
 */
export default function ContactSection() {
  return (
    <section className="contact-cta" aria-labelledby="contact-heading">
      <div className="container contact-cta-inner">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="contact-cta-title" id="contact-heading" style={{ marginTop: 22 }}>
            Let&apos;s build something
            <br />
            that works<span className="dot">.</span>
          </h2>
          <p className="contact-cta-sub">
            IT operations, network infrastructure, cybersecurity, or a good technical
            conversation. Email reaches me fastest.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <div className="contact-cta-actions">
            <a className="btn btn-pill" href={`mailto:${SITE.email}`}>
              <Mail aria-hidden="true" />
              {SITE.email}
            </a>
          </div>

          <p className="contact-links-row">
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <a href={SITE.developmentResumePath} download>
              <Download aria-hidden="true" />
              Development CV
            </a>
            <span aria-hidden="true">·</span>
            <a href={SITE.networkingResumePath} download>
              <Download aria-hidden="true" />
              Networking CV
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
