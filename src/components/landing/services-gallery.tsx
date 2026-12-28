"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { eventCategoryHref } from "@/lib/event-category-link";
import type { Content } from "@/lib/content/schema";
import styles from "./services-gallery.module.css";

type Offering = Pick<Content["intro"]["points"][number], "title" | "text">;

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "Esports Tournaments": {
    src: "/services/esports.webp",
    alt: "Esports competitors facing the stage at a professional gaming arena",
  },
  "Online Gaming": {
    src: "/services/online-gaming.webp",
    alt: "Gamers playing together at a high-end multiplayer setup",
  },
  Hackathons: {
    src: "/services/hackathons.webp",
    alt: "Students collaborating around laptops in an innovation workspace",
  },
  "Technology Fests": {
    src: "/services/technology-fests.webp",
    alt: "Young attendees watching a presentation at a large technology event",
  },
  Workshops: {
    src: "/services/workshops.webp",
    alt: "An instructor guiding students through a hands-on technology workshop",
  },
  "Seminars & Webinars": {
    src: "/services/seminars.webp",
    alt: "A conference speaker presenting to an engaged audience",
  },
  "Online & On-Ground": {
    src: "/services/online-on-ground.webp",
    alt: "Attendees networking at a technology and gaming event",
  },
};

export function ServicesGallery({ offerings }: { offerings: Offering[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;

    if (!section || !stage || !track) return;

    let active = true;
    let media: ReturnType<typeof import("gsap")["gsap"]["matchMedia"]> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        observer.disconnect();

        void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
          ([{ gsap }, { ScrollTrigger }]) => {
            if (!active) return;

            gsap.registerPlugin(ScrollTrigger);

            const cards = Array.from(
              track.querySelectorAll<HTMLElement>("[data-gallery-card]"),
            );

            media = gsap.matchMedia();

            media.add(
              "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
              () => {
                stage.dataset.enhanced = "true";

                const getDistance = () =>
                  Math.max(0, track.scrollWidth - stage.clientWidth);

                const updateArc = () => {
                  const x = Number(gsap.getProperty(track, "x")) || 0;
                  const stageWidth = stage.clientWidth;

                  cards.forEach((card) => {
                    const center = card.offsetLeft + card.offsetWidth / 2 + x;
                    const position = Math.max(
                      -1.5,
                      Math.min(
                        1.5,
                        (center - stageWidth / 2) / (stageWidth / 2),
                      ),
                    );
                    const distance = Math.min(1, Math.abs(position));

                    gsap.set(card, {
                      y: (1 - Math.cos(distance * 1.05)) * 88,
                      rotationY: -position * 11,
                      rotationZ: position * 1.8,
                      scale: 1 - distance * 0.13,
                      zIndex: 20 - Math.round(distance * 10),
                      transformPerspective: 1100,
                    });
                  });
                };

                const tween = gsap.to(track, {
                  x: () => -getDistance(),
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    pin: section,
                    start: "top top",
                    end: () => `+=${getDistance()}`,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onRefresh: updateArc,
                  },
                  onUpdate: updateArc,
                });

                const refresh = () => ScrollTrigger.refresh();

                window.addEventListener("resize", refresh, { passive: true });
                ScrollTrigger.refresh();

                return () => {
                  window.removeEventListener("resize", refresh);
                  tween.scrollTrigger?.kill();
                  delete stage.dataset.enhanced;
                };
              },
            );
          },
        );
      },
      { rootMargin: "200px" },
    );

    observer.observe(section);

    return () => {
      active = false;
      observer.disconnect();
      media?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="offers"
      className={styles.section}
      aria-labelledby="offers-title"
    >
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>Play, build and learn</span>
          <h3 id="offers-title" className={styles.title}>
            What We Offer
          </h3>
        </div>
        <span className={styles.scrollHint} aria-hidden="true">
          Scroll to explore <span>→</span>
        </span>
      </div>

      <div
        ref={stageRef}
        className={styles.stage}
        role="region"
        aria-label="Seven SYS-Arena services"
        tabIndex={0}
      >
        <ul ref={trackRef} className={styles.track}>
          {offerings.map(({ title, text }, index) => {
            const image = SERVICE_IMAGES[title];
            if (!image) return null;

            return (
              <li key={title} className={styles.item} data-gallery-card>
                <a href={eventCategoryHref(title)} className={styles.cardLink}>
                  <article className={styles.card}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1280px) 360px, (min-width: 768px) 32vw, 82vw"
                      className={styles.image}
                      priority={index < 2}
                    />

                    <div className={styles.overlay} />

                    <div className={styles.cardContent}>
                      <span className={styles.category}>
                        {String(index + 1).padStart(2, "0")} / 07
                      </span>
                      <h4 className={styles.cardTitle}>{title}</h4>
                      <p className={styles.description}>{text}</p>
                    </div>
                  </article>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
