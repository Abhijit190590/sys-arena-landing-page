"use client";

import { LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppUrl, type WhatsAppEnquiry } from "@/lib/whatsapp";

type FieldErrors = Partial<Record<keyof WhatsAppEnquiry, string>>;

function validate(values: WhatsAppEnquiry): FieldErrors {
  const errors: FieldErrors = {};
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Enter your name (2–100 characters).";
  }
  if (values.email.length > 254 || !email.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (values.subject.length < 2 || values.subject.length > 160) {
    errors.subject = "Enter a subject (2–160 characters).";
  }
  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = "Enter a message (10–2,000 characters).";
  }
  return errors;
}

export function ContactForm() {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isPreparing, setIsPreparing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values: WhatsAppEnquiry = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };
    const errors = validate(values);

    setFieldErrors(errors);
    setStatusMessage(null);

    if (Object.keys(errors).length > 0) return;

    const url = buildWhatsAppUrl(values);
    setIsPreparing(true);
    setStatusMessage("Preparing your WhatsApp message…");

    const windowRef = window.open(url, "_blank", "noopener,noreferrer");
    if (windowRef) windowRef.opener = null;

    window.setTimeout(() => {
      setIsPreparing(false);
      setStatusMessage(
        "WhatsApp should open with your message ready. Review it there and press Send.",
      );
    }, 350);
  }

  function clearFieldError(field: keyof WhatsAppEnquiry) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setStatusMessage(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isPreparing}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>Full Name <span className="text-rose-400">*</span></span>
          <Input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            onChange={() => clearFieldError("name")}
            className="h-12 rounded-xl border-line bg-background/70"
          />
          {fieldErrors.name ? <span id="contact-name-error" className="block text-xs text-rose-400">{fieldErrors.name}</span> : null}
        </label>

        <label className="space-y-2 text-sm font-medium">
          <span>Email Address <span className="text-rose-400">*</span></span>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            onChange={() => clearFieldError("email")}
            className="h-12 rounded-xl border-line bg-background/70"
          />
          {fieldErrors.email ? <span id="contact-email-error" className="block text-xs text-rose-400">{fieldErrors.email}</span> : null}
        </label>

        <label className="space-y-2 text-sm font-medium sm:col-span-2">
          <span>Subject <span className="text-rose-400">*</span></span>
          <Input
            name="subject"
            required
            minLength={2}
            maxLength={160}
            placeholder="How can we help?"
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
            onChange={() => clearFieldError("subject")}
            className="h-12 rounded-xl border-line bg-background/70"
          />
          {fieldErrors.subject ? <span id="contact-subject-error" className="block text-xs text-rose-400">{fieldErrors.subject}</span> : null}
        </label>

        <label className="space-y-2 text-sm font-medium sm:col-span-2">
          <span>Message <span className="text-rose-400">*</span></span>
          <Textarea
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            placeholder="Tell us a little more about your enquiry..."
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
            onChange={() => clearFieldError("message")}
            className="min-h-36 resize-y rounded-xl border-line bg-background/70"
          />
          {fieldErrors.message ? <span id="contact-message-error" className="block text-xs text-rose-400">{fieldErrors.message}</span> : null}
        </label>
      </div>

      <div aria-live="polite" className="space-y-3">
        {statusMessage ? (
          <p role="status" className="text-sm leading-6 text-muted">
            {statusMessage}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={isPreparing}
        className="h-12 w-full rounded-xl bg-gradient-to-r from-lavender to-violet text-base font-semibold text-white shadow-[0_8px_24px_rgb(110_82_235/0.28)] hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-56"
      >
        {isPreparing ? (
          <>
            <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
            Preparing WhatsApp…
          </>
        ) : (
          <>
            Continue to WhatsApp
            <Send size={16} aria-hidden="true" />
          </>
        )}
      </Button>

      <p className="text-xs leading-5 text-muted">
        Your message will open in WhatsApp. Review it and press Send there.
      </p>
    </form>
  );
}
