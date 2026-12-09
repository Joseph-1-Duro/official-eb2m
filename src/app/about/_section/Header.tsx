"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Header() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const lines = gsap.utils.toArray<HTMLElement>(".about-header__line, .about-header__accent", containerRef.current);

      if (!lines.length) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(lines, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.set(lines, { autoAlpha: 0, y: 32 });

      gsap.to(lines, {
        autoAlpha: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.18,
        ease: "power3.out",
        overwrite: true,
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="about-header">
      <div className="about-header__inner">
        <h1 className="about-header__title">
          <span className="about-header__line">Turning shared history</span>
          <span className="about-header__line">into scholarships, mentorship,</span>
          <span className="about-header__line">and opportunity</span>
          <span className="about-header__accent">for students of Lagos Island.</span>
        </h1>
      </div>
    </section>
  );
}
