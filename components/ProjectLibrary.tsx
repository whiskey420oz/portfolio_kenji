"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function ProjectLibrary({ items }: { items: Project[] }) {
  const groups = ["All Work", "Dev Career", "Networking Career"];
  const [active, setActive] = useState("All Work");

  const visible =
    active === "All Work"
      ? items
      : items.filter((p) =>
          active === "Dev Career"
            ? p.category === "Software Development"
            : p.category !== "Software Development",
        );

  return (
    <>
      <div className="projects-filter" role="group" aria-label="Filter projects by career path">
        {groups.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filter-chip"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {visible.map((project) => (
          <article key={project.slug} className="project-card">
            <Link
              href={`/projects/${project.slug}`}
              className="project-card-media"
              aria-label={`Read the ${project.title} case study`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={960}
                height={510}
                sizes="(max-width: 920px) 100vw, 50vw"
              />
            </Link>
            <div className="project-card-body">
              <p className="project-card-cat">{project.category}</p>
              <h2 className="project-card-title">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p className="project-card-summary">{project.summary}</p>
              <div className="project-card-foot">
                <span className="project-card-tech">
                  {project.technologies.slice(0, 3).join(" · ")}
                </span>
                <Link className="link-arrow" href={`/projects/${project.slug}`}>
                  Case Study <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
