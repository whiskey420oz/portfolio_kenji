"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive hero layer: pointer parallax on the background plus a
 * soft orange glow that follows the cursor. Desktop fine-pointer only,
 * disabled entirely under prefers-reduced-motion.
 */
export default function HeroMotion() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const hero = glow.closest<HTMLElement>(".hero");
    const media = hero?.querySelector<HTMLElement>(".hero-media");
    if (!hero || !media) return;

    let tx = 0;
    let ty = 0;
    let gx = -999;
    let gy = -999;
    let cx = -999;
    let cy = -999;
    let mx = 0;
    let my = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      gx = e.clientX - r.left;
      gy = e.clientY - r.top;
      if (cx === -999) {
        cx = gx;
        cy = gy;
      }
    };

    const loop = () => {
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      cx += (gx - cx) * 0.08;
      cy += (gy - cy) * 0.08;
      media.style.transform = `translate3d(${mx * -16}px, ${my * -11}px, 0) scale(1.07)`;
      glow.style.transform = `translate3d(${cx - 260}px, ${cy - 260}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    hero.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={glowRef} className="hero-glow" aria-hidden="true" />;
}
