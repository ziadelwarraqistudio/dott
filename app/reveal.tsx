"use client";

import { ReactNode, useEffect, useRef } from "react";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements?.length) return;
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -24px 0px" });
    elements.forEach(element => { element.classList.add("reveal-ready"); observer.observe(element); });
    return () => observer.disconnect();
  }, []);

  return <div className={`reveal-root ${className}`} ref={root}>{children}</div>;
}
