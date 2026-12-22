"use client";

import { ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "sys-arena-review-popup";
const FIRST_VISIT_DELAY_MS = 3 * 24 * 60 * 60 * 1000;
const MINIMUM_ENGAGEMENT_MS = 45 * 1000;
const REPEAT_DELAY_MS = 30 * 24 * 60 * 60 * 1000;

type StoredState = {
  firstVisitedAt?: number;
  dismissedAt?: number;
  lastShownAt?: number;
};

function readStoredState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredState;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    console.warn("[review-popup] Could not read saved popup state.", error);
    return {};
  }
}

function writeStoredState(state: StoredState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("[review-popup] Could not save popup state.", error);
  }
}

export function ReviewPopup({ reviewUrl }: { reviewUrl: string }) {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!reviewUrl) return;

    const now = Date.now();
    const state = readStoredState();
    const firstVisitedAt = state.firstVisitedAt ?? now;
    const nextState = { ...state, firstVisitedAt };
    writeStoredState(nextState);

    if (
      state.dismissedAt ||
      now - firstVisitedAt < FIRST_VISIT_DELAY_MS ||
      (state.lastShownAt && now - state.lastShownAt < REPEAT_DELAY_MS)
    ) {
      return;
    }

    let timer: number | undefined;
    const startEngagementTimer = () => {
      if (document.visibilityState !== "visible" || timer !== undefined) return;
      timer = window.setTimeout(() => {
        setVisible(true);
        writeStoredState({ ...readStoredState(), lastShownAt: Date.now() });
      }, MINIMUM_ENGAGEMENT_MS);
    };
    const stopEngagementTimer = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") startEngagementTimer();
      else stopEngagementTimer();
    };

    startEngagementTimer();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      stopEngagementTimer();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reviewUrl]);

  const dismiss = () => {
    setClosing(true);
    writeStoredState({ ...readStoredState(), dismissedAt: Date.now() });
    window.setTimeout(() => setVisible(false), 180);
  };

  if (!visible || !reviewUrl) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label="Review SYS-Arena"
      className={`fixed bottom-4 right-4 z-[70] w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line bg-elevated p-4 shadow-[0_20px_55px_rgb(0_0_0/0.42)] transition-[opacity,transform] duration-200 motion-reduce:transition-none sm:bottom-6 sm:right-6 ${
        closing ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-heading text-base font-semibold text-fg">Have a moment to share feedback?</p>
          <p className="mt-1 text-sm leading-5 text-muted">
            Leave a review on the official SYS-Arena destination if you found the experience useful.
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss review invitation"
          className="grid size-10 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-fg"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan px-4 text-sm font-semibold text-deep transition-colors hover:bg-lavender"
      >
        Leave a review
        <ExternalLink className="size-4" aria-hidden="true" />
      </a>
    </aside>
  );
}
