import { z } from "zod";
import {
  PROJECT_BUDGETS,
  PROJECT_TYPES,
  type ProjectInquiry,
  type ProjectInquiryState,
  type ProjectInquiryValues,
} from "@/lib/project-inquiry-values";

export {
  PROJECT_BUDGETS,
  PROJECT_TYPES,
  readProjectInquiry,
  type ProjectInquiry,
  type ProjectInquiryState,
  type ProjectInquiryValues,
} from "@/lib/project-inquiry-values";

export const projectInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100, "Name must be 100 characters or fewer"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(254),
  contactNumber: z.string().trim().max(32, "Contact number must be 32 characters or fewer")
    .refine((value) => !value || /^[+\d\s().-]{7,32}$/.test(value), "Please enter a valid contact number"),
  projectType: z.enum(PROJECT_TYPES, { error: "Please choose a project type" }),
  estimatedBudget: z.enum(PROJECT_BUDGETS, { error: "Please choose an estimated budget" }),
  projectDescription: z.string().trim().min(10, "Please describe your project in at least 10 characters")
    .max(4000, "Project description must be 4000 characters or fewer"),
  referenceLink: z.string().trim().max(2048, "Reference link must be 2048 characters or fewer")
    .refine((value) => {
      if (!value) return true;
      try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
      } catch {
        return false;
      }
    }, "Please enter a valid website URL"),
});

export function parseProjectInquiry(values: ProjectInquiryValues) {
  const result = projectInquirySchema.safeParse(values);
  if (result.success) return { ok: true as const, data: result.data };
  const fieldErrors: ProjectInquiryState["fieldErrors"] = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ProjectInquiry;
    fieldErrors[key] ??= issue.message;
  }
  return { ok: false as const, fieldErrors };
}
