"use server";

import { headers } from "next/headers";
import { isEnquiryRateLimited } from "@/lib/enquiry-rate-limit";
import {
  parseProjectInquiry,
  readProjectInquiry,
  type ProjectInquiryState,
} from "@/lib/project-inquiry";
import { sendProjectInquiryEmail } from "@/lib/project-inquiry-mailer";

export async function submitProjectInquiry(
  _previousState: ProjectInquiryState,
  form: FormData,
): Promise<ProjectInquiryState> {
  const values = readProjectInquiry(form);
  if (form.get("website")) {
    return { status: "error", message: "We couldn't submit your request. Please try again.", values };
  }

  const requestHeaders = await headers();
  const address = requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (isEnquiryRateLimited(address)) {
    return {
      status: "error",
      message: "Too many requests were submitted from this connection. Please wait a few minutes and try again.",
      values,
    };
  }

  const parsed = parseProjectInquiry(values);
  if (!parsed.ok) {
    return {
      status: "error",
      message: "Please check the project details and try again.",
      fieldErrors: parsed.fieldErrors,
      values,
    };
  }

  try {
    await sendProjectInquiryEmail(parsed.data);
  } catch (error) {
    console.error(
      "Project inquiry email failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return {
      status: "error",
      message: "We couldn't send your project request right now. Please try again later.",
      values,
    };
  }

  return { status: "success" };
}
