"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./preloader.module.css";

const PRELOADER_SEEN_KEY = "sys-arena-preloader-seen";

/**
 * Short brand intro. Its timing lives entirely in CSS, so it always clears on schedule even while
 * scripts are still downloading. JavaScript only removes the finished overlay and remembers it.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
    } catch (error) {
      console.warn("[preloader] Could not save session state.", error);
    }

    const root = rootRef.current;
    if (!root) return;
    const hide = () => setHidden(true);
    // The intro may already be over (or skipped) by the time this script runs.
    const { display, visibility } = getComputedStyle(root);
    if (display === "none" || visibility === "hidden") {
      hide();
      return;
    }
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.target === root) hide();
    };
    root.addEventListener("animationend", onAnimationEnd);
    return () => root.removeEventListener("animationend", onAnimationEnd);
  }, []);

  if (hidden) return null;

  return (
    <div ref={rootRef} className={styles.preloader} aria-hidden="true">
      <div className={styles.grid} />
      <div className={styles.ambient} />
      <div className={styles.particles}>
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} className={styles.particle} />
        ))}
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.liveDot} />
          SYS NETWORK <span className={styles.divider}>/</span> INITIALIZING
        </p>

        <div className={styles.brand}>
          <span className={styles.orbit} />
          <Image
            src="/logo-mark.png"
            alt=""
            width={96}
            height={106}
            priority
            className={styles.logoMark}
          />
        </div>

        <p className={styles.wordmark}>
          SYS<span>-</span>ARENA
        </p>
        <p className={styles.tagline}>
          WHERE TECHNOLOGY MEETS COMPETITIVE GAMING
        </p>

        <div className={styles.loader}>
          <p className={styles.message}>Warming up the battlefield...</p>
          <div className={styles.progressMeta}>
            <span>BOOT SEQUENCE</span>
            <span className={styles.percentage} />
          </div>
          <div className={styles.track}>
            <span className={styles.fill} />
          </div>
          <p className={styles.systemText}>
            <span>ESTABLISHING CONNECTION</span>
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
          </p>
        </div>
      </div>

      <p className={styles.footer}>
        ODISHA, INDIA <span>•</span> PLAYER ONE, STANDBY
      </p>
    </div>
  );
}
