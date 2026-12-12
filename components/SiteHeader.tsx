"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Languages,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { SITE } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const headerClass = [
    "site-header",
    scrolled ? "is-scrolled" : "",
    !isHome ? "is-solid" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const current = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href)) ? ("page" as const) : undefined;

  return (
    <header className={headerClass}>
      {/* Slim white utility bar */}
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <nav className="utility-group" aria-label="Utility">
            <Link className="utility-link" href="/#profile">
              Profile
              <ChevronDown aria-hidden="true" />
            </Link>
            <span className="utility-link" aria-label="Language: English" role="img">
              <Languages aria-hidden="true" />
              EN
              <ChevronDown aria-hidden="true" />
            </span>
          </nav>
          <nav className="utility-group" aria-label="Quick links">
            <Link className="utility-link" href="/contact">
              Contact
            </Link>
            <Link className="utility-link" href="/projects">
              Latest Work
            </Link>
            <a className="utility-link" href={`mailto:${SITE.email}`}>
              Get Support
            </a>
            <a
              className="utility-link utility-link-accent"
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
          </nav>
        </div>
      </div>

      {/* Main navigation */}
      <div className="main-nav">
        <div className="container main-nav-inner">
          <Link href="/" aria-label="Kenji Decena: home">
            <BrandMark />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <Link className="nav-link" href="/development" aria-current={current("/development")}>
              Dev Career
            </Link>
            <Link className="nav-link" href="/networking" aria-current={current("/networking")}>
              Networking Career
            </Link>
            <Link className="nav-link" href="/projects" aria-current={current("/projects")}>
              Projects
            </Link>
            <div
              className="nav-dropdown"
              data-open={moreOpen}
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                className="nav-link"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((v) => !v)}
              >
                More
                <ChevronDown aria-hidden="true" />
              </button>
              <div className="nav-dropdown-menu" role="menu">
                <Link href="/credentials" role="menuitem">
                  Credentials
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <a href={SITE.developmentResumePath} role="menuitem" download>
                  Development CV (PDF)
                  <Download aria-hidden="true" />
                </a>
                <a href={SITE.networkingResumePath} role="menuitem" download>
                  Networking CV (PDF)
                  <Download aria-hidden="true" />
                </a>
              </div>
            </div>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            <Link href="/development">
              Dev Career <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/networking">
              Networking Career <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/projects">
              Projects <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/credentials">
              Credentials <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
