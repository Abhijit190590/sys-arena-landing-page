import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(254),
  phone: z.union([
    z.literal(""),
    z.string().transform((value) => value.replace(/[\s-]/g, "")).pipe(
      z.string().regex(/^(?:\+91|0)?[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
    ),
  ]),
  subject: z.string().trim().min(2, "Please enter a subject").max(160),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof Enquiry, string>>;
  values?: Partial<Record<keyof Enquiry, string>>;
};

export function readEnquiry(form: FormData): Record<keyof Enquiry, string> {
  const get = (key: keyof Enquiry) => String(form.get(key) ?? "");
  return {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    subject: get("subject"),
    message: get("message"),
  };
}

export function parseEnquiry(form: FormData) {
  const result = enquirySchema.safeParse(readEnquiry(form));
  if (result.success) return { ok: true as const, data: result.data };
  const fieldErrors: EnquiryState["fieldErrors"] = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof Enquiry;
    fieldErrors[key] ??= issue.message;
  }
  return { ok: false as const, fieldErrors };
}
