import type { Metadata } from "next";
import { Download, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kenji Decena: email, LinkedIn, and résumé for Information Technology, network infrastructure, and cybersecurity opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title={
          <>
            Let&apos;s build something <span className="grad">that works.</span>
          </>
        }
        lede="For IT operations, network infrastructure, and cybersecurity opportunities, or a technical conversation. Email is the fastest route; LinkedIn works too."
      />

      <section className="section" aria-label="Contact details and form">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <div className="contact-method">
                <span className="contact-method-icon" aria-hidden="true">
                  <Mail />
                </span>
                <div>
                  <p className="contact-method-label">Email</p>
                  <p className="contact-method-value">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </p>
                  <p className="contact-method-note">Professional inquiries and résumé requests.</p>
                </div>
              </div>

              <div className="contact-method">
                <span className="contact-method-icon" aria-hidden="true">
                  <Linkedin />
                </span>
                <div>
                  <p className="contact-method-label">LinkedIn</p>
                  <p className="contact-method-value">
                    <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                      {SITE.linkedinLabel}
                    </a>
                  </p>
                  <p className="contact-method-note">Professional profile and network.</p>
                </div>
              </div>

              <div className="contact-method">
                <span className="contact-method-icon" aria-hidden="true">
                  <MessageCircle />
                </span>
                <div>
                  <p className="contact-method-label">WhatsApp</p>
                  <p className="contact-method-value">
                    <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer">
                      {SITE.whatsapp}
                    </a>
                  </p>
                  <p className="contact-method-note">Kenji Decena. Fastest replies here.</p>
                </div>
              </div>

              <div className="contact-method">
                <span className="contact-method-icon" aria-hidden="true">
                  <Download />
                </span>
                <div>
                  <p className="contact-method-label">Development Résumé</p>
                  <p className="contact-method-value">
                    <a href={SITE.developmentResumePath} download>
                      Kenji_Decena_Development_CV.pdf
                    </a>
                  </p>
                  <p className="contact-method-note">Software development &amp; technical solutions.</p>
                </div>
              </div>

              <div className="contact-method">
                <span className="contact-method-icon" aria-hidden="true">
                  <Download />
                </span>
                <div>
                  <p className="contact-method-label">Networking Résumé</p>
                  <p className="contact-method-value">
                    <a href={SITE.networkingResumePath} download>
                      Kenji_Decena_Networking_CV.pdf
                    </a>
                  </p>
                  <p className="contact-method-note">Network infrastructure, cybersecurity &amp; IT operations.</p>
                </div>
              </div>

              <div className="contact-method" style={{ borderBottom: "none" }}>
                <span className="contact-method-icon" aria-hidden="true">
                  <MapPin />
                </span>
                <div>
                  <p className="contact-method-label">Location</p>
                  <p className="contact-method-value">{SITE.location}</p>
                  <p className="contact-method-note">Based in the Philippines; open to remote opportunities.</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <p className="eyebrow" style={{ marginBottom: 20 }}>
                Send a Message
              </p>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
