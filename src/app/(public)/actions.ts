"use server";

import { parseEnquiry, readEnquiry, type EnquiryState } from "@/lib/enquiry";
import { getSupabase } from "@/lib/supabase";

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill the hidden "website" field.
  if (form.get("website")) return { status: "success", message: "Thanks! We'll get back to you soon." };

  const values = readEnquiry(form);
  const parsed = parseEnquiry(form);
  if (!parsed.ok) {
    return { status: "error", message: "Please fix the fields below.", fieldErrors: parsed.fieldErrors, values };
  }

  const fallback = "Something went wrong. Please message us on WhatsApp.";
  const supabase = getSupabase();
  if (!supabase) return { status: "error", message: fallback, values };

  // Insert only: anonymous users cannot read enquiries back, so no .select() here.
  const { phone, ...enquiry } = parsed.data;
  const { error } = await supabase.from("enquiries").insert({
    ...enquiry,
    ...(phone ? { phone } : {}),
  });
  if (error) {
    console.error("Enquiry insert failed:", error.message);
    return { status: "error", message: fallback, values };
  }
  return { status: "success", message: "Thanks! We'll get back to you soon." };
}
