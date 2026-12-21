"use client";

import { useEffect } from "react";

export function ScrollUrlSync() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        // Top-level sections only: nested ids such as the About gallery's #offers must never
        // claim the URL hash. Only navbar-mapped sections are tracked.
        "main > section[id], footer[id]",
      ),
    );
    if (sections.length === 0) return;

    const intersecting = new Map<HTMLElement, IntersectionObserverEntry>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;
          if (entry.isIntersecting) intersecting.set(section, entry);
          else intersecting.delete(section);
        });

        const current = Array.from(intersecting.values()).sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio,
        )[0]?.target as HTMLElement | undefined;
        if (!current) return;

        const hash = `#${current.id}`;
        if (window.location.hash === hash) return;

        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}${hash}`,
        );
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
