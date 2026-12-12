import Link from "next/link";
import { Linkedin, Mail, MessageCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" aria-label="Kenji Decena: home">
              <BrandMark />
            </Link>
            <p className="footer-brand-copy">
              Software development, network infrastructure, and IT operations. Based in the
              Philippines.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              <li>
                <Link href="/development">Dev Career</Link>
              </li>
              <li>
                <Link href="/networking">Networking Career</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/credentials">Credentials</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Mail size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 8 }} />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 8 }} />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 8 }} />
                  WhatsApp {SITE.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {SITE.copyrightYear} {SITE.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
