import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

const pathways = [
  {
    label: "Dev Career: Software Development",
    title: "Software Development & Technical Solutions",
    copy: "I build web apps and tools, like Basa Santa Rosa, a reading app for elementary learners that won Outstanding Research Paper at the provincial forum.",
    tags: ["Java", "React", "Next.js", "TypeScript", "JavaScript", "Python", "C++", "PHP", "Dart", "Flutter", "Firebase"],
    image: "/images/project-basa.jpg",
    imageAlt: "Kenji Decena presenting his research project with a microphone",
    href: "/development",
    cta: "View Dev Career",
    resumeHref: SITE.developmentResumePath,
    resumeLabel: "Development CV",
  },
  {
    label: "Networking Career: NOC & Infrastructure",
    title: "Network Infrastructure, Cybersecurity & IT Operations",
    copy: "The infrastructure side: routing and switching, SIEM monitoring (Wazuh + OpenSearch), FortiGate policies, Linux, and Windows Server (AD, DHCP, DNS, GPO, backup, file & print). Lab-tested and documented, I show my work.",
    tags: ["TCP/IP · VLANs", "Wazuh SIEM", "FortiGate", "Linux", "Wireshark", "Burp Suite", "Cisco Packet Tracer", "Windows Server"],
    image: "/images/networking-internship.jpg",
    imageAlt: "Kenji during his systems engineering internship, working with a laptop and Fortinet devices at his desk",
    href: "/networking",
    cta: "View Net Career",
    resumeHref: SITE.networkingResumePath,
    resumeLabel: "Networking CV",
  },
];

export default function PathwaysSection() {
  return (
    <section className="section" id="pathways" aria-labelledby="pathways-heading" style={{ background: "var(--color-warm-white)", paddingTop: "clamp(44px, 6vw, 64px)", paddingBottom: "clamp(44px, 6vw, 64px)" }}>
      <div className="container">
        <Reveal>
          <div className="expertise-head" style={{ marginBottom: 48 }}>
            <div>
              <p className="eyebrow">Two Career Paths</p>
              <h2 className="section-title" id="pathways-heading" style={{ marginTop: 20 }}>
                Code and <span className="grad">cables.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="pathways-grid">
          {pathways.map((pathway, i) => (
            <Reveal key={pathway.href} delay={(i + 1) as 2 | 3}>
              <article className="pathway-card">
                <div className="pathway-media">
                  <Image
                    src={pathway.image}
                    alt={pathway.imageAlt}
                    width={1200}
                    height={750}
                    sizes="(max-width: 920px) 100vw, 50vw"
                  />
                </div>
                <div className="pathway-body">
                  <p className="pathway-label">{pathway.label}</p>
                  <h3 className="pathway-title">{pathway.title}</h3>
                  <p className="pathway-copy">{pathway.copy}</p>
                  <ul className="tag-list" aria-label={`${pathway.title} highlights`}>
                    {pathway.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="pathway-foot">
                    <Link className="btn btn-square" href={pathway.href}>
                      {pathway.cta} <ArrowRight aria-hidden="true" />
                    </Link>
                    <a className="pathway-resume" href={pathway.resumeHref} download>
                      <Download aria-hidden="true" />
                      {pathway.resumeLabel} (PDF)
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
