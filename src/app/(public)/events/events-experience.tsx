"use client";

import { Gamepad2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ContentIcon } from "@/components/landing/content-icon";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import { eventCategoryHref } from "@/lib/event-category-link";
import type { Content } from "@/lib/content/schema";
import styles from "./events.module.css";

function EventsTitle({ value }: { value: string }) {
  if (/\*[^*]+\*/.test(value)) return <RichTitle value={value} />;

  const title = value.trimEnd();
  const lastSpace = title.lastIndexOf(" ");
  return (
    <>
      {title.slice(0, lastSpace + 1)}
      <span className="text-gradient">{title.slice(lastSpace + 1)}</span>
    </>
  );
}

export function EventsExperience({
  copy,
  services,
}: {
  copy: Content["events"];
  services: Content["services"];
}) {
  const rootRef = useRef<HTMLElement>(null);
  const categories = services.groups.find((group) => group.name.toLowerCase() === "events")?.items ?? [];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
      );
      gsap.fromTo(
        "[data-section-reveal]",
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.07, delay: 0.3, ease: "power3.out" },
      );
      gsap.to("[data-float]", {
        y: -12,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.7,
        ease: "sine.inOut",
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.experience} aria-labelledby="events-title">
      <div className={styles.atmosphere} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbOne}`} data-float />
        <span className={`${styles.orb} ${styles.orbTwo}`} data-float />
        <span className={styles.orbit} />
      </div>

      <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow} data-hero-reveal>
            <span className={styles.eyebrowDot} />
            <SectionLabel>{copy.label}</SectionLabel>
            <span className={styles.eyebrowDivider} />
            <span className={styles.eyebrowMeta}>SYS-ARENA / EVENT CALENDAR</span>
          </div>
          <h1 id="events-title" className={styles.heroTitle} data-hero-reveal>
            <EventsTitle value={copy.title} />
          </h1>
          <p className={styles.heroIntro} data-hero-reveal>{copy.intro}</p>
        </div>
        <div className={styles.heroArtwork} aria-hidden="true" data-hero-reveal>
          <div className={styles.artHalo} />
          <div className={styles.artRing} />
          <div className={styles.artRingInner} />
          <div className={styles.artCore}>
            <Gamepad2 size={54} strokeWidth={1.2} />
          </div>
          <span className={styles.artNode} />
          <span className={styles.artCaption}>COMPETE / CREATE / CONNECT</span>
        </div>
      </div>

      {categories.length > 0 ? (
        <div id="event-categories" className={styles.categorySection}>
          <div className={styles.categoryHeading} data-section-reveal>
            <SectionLabel>BUILT FOR EVERY KIND OF PLAYER</SectionLabel>
            <span>{categories.length.toString().padStart(2, "0")} WAYS TO ENTER THE ARENA</span>
          </div>
          <ul className={styles.categoryGrid}>
            {categories.map(({ icon, title, text, href }) => (
              <li key={title} data-section-reveal>
                <a
                  href={eventCategoryHref(title, href)}
                  className={styles.categoryCard}
                >
                  <span className={styles.categoryIcon}>
                    <ContentIcon name={icon} className="size-5" />
                  </span>
                  <h2>{title}</h2>
                  <p>{text}</p>
                  <span className={styles.categoryRule} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
