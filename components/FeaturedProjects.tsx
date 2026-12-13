"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/projects";

const CARD_STEP = 412; // card width (392) + gap (20)

export default function FeaturedProjects({
  items,
  title = "Selected Technical Work",
}: {
  items: Project[];
  title?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0.08);

  const updateState = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < max - 8);
    setProgress(max <= 0 ? 1 : 0.08 + (track.scrollLeft / max) * 0.92);
  };

  useEffect(() => {
    updateState();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateState, { passive: true });
    window.addEventListener("resize", updateState);
    return () => {
      track.removeEventListener("scroll", updateState);
      window.removeEventListener("resize", updateState);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scroll = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * CARD_STEP, behavior: "smooth" });
  };

  return (
    <section className="featured" id="selected-work" aria-labelledby="featured-heading">
      <div className="container">
        <div className="featured-head">
          <h2 className="featured-title" id="featured-heading">
            {title}
          </h2>
          <div className="featured-controls">
            <button
              type="button"
              className="carousel-btn"
              onClick={() => scroll(-1)}
              disabled={!canPrev}
              aria-label="Previous projects"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-btn"
              onClick={() => scroll(1)}
              disabled={!canNext}
              aria-label="Next projects"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="featured-track" ref={trackRef}>
          {items.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="featured-card"
            >
              <span className="featured-thumb">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={236}
                  height={250}
                  sizes="118px"
                  style={project.thumbPosition ? { objectPosition: project.thumbPosition } : undefined}
                />
              </span>
              <span className="featured-body">
                <span className="featured-cat">{project.category}</span>
                <span className="featured-name">{project.title}</span>
                <span className="featured-tech">
                  Case study <ArrowRight size={13} aria-hidden="true" style={{ verticalAlign: "-2px" }} />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="featured-progress" aria-hidden="true">
          <div
            className="featured-progress-bar"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
