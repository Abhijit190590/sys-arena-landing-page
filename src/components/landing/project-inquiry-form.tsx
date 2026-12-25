"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useActionState } from "react";
import { submitProjectInquiry } from "@/app/(public)/project-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  PROJECT_BUDGETS,
  PROJECT_TYPES,
  readProjectInquiry,
  type ProjectInquiry,
  type ProjectInquiryState,
} from "@/lib/project-inquiry-values";

const INITIAL_STATE: ProjectInquiryState = { status: "idle" };

async function submitProjectInquirySafely(
  previousState: ProjectInquiryState,
  form: FormData,
): Promise<ProjectInquiryState> {
  try {
    return await submitProjectInquiry(previousState, form);
  } catch {
    return {
      status: "error",
      message: "We couldn't reach the server. Your project details are still here—please try again.",
      values: readProjectInquiry(form),
    };
  }
}

export function ProjectInquiryForm() {
  const [state, action, pending] = useActionState<ProjectInquiryState, FormData>(
    submitProjectInquirySafely,
    INITIAL_STATE,
  );
  const values = state.values ?? {};
  const fieldErrors = state.fieldErrors ?? {};

  function fieldError(field: keyof ProjectInquiry) {
    return fieldErrors[field];
  }

  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex min-h-0 flex-col items-center justify-center rounded-3xl border border-cyan/25 glass-surface p-5 text-center shadow-[0_24px_70px_rgb(0_0_0/0.18)] md:p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-cyan/10 text-cyan">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mt-3 font-heading text-lg font-semibold md:text-xl">Your project request has been submitted successfully!</h3>
        <p className="mt-1 max-w-md text-xs text-muted md:text-sm">Our team will review your requirements and get back to you soon.</p>
      </div>
    );
  }

  return (
    <form action={action} aria-busy={pending} className="relative min-w-0 overflow-hidden rounded-2xl border border-line glass-surface p-3 shadow-[0_24px_70px_rgb(0_0_0/0.2)] sm:p-5 md:p-6">
      <div className="pointer-events-none absolute right-0 -top-24 size-64 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
      <div className="relative">
        <div className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 sm:gap-y-5 md:gap-y-4">
          <div className="grid min-w-0 content-start gap-1 sm:gap-1.5">
            <label htmlFor="project-full-name" className="text-xs font-medium leading-4 sm:min-h-8 md:min-h-4">Full Name <span className="text-gold">*</span></label>
            <Input id="project-full-name" name="fullName" autoComplete="name" placeholder="Your name" defaultValue={values.fullName} required minLength={2} maxLength={100} aria-invalid={fieldError("fullName") ? true : undefined} aria-describedby={fieldError("fullName") ? "project-full-name-error" : undefined} className="h-10 px-3 py-2 text-sm placeholder:text-muted/75 focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:h-11" />
            {fieldError("fullName") ? <p id="project-full-name-error" className="text-[10px] text-lavender md:text-xs">{fieldError("fullName")}</p> : null}
          </div>
          <div className="grid min-w-0 content-start gap-1 sm:gap-1.5">
            <label htmlFor="project-email" className="text-xs font-medium leading-4 sm:min-h-8 md:min-h-4">Email Address <span className="text-gold">*</span></label>
            <Input id="project-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={values.email} required maxLength={254} aria-invalid={fieldError("email") ? true : undefined} aria-describedby={fieldError("email") ? "project-email-error" : undefined} className="h-10 px-3 py-2 text-sm placeholder:text-muted/75 focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:h-11" />
            {fieldError("email") ? <p id="project-email-error" className="text-[10px] text-lavender md:text-xs">{fieldError("email")}</p> : null}
          </div>
          <div className="grid min-w-0 content-start gap-1 sm:gap-1.5">
            <label htmlFor="project-phone" className="text-xs font-medium leading-4 sm:min-h-8 md:min-h-4">Contact Number <span className="text-muted">(optional)</span></label>
            <Input id="project-phone" name="contactNumber" type="tel" autoComplete="tel" placeholder="+91 98765 43210" defaultValue={values.contactNumber} maxLength={32} aria-invalid={fieldError("contactNumber") ? true : undefined} aria-describedby={fieldError("contactNumber") ? "project-phone-error" : undefined} className="h-10 px-3 py-2 text-sm placeholder:text-muted/75 focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:h-11" />
            {fieldError("contactNumber") ? <p id="project-phone-error" className="text-[10px] text-lavender md:text-xs">{fieldError("contactNumber")}</p> : null}
          </div>
          <div className="grid min-w-0 content-start gap-1 sm:gap-1.5">
            <label htmlFor="project-type" className="text-xs font-medium leading-4 sm:min-h-8 md:min-h-4">Project Type <span className="text-gold">*</span></label>
            <select id="project-type" name="projectType" defaultValue={values.projectType || PROJECT_TYPES[0]} required aria-invalid={fieldError("projectType") ? true : undefined} aria-describedby={fieldError("projectType") ? "project-type-error" : undefined} className="h-10 w-full min-w-0 rounded-xl border border-line bg-page px-3 py-2 text-sm text-fg focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:h-11">
              {PROJECT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
            {fieldError("projectType") ? <p id="project-type-error" className="text-[10px] text-lavender md:text-xs">{fieldError("projectType")}</p> : null}
          </div>
          <div className="grid min-w-0 content-start gap-1 sm:gap-1.5">
            <label htmlFor="project-budget" className="text-xs font-medium leading-4 sm:min-h-8 md:min-h-4">Estimated Budget <span className="text-gold">*</span></label>
            <select id="project-budget" name="estimatedBudget" defaultValue={values.estimatedBudget || PROJECT_BUDGETS[4]} required aria-invalid={fieldError("estimatedBudget") ? true : undefined} aria-describedby={fieldError("estimatedBudget") ? "project-budget-error" : undefined} className="h-10 w-full min-w-0 rounded-xl border border-line bg-page px-3 py-2 text-sm text-fg focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:h-11">
              {PROJECT_BUDGETS.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
            </select>
            {fieldError("estimatedBudget") ? <p id="project-budget-error" className="text-[10px] text-lavender md:text-xs">{fieldError("estimatedBudget")}</p> : null}
          </div>
          <div className="grid min-w-0 content-start gap-1 sm:gap-1.5">
            <label htmlFor="project-reference" className="text-xs font-medium leading-4 sm:min-h-8 md:min-h-4">Reference Website or Inspiration Link <span className="text-muted">(optional)</span></label>
            <Input id="project-reference" name="referenceLink" type="url" placeholder="https://" defaultValue={values.referenceLink} maxLength={2048} aria-invalid={fieldError("referenceLink") ? true : undefined} aria-describedby={fieldError("referenceLink") ? "project-reference-error" : undefined} className="h-10 px-3 py-2 text-sm placeholder:text-muted/75 focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:h-11" />
            {fieldError("referenceLink") ? <p id="project-reference-error" className="text-[10px] text-lavender md:text-xs">{fieldError("referenceLink")}</p> : null}
          </div>
          <div className="col-span-full grid min-w-0 gap-1 sm:gap-1.5">
            <label htmlFor="project-description" className="text-xs font-medium leading-4">Project Description <span className="text-gold">*</span></label>
            <Textarea id="project-description" name="projectDescription" rows={4} placeholder="What are you looking to build? Include your goals, key features, and timeline." defaultValue={values.projectDescription} required minLength={10} maxLength={4000} aria-invalid={fieldError("projectDescription") ? true : undefined} aria-describedby={fieldError("projectDescription") ? "project-description-error" : undefined} className="min-h-20 resize-y px-3 py-2 text-sm placeholder:text-muted/75 focus-visible:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/20 sm:min-h-32 md:min-h-28" />
            {fieldError("projectDescription") ? <p id="project-description-error" className="text-[10px] text-lavender md:text-xs">{fieldError("projectDescription")}</p> : null}
          </div>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="project-website">Leave this field empty</label>
          <input id="project-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {state.status === "error" ? (
          <p role="alert" aria-live="assertive" className="mt-4 rounded-xl border border-lavender/30 bg-lavender/10 p-3 text-xs text-fg">
            {state.message}
          </p>
        ) : null}

        <div className="mt-4 flex flex-col gap-3 border-t border-line/70 pt-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-4 md:mt-4 md:pt-3">
          <p className="text-xs leading-5 text-muted">Fields marked <span className="text-gold">*</span> are required.</p>
          <Button type="submit" disabled={pending} className="min-h-10 w-full rounded-xl px-5 text-sm shadow-[0_8px_24px_rgb(110_82_235/0.28)] transition-[filter,box-shadow,transform] hover:-translate-y-0.5 hover:brightness-110 sm:min-h-11 sm:w-auto sm:min-w-56">
            {pending ? (
              <><LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> Sending request…</>
            ) : (
              <>Submit Project Request <Send className="size-4" aria-hidden="true" /></>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
