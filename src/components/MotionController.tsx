
"use client";

import { useEffect } from "react";

export default function MotionController() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const main = document.querySelector("body > main");

    if (!main) return;

    const sections = Array.from(main.querySelectorAll("section"));
    const revealElements: Element[] = [];

    sections.forEach((section, index) => {
      if (index === 0) return;
      revealElements.push(section);
    });

    main.querySelectorAll(".card-interactive, article").forEach((element) => {
      revealElements.push(element);
    });

    main.querySelectorAll("section img").forEach((element) => {
      revealElements.push(element);
    });

    const uniqueElements = Array.from(new Set(revealElements));

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    uniqueElements.forEach((element) => {
      element.classList.add("motion-reveal");
      observer.observe(element);
    });

    document.documentElement.classList.add("motion-ready");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
