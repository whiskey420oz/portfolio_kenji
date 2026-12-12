"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3;
  as?: "div" | "section" | "article" | "li";
}

/** Gentle reveal-on-scroll wrapper. Respects prefers-reduced-motion via CSS. */
export default function Reveal({ children, className = "", delay, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";
  const classes = ["reveal", visible ? "is-visible" : "", delay ? `reveal-delay-${delay}` : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={(node: HTMLDivElement | null) => {
        ref.current = node;
      }}
      className={classes}
    >
      {children}
    </Tag>
  );
}
