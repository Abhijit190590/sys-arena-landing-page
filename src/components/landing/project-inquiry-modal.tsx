"use client";

import { X } from "lucide-react";
import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SectionLabel } from "@/components/landing/section-heading";
import { cn } from "@/lib/utils";

// The form and its validation library load the first time the modal opens, not with the page.
const ProjectInquiryForm = dynamic(
  () =>
    import("@/components/landing/project-inquiry-form").then(
      (module) => module.ProjectInquiryForm,
    ),
  {
    ssr: false,
    loading: () => (
      <p role="status" className="min-h-80 text-sm text-muted">
        Loading the form…
      </p>
    ),
  },
);

const FOCUSABLE =
  "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

type ProjectInquiryModalValue = { openProjectInquiry: () => void };

const ProjectInquiryModalContext = createContext<ProjectInquiryModalValue>({
  openProjectInquiry: () => {},
});

/** Lets any "Start Your Project" trigger open the inquiry form without leaving the page. */
export function useProjectInquiryModal() {
  return useContext(ProjectInquiryModalContext);
}

/**
 * Full-screen inquiry overlay. The overlay markup stays mounted (only hidden with `inert`) so it
 * can fade in and out; the form itself is re-keyed per modal session, which resets it entirely;
 * while the modal stays open, half-filled fields are never wiped.
 */
export function ProjectInquiryModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  // Bumped on every open and close. The value keys the form subtree, so each session
  // starts from a freshly mounted ProjectInquiryForm: empty inputs, no validation errors
  // and no leftover success/error status from an earlier submission.
  const [formSession, setFormSession] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  /** Central reset for the inquiry form; called by every supported closing/opening path. */
  const resetProjectInquiryForm = useCallback(() => {
    setFormSession((session) => session + 1);
  }, []);

  const openProjectInquiry = useCallback(() => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    resetProjectInquiryForm();
    setOpen(true);
  }, [resetProjectInquiryForm]);

  const closeProjectInquiry = useCallback(() => {
    setOpen(false);
    resetProjectInquiryForm();
  }, [resetProjectInquiryForm]);

  // Freeze the page behind the overlay; compensate the scrollbar so nothing shifts.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  // Escape closes; Tab stays trapped inside the panel until then.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeProjectInquiry();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeProjectInquiry]);

  // Hand focus back to the button that opened the modal.
  useEffect(() => {
    if (open) return;
    restoreFocusRef.current?.focus?.();
    restoreFocusRef.current = null;
  }, [open]);

  return (
    <ProjectInquiryModalContext.Provider value={{ openProjectInquiry }}>
      {children}
      <div
        className={cn(
          "fixed inset-0 z-[70] flex items-center justify-center p-2 md:p-4",
          "transition-opacity duration-300 motion-reduce:transition-none",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="absolute inset-0 bg-espresso/80 backdrop-blur-sm" aria-hidden="true" />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-inquiry-title"
          tabIndex={-1}
          className={cn(
            "relative max-h-[calc(100dvh-1rem)] w-full max-w-3xl overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-line bg-page shadow-[0_32px_90px_rgb(0_0_0/0.45)] md:max-h-[calc(100dvh-2rem)] md:rounded-3xl",
            "transition-[opacity,transform] duration-300 motion-reduce:transition-none",
            open ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.98] opacity-0",
          )}
        >
          <div className="flex shrink-0 justify-end p-1 sm:p-3">
            <button
              type="button"
              onClick={closeProjectInquiry}
              aria-label="Close project inquiry form"
              className="grid size-8 place-items-center rounded-xl border border-line bg-surface/80 text-muted transition-colors hover:bg-elevated hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender md:size-9"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="px-4 pb-3 sm:px-6 sm:pb-5 md:px-8 md:pb-6">
            <SectionLabel>PROJECT INQUIRY</SectionLabel>
            <h2
              id="project-inquiry-title"
              className="mt-1.5 font-heading text-lg font-semibold text-fg sm:mt-2 sm:text-2xl"
            >
              Let’s bring your idea to life.
            </h2>
            <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-muted sm:mt-2 sm:text-sm sm:leading-5">
              Tell us what you’re planning. We’ll review your requirements and get back to you soon.
            </p>
            {/* Keyed by the modal session so a closed (or reopened) modal always shows a fresh form. */}
            <div className="mt-3 sm:mt-5" key={formSession}>
              {formSession > 0 ? <ProjectInquiryForm /> : null}
            </div>
          </div>
        </div>
      </div>
    </ProjectInquiryModalContext.Provider>
  );
}
