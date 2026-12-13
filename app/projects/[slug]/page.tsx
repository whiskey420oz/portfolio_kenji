import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getAdjacentProjects, getProject, projects } from "@/lib/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Kenji Decena`,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

const TOC = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "environment", num: "02", label: "Technical Environment" },
  { id: "implementation", num: "03", label: "Implementation" },
  { id: "challenges", num: "04", label: "Challenges & Troubleshooting" },
  { id: "results", num: "05", label: "Results & Observations" },
  { id: "lessons", num: "06", label: "Lessons Learned" },
  { id: "documentation", num: "07", label: "Screenshots & Documentation" },
];

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const hasDocumentation = project.screenshots.some((s) => s.image);

  return (
    <>
      <div className="case-hero">
        <div className="container">
          <div className="case-hero-grid">
            <Reveal>
              <p className="page-crumb">
                <Link href="/projects">Projects</Link> / {project.category}
              </p>
              <h1 className="page-title">{project.title}</h1>
              <p className="page-lede">{project.summary}</p>
              <dl className="case-meta">
                <div className="case-meta-row">
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
                <div className="case-meta-row">
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div className="case-meta-row">
                  <dt>Technologies</dt>
                  <dd>{project.technologies.join(" · ")}</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={1}>
              <div
                className="case-hero-media"
                style={
                  project.heroPortrait
                    ? { aspectRatio: "4 / 4.6", maxHeight: 480, justifySelf: "end", width: "min(100%, 420px)" }
                    : undefined
                }
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.heroPortrait ? 700 : 1200}
                  height={project.heroPortrait ? 800 : 750}
                  sizes="(max-width: 1080px) 100vw, 45vw"
                  style={project.heroPortrait ? { objectPosition: "center 28%" } : undefined}
                  priority
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <section className="section" aria-label={`${project.title} case study`}>
        <div className="container">
          <div className="case-layout">
            <aside className="case-toc" aria-label="Case study contents">
              <p className="case-toc-title">Case Study</p>
              {TOC.filter((item) => hasDocumentation || item.id !== "documentation").map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  <span>{item.num}</span> {item.label}
                </a>
              ))}
            </aside>

            <div>
              <article className="case-section" id="overview">
                <div className="case-section-head">
                  <span className="case-section-num">01</span>
                  <h2>Overview</h2>
                </div>
                {project.overview.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </article>

              <article className="case-section" id="environment">
                <div className="case-section-head">
                  <span className="case-section-num">02</span>
                  <h2>Technical Environment</h2>
                </div>
                <ul className="case-list">
                  {project.environment.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="tag-list" style={{ marginTop: 10 }} aria-label="Tools and technologies">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="case-section" id="implementation">
                <div className="case-section-head">
                  <span className="case-section-num">03</span>
                  <h2>Implementation</h2>
                </div>
                <ul className="case-list">
                  {project.implementation.map((step) => (
                    <li key={step.slice(0, 32)}>{step}</li>
                  ))}
                </ul>
              </article>

              <article className="case-section" id="challenges">
                <div className="case-section-head">
                  <span className="case-section-num">04</span>
                  <h2>Challenges &amp; Troubleshooting</h2>
                </div>
                <ul className="case-list">
                  {project.challenges.map((item) => (
                    <li key={item.slice(0, 32)}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-section" id="results">
                <div className="case-section-head">
                  <span className="case-section-num">05</span>
                  <h2>Results &amp; Observations</h2>
                </div>
                <ul className="case-list">
                  {project.results.map((item) => (
                    <li key={item.slice(0, 32)}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-section" id="lessons">
                <div className="case-section-head">
                  <span className="case-section-num">06</span>
                  <h2>Lessons Learned</h2>
                </div>
                <ul className="case-list">
                  {project.lessons.map((item) => (
                    <li key={item.slice(0, 32)}>{item}</li>
                  ))}
                </ul>
              </article>

              {hasDocumentation && (
                <article className="case-section" id="documentation">
                  <div className="case-section-head">
                    <span className="case-section-num">07</span>
                    <h2>Screenshots &amp; Technical Documentation</h2>
                  </div>
                  <p>Evidence from the project itself.</p>
                  {project.screenshots
                    .filter((shot) => shot.image)
                    .map((shot) => (
                      <figure key={shot.caption} className="case-shot">
                        <Image
                          src={shot.image}
                          alt={shot.imageAlt ?? shot.caption}
                          width={1400}
                          height={1000}
                          sizes="(max-width: 920px) 100vw, 760px"
                        />
                        <figcaption>{shot.caption}</figcaption>
                      </figure>
                    ))}
                </article>
              )}

              <nav className="case-nav" aria-label="More projects">
                {prev ? (
                  <Link className="case-nav-card" href={`/projects/${prev.slug}`}>
                    <p className="case-nav-label">
                      <ArrowLeft size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 6 }} />
                      Previous Project
                    </p>
                    <p className="case-nav-title">{prev.title}</p>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link className="case-nav-card is-next" href={`/projects/${next.slug}`}>
                    <p className="case-nav-label">
                      Next Project{" "}
                      <ArrowRight size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginLeft: 6 }} />
                    </p>
                    <p className="case-nav-title">{next.title}</p>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
      <Link className="case-nav-card is-next" href={`/projects/${next.slug}`}>
                    <p className="case-nav-label">
                      Next Project{" "}
                      <ArrowRight size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginLeft: 6 }} />
                    </p>
                    <p className="case-nav-title">{next.title}</p>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
