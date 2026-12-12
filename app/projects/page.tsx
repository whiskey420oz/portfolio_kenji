import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectLibrary from "@/components/ProjectLibrary";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects by Kenji Decena: Dev Career and Networking Career case studies.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Projects"
        title={
          <>
            Selected <span className="grad">work.</span>
          </>
        }
      />

      <section className="section" aria-label="Projects" style={{ paddingTop: "clamp(28px, 4vw, 44px)" }}>
        <div className="container">
          <ProjectLibrary items={projects} />
        </div>
      </section>

    </>
  );
}
