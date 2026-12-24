"use client";

import { useEffect } from "react";

const NAV_SECTION_IDS = ["home", "about", "freelance", "games", "team", "contact"] as const;

type NavSectionId = (typeof NAV_SECTION_IDS)[number];

function isNavSectionId(id: string): id is NavSectionId {
  return NAV_SECTION_IDS.some((sectionId) => sectionId === id);
}

export function ScrollUrlSync({
  onActiveSection,
}: {
  onActiveSection: (href: string) => void;
}) {
  useEffect(() => {
    const sections = NAV_SECTION_IDS.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [{ id, section }] : [];
    });
    if (sections.length === 0) return;

    let frame = 0;
    let directHashFrame = 0;
    const scrollMargin =
      Number.parseFloat(getComputedStyle(sections[0].section).scrollMarginTop) || 80;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let active = sections[0];
        for (const candidate of sections) {
          const rect = candidate.section.getBoundingClientRect();
          if (rect.top > scrollMargin) break;
          if (rect.bottom > scrollMargin) active = candidate;
        }

        const href = `/#${active.id}`;
        onActiveSection(href);
        if (window.location.hash === `#${active.id}`) return;
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}#${active.id}`,
        );
      });
    };

    const observer = new IntersectionObserver(
      updateActiveSection,
      { rootMargin: `-${scrollMargin}px 0px -55% 0px`, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach(({ section }) => observer.observe(section));
    updateActiveSection();

    const hashId = window.location.hash.slice(1);
    if (isNavSectionId(hashId)) {
      const target = document.getElementById(hashId);
      directHashFrame = requestAnimationFrame(() => {
        const targetTop = target?.getBoundingClientRect().top;
        if (
          target &&
          (targetTop === undefined ||
            targetTop < scrollMargin - 1 ||
            targetTop > scrollMargin + 1)
        ) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(directHashFrame);
    };
  }, [onActiveSection]);

  return null;
}
