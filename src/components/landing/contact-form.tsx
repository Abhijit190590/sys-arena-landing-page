"use client";

import { useActionState } from "react";
import { submitEnquiry } from "@/app/(public)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Enquiry, EnquiryState } from "@/lib/enquiry";

const FIELDS: { name: keyof Enquiry; label: string; type: string; autoComplete: string }[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
];

export function ContactForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const err = state.fieldErrors ?? {};
  const values = state.values ?? {};

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-2xl border border-line bg-surface p-6 text-lg">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-4 rounded-2xl border border-line bg-surface p-6">
      {FIELDS.map((f) => (
        <div key={f.name} className="grid gap-1.5">
          <label htmlFor={f.name} className="text-sm font-medium">
            {f.label}
          </label>
          <Input
            id={f.name}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            defaultValue={values[f.name]}
            required
            aria-invalid={err[f.name] ? true : undefined}
            aria-describedby={err[f.name] ? `${f.name}-error` : undefined}
          />
          {err[f.name] ? (
            <p id={`${f.name}-error`} className="text-sm text-lavender">
              {err[f.name]}
            </p>
          ) : null}
        </div>
      ))}
      <div className="grid gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          defaultValue={values.message}
          required
          aria-invalid={err.message ? true : undefined}
          aria-describedby={err.message ? "message-error" : undefined}
        />
        {err.message ? (
          <p id="message-error" className="text-sm text-lavender">
            {err.message}
          </p>
        ) : null}
      </div>
      {/* Honeypot for bots, hidden from people and screen readers. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.status === "error" ? (
        <p role="alert" className="text-sm text-lavender">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending} className="min-h-12">
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
