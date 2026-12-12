import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

interface PageHeroProps {
  crumb: string;
  title: ReactNode;
  lede?: string;
}

export default function PageHero({ crumb, title, lede }: PageHeroProps) {
  return (
    <div className="page-hero">
      <div className="container page-hero-inner">
        <Reveal>
          <p className="page-crumb">{crumb}</p>
          <h1 className="page-title">{title}</h1>
          {lede && <p className="page-lede">{lede}</p>}
        </Reveal>
      </div>
    </div>
  );
}
