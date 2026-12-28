"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./preloader.module.css";

const MESSAGES = [
  "Warming up the battlefield...",
  "Powering up your gaming universe...",
  "Players, are you ready?",
  "Connecting to the arena...",
  "Preparing your next adventure...",
  "The arena is getting ready...",
  "Almost time to make your move!",
];

const MIN_VISIBLE_MS = 350;
const PRELOADER_SEEN_KEY = "sys-arena-preloader-seen";

type LoaderPhase = "loading" | "exiting" | "hidden";

export function Preloader() {
  const [phase, setPhase] = useState<LoaderPhase>("loading");
  const [progress, setProgress] = useState(4);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PRELOADER_SEEN_KEY) === "1") {
        setPhase("hidden");
        return;
      }
    } catch (error) {
      console.warn("[preloader] Could not read session state.", error);
    }

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    let active = true;
    let finished = false;
    let readyTimer: number | undefined;
    let exitTimer: number | undefined;
    const mountedAt = performance.now();

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const progressTimer = window.setInterval(() => {
      setProgress((current) =>
        Math.min(92, current + Math.max(0.35, (92 - current) * 0.035)),
      );
    }, 100);
    const messageTimer = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % MESSAGES.length);
    }, 2600);

    const ready = Promise.all([
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), { once: true });
          }),
      document.fonts?.ready ?? Promise.resolve(),
    ]);

    const finish = () => {
      if (!active || finished) return;
      finished = true;
      if (readyTimer !== undefined) window.clearTimeout(readyTimer);
      window.clearInterval(progressTimer);
      window.clearInterval(messageTimer);
      setProgress(100);
      setPhase("exiting");

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      exitTimer = window.setTimeout(
        () => {
          if (active) {
            root.style.overflow = previousRootOverflow;
            body.style.overflow = previousBodyOverflow;
            setPhase("hidden");
            try {
              window.sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
            } catch (error) {
              console.warn("[preloader] Could not save session state.", error);
            }
          }
        },
        reducedMotion ? 0 : 520,
      );
    };

    const safetyTimer = window.setTimeout(finish, 12000);
    void ready.then(() => {
      window.clearTimeout(safetyTimer);
      const remaining = Math.max(
        0,
        MIN_VISIBLE_MS - (performance.now() - mountedAt),
      );
      if (remaining === 0) finish();
      else readyTimer = window.setTimeout(finish, remaining);
    });

    return () => {
      active = false;
      window.clearInterval(progressTimer);
      window.clearInterval(messageTimer);
      window.clearTimeout(safetyTimer);
      if (readyTimer !== undefined) window.clearTimeout(readyTimer);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      className={`${styles.preloader} ${phase === "exiting" ? styles.exiting : ""}`}
      role="status"
      aria-label="Loading SYS-Arena"
      aria-live="off"
      aria-busy={phase === "loading"}
    >
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.particles} aria-hidden="true">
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
          <span className={styles.orbit} aria-hidden="true" />
          <Image
            src="/logo-mark.png"
            alt=""
            width={96}
            height={106}
            priority
            className={styles.logoMark}
            aria-hidden="true"
          />
        </div>

        <h1 className={styles.wordmark}>
          SYS<span>-</span>ARENA
        </h1>
        <p className={styles.tagline}>
          WHERE TECHNOLOGY MEETS COMPETITIVE GAMING
        </p>

        <div className={styles.loader}>
          <p
            key={messageIndex}
            className={styles.message}
            aria-live="polite"
            aria-atomic="true"
          >
            {MESSAGES[messageIndex]}
          </p>
          <div className={styles.progressMeta}>
            <span>BOOT SEQUENCE</span>
            <span className={styles.percentage}>{Math.round(progress)}%</span>
          </div>
          <div
            className={styles.track}
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <span className={styles.fill} style={{ width: `${progress}%` }} />
          </div>
          <p className={styles.systemText}>
            <span>ESTABLISHING CONNECTION</span>
            <span className={styles.dots} aria-hidden="true">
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
