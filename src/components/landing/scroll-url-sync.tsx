"use client";

import { useEffect } from "react";

const NAV_TARGETS = [
  { id: "home", sectionIds: ["home"] },
  { id: "about", sectionIds: ["about", "offers"] },
  { id: "freelance", sectionIds: ["freelance"] },
  { id: "games", sectionIds: ["games"] },
  { id: "team", sectionIds: ["team"] },
  { id: "faq", sectionIds: ["faq"] },
  { id: "contact", sectionIds: ["contact"] },
] as const;

export type TrackedSectionId = (typeof NAV_TARGETS)[number]["id"];

function isNavSectionId(id: string): id is TrackedSectionId {
  return NAV_TARGETS.some((target) => target.id === id);
}

export function ScrollUrlSync({
  onActiveSection,
}: {
  onActiveSection: (id: TrackedSectionId) => void;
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
      { id: TrackedSectionId; section: HTMLElement } | undefined;
    let pendingHashScroll:
      { id: TrackedSectionId; section: HTMLElement } | undefined;

    const getScrollMarker = () =>
      Number.parseFloat(
        getComputedStyle(observedSections[0]).scrollMarginTop,
      ) || 80;

    const replaceHash = (id: TrackedSectionId) => {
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
            const targetTop =
              pendingHashTarget.section.getBoundingClientRect().top;
            if (targetTop > marker + 1) {
              return;
            }
            pendingHashTarget = undefined;
          }
        }

        let active: (typeof NAV_TARGETS)[number] = NAV_TARGETS[0];
        for (const target of NAV_TARGETS) {
          const section = document.getElementById(target.sectionIds[0]);
          if (!section) continue;
          if (section.getBoundingClientRect().top > marker + 1) break;
          active = target;
        }

        onActiveSection(active.id);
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
      pendingHashScroll = { id: hashId, section: target };
      onActiveSection(hashId);
      requestAnimationFrame(() => {
        const top =
          window.scrollY +
          target.getBoundingClientRect().top -
          getScrollMarker();
        window.scrollTo({ top, behavior: "smooth" });
        updateActiveSection();
      });
    };

    const onScrollEnd = () => {
      if (!pendingHashScroll) return;
      if (window.location.hash !== `#${pendingHashScroll.id}`) {
        pendingHashScroll = undefined;
        return;
      }

      const { section } = pendingHashScroll;
      pendingHashScroll = undefined;
      const top =
        window.scrollY +
        section.getBoundingClientRect().top -
        getScrollMarker();
      if (Math.abs(top - window.scrollY) > 1) {
        window.scrollTo({ top, behavior: "instant" });
      }
    };

    const onResize = () => {
      createObserver();
      updateActiveSection();
    };

    createObserver();
    updateActiveSection();
    if (isNavSectionId(window.location.hash.slice(1))) scrollToHash();

    const onHashChange = () => scrollToHash();

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", onResize);
    document.addEventListener("scrollend", onScrollEnd);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("scrollend", onScrollEnd);
    };
  }, [onActiveSection]);

  return null;
}
