import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { capabilities } from "@/lib/content";

export default function ExpertiseSection() {
  return (
    <section className="section expertise" aria-labelledby="expertise-heading">
      <div className="container">
        <div className="expertise-head">
          <Reveal>
            <p className="eyebrow">Technical Expertise</p>
            <h2 className="section-title" id="expertise-heading" style={{ marginTop: 20 }}>
              Practical capability,
              <br />
              <span className="grad">systematically built.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="lede">
              Four disciplines, developed through coursework, laboratories, and hands-on
              technical work, each documented like the engineering it is.
            </p>
          </Reveal>
        </div>

        <div className="expertise-list">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.number} delay={(i % 3) as 1 | 2 | 3}>
              <article className="expertise-row">
                <span className="expertise-num" aria-hidden="true">
                  {cap.number}
                </span>
                <div>
                  <h3 className="expertise-row-title">{cap.title}</h3>
                  <Link className="expertise-row-link" href={`/projects/${cap.projectSlug}`}>
                    Related work <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
                <div>
                  <p className="expertise-row-summary">{cap.summary}</p>
                  <ul className="tag-list" aria-label={`${cap.title} skills`}>
                    {cap.skills.slice(0, 4).map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  className="expertise-arrow"
                  href={`/projects/${cap.projectSlug}`}
                  aria-label={`View related work for ${cap.title}`}
                >
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
