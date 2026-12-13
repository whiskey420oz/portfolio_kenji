import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import PathwaysSection from "@/components/PathwaysSection";
import GatewayProfile from "@/components/GatewayProfile";
import ContactSection from "@/components/ContactSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import { projects, type Project } from "@/lib/projects";

const featured: Project[] = [
  "basa-santa-rosa",
  "american-ribs-wings-pos",
  "katubig-water-refilling",
  "siem-monitoring",
  "firewall-network-security",
]
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is Project => Boolean(p));

export const metadata: Metadata = {
  title: "Kenji Decena: Dev Career & Networking Career",
  description:
    "I'm Kenji Decena: I build software and keep networks running. Dev Career and Networking Career portfolios, projects, and awards. Proof of work, written straight.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects items={featured} title="Selected Work" />
      <PathwaysSection />
      <GatewayProfile />
      <ContactSection />
    </>
  );
}
