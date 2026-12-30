"use client";

import { useEffect, useState } from "react";

type CookiePreferences = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
};

type SavedConsent = {
  version: 2;
  acceptedAt: number;
  preferences: CookiePreferences;
};

const STORAGE_KEY = "sys-arena-cookie-consent-v2";
const CONSENT_DURATION_MS = 30 * 24 * 60 * 60 * 1000;
const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};
const COOKIE_SETTINGS_EVENT = "sys-arena:open-cookie-settings";

function isSavedConsent(
  value: unknown,
  now = Date.now(),
): value is SavedConsent {
  if (!value || typeof value !== "object") return false;
  const consent = value as Partial<SavedConsent>;
  const preferences = consent.preferences;
  return (
    consent.version === 2 &&
    typeof consent.acceptedAt === "number" &&
    Number.isFinite(consent.acceptedAt) &&
    consent.acceptedAt >= 0 &&
    consent.acceptedAt <= now &&
    now - consent.acceptedAt < CONSENT_DURATION_MS &&
    !!preferences &&
    preferences.essential === true &&
    typeof preferences.analytics === "boolean" &&
    typeof preferences.marketing === "boolean"
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}
      className="rounded text-muted hover:text-fg"
    >
      Cookie Settings
    </button>
  );
}

export function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isSavedConsent(parsed)) {
          setPreferences(parsed.preferences);
          setIsOpen(false);
        } else {
          setIsOpen(true);
        }
      } else {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
      setStorageError(
        "Your browser could not access saved cookie preferences.",
      );
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    const openSettings = () => {
      setIsOpen(true);
      setIsCustomizing(true);
      setStorageError("");
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, openSettings);
    return () =>
      window.removeEventListener(COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  const savePreferences = (next: CookiePreferences) => {
    try {
      const saved: SavedConsent = {
        version: 2,
        acceptedAt: Date.now(),
        preferences: next,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      setPreferences(next);
      setIsOpen(false);
      setIsCustomizing(false);
      setStorageError("");
    } catch {
      setStorageError(
        "Cookie preferences could not be saved. Check your browser's storage settings and try again.",
      );
    }
  };

  if (!ready || !isOpen) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-100 mx-auto max-h-[85dvh] max-w-2xl overflow-y-auto rounded-2xl border border-line bg-deep/95 p-4 shadow-[0_16px_48px_rgb(0_0_0/0.4)] backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:mx-0 sm:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-base font-semibold text-fg">
            {isCustomizing ? "Cookie preferences" : "Your privacy matters"}
          </h2>
          <p className="mt-1 text-sm leading-5 text-muted">
            {isCustomizing
              ? "Choose which optional cookies SYS-Arena may use. Essential cookies are always on."
              : "We use essential cookies to keep this site working. You can choose whether to allow optional analytics and marketing cookies."}
          </p>
        </div>
      </div>

      {isCustomizing ? (
        <div className="mt-4 grid gap-2">
          <PreferenceRow
            title="Essential Cookies"
            description="Required for the website to work."
            checked
            disabled
          />
          <PreferenceRow
            title="Analytics Cookies"
            description="Help us understand how visitors use the site."
            checked={preferences.analytics}
            onChange={(checked) =>
              setPreferences((current) => ({ ...current, analytics: checked }))
            }
          />
          <PreferenceRow
            title="Marketing Cookies"
            description="Support relevant promotional content."
            checked={preferences.marketing}
            onChange={(checked) =>
              setPreferences((current) => ({ ...current, marketing: checked }))
            }
          />
        </div>
      ) : null}

      {storageError ? (
        <p role="alert" className="mt-3 text-sm text-rose-300">
          {storageError}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {isCustomizing ? (
          <>
            <button
              type="button"
              onClick={() => savePreferences(preferences)}
              className="min-h-10 flex-1 rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-button-fg transition-opacity hover:opacity-90 sm:flex-none"
            >
              Save preferences
            </button>
            <button
              type="button"
              onClick={() =>
                savePreferences({
                  essential: true,
                  analytics: false,
                  marketing: false,
                })
              }
              className="cookie-consent-action min-h-10 flex-1 cursor-pointer rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-elevated sm:flex-none"
            >
              Reject All
            </button>
            <button
              type="button"
              onClick={() =>
                savePreferences({
                  essential: true,
                  analytics: true,
                  marketing: true,
                })
              }
              className="cookie-consent-action min-h-10 flex-1 cursor-pointer rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-elevated sm:flex-none"
            >
              Accept All
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() =>
                savePreferences({
                  essential: true,
                  analytics: true,
                  marketing: true,
                })
              }
              className="cookie-consent-action min-h-10 flex-1 cursor-pointer rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-button-fg transition-opacity hover:opacity-90 sm:flex-none"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() =>
                savePreferences({
                  essential: true,
                  analytics: false,
                  marketing: false,
                })
              }
              className="cookie-consent-action min-h-10 flex-1 cursor-pointer rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-elevated sm:flex-none"
            >
              Reject All
            </button>
            <button
              type="button"
              onClick={() => setIsCustomizing(true)}
              className="cookie-consent-action min-h-10 flex-1 cursor-pointer rounded-xl border border-line px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-fg sm:flex-none"
            >
              Customize
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  disabled = false,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface/70 p-3">
      <span>
        <span className="block text-sm font-medium text-fg">{title}</span>
        <span className="mt-0.5 block text-xs text-muted">{description}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        className="size-4 shrink-0 accent-cyan"
      />
    </label>
  );
}
