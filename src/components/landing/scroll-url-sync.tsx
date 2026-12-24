"use client";

import { useEffect } from "react";

const NAV_TARGETS = [
  { id: "home", sectionIds: ["home"] },
  { id: "about", sectionIds: ["about", "offers"] },
  { id: "freelance", sectionIds: ["freelance"] },
  { id: "games", sectionIds: ["games"] },
  { id: "team", sectionIds: ["team"] },
  { id: "contact", sectionIds: ["contact"] },
] as const;

type NavSectionId = (typeof NAV_TARGETS)[number]["id"];

function isNavSectionId(id: string): id is NavSectionId {
  return NAV_TARGETS.some((target) => target.id === id);
}

export function ScrollUrlSync({
  onActiveSection,
}: {
  onActiveSection: (href: string) => void;
}) {
  useEffect(() => {
    const observedSections = NAV_TARGETS.flatMap((target) =>
      target.sectionIds.flatMap((id) => {
        const section = document.getElementById(id);
        return section ? [section] : [];
      }),
    );
    if (observedSections.length === 0) return;

    let frame = 0;
    let observer: IntersectionObserver | null = null;
    let pendingHashTarget:
      | { id: NavSectionId; section: HTMLElement }
      | undefined;

    const getScrollMarker = () =>
      Number.parseFloat(getComputedStyle(observedSections[0]).scrollMarginTop) || 80;

    const replaceHash = (id: NavSectionId) => {
      if (window.location.hash === `#${id}`) return;
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}#${id}`,
      );
    };

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = getScrollMarker();

        if (pendingHashTarget) {
          if (window.location.hash !== `#${pendingHashTarget.id}`) {
            pendingHashTarget = undefined;
          } else {
            const targetTop = pendingHashTarget.section.getBoundingClientRect().top;
            if (targetTop < marker - 1 || targetTop > marker + 1) {
              return;
            }
            pendingHashTarget = undefined;
          }
        }

        let active: (typeof NAV_TARGETS)[number] = NAV_TARGETS[0];
        for (const target of NAV_TARGETS) {
          const section = document.getElementById(target.sectionIds[0]);
          if (!section) continue;
          if (section.getBoundingClientRect().top > marker) break;
          active = target;
        }

        const href = `/#${active.id}`;
        onActiveSection(href);
        replaceHash(active.id);
      });
    };

    const createObserver = () => {
      observer?.disconnect();
      const marker = getScrollMarker();
      const bottomMargin = Math.max(0, window.innerHeight - marker - 1);
      observer = new IntersectionObserver(updateActiveSection, {
        rootMargin: `-${marker}px 0px -${bottomMargin}px 0px`,
        threshold: 0,
      });
      observedSections.forEach((section) => observer?.observe(section));
    };

    const scrollToHash = () => {
      const hashId = window.location.hash.slice(1);
      if (!isNavSectionId(hashId)) return;
      const target = document.getElementById(hashId);
      if (!target) return;

      pendingHashTarget = { id: hashId, section: target };
      onActiveSection(`/#${hashId}`);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      updateActiveSection();
    };

    const onResize = () => {
      createObserver();
      updateActiveSection();
    };

    createObserver();
    updateActiveSection();
    if (isNavSectionId(window.location.hash.slice(1))) scrollToHash();

    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("resize", onResize);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("resize", onResize);
    };
  }, [onActiveSection]);

  return null;
}
