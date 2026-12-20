import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-real-ip": `project-test-${Math.random()}` })),
}));
vi.mock("@/lib/project-inquiry-mailer", () => ({
  sendProjectInquiryEmail: vi.fn(),
}));

import { submitProjectInquiry } from "@/app/(public)/project-actions";
import { sendProjectInquiryEmail } from "@/lib/project-inquiry-mailer";

const validValues = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  contactNumber: "+91 98765 43210",
  projectType: "Website Development",
  estimatedBudget: "₹5,000–₹15,000",
  projectDescription: "We need a responsive website for our new community project.",
  referenceLink: "https://example.com",
};

function makeForm(values: Record<string, string>) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

afterEach(() => {
  vi.clearAllMocks();
});

describe("submitProjectInquiry", () => {
  it("sends a valid inquiry and reports success only after delivery", async () => {
    const result = await submitProjectInquiry({ status: "idle" }, makeForm(validValues));

    expect(sendProjectInquiryEmail).toHaveBeenCalledOnce();
    expect(sendProjectInquiryEmail).toHaveBeenCalledWith(expect.objectContaining({
      fullName: validValues.fullName,
      email: validValues.email,
      projectDescription: validValues.projectDescription,
    }));
    expect(result.status).toBe("success");
  });

  it("accepts and emails Media & Creative Services inquiries", async () => {
    const result = await submitProjectInquiry(
      { status: "idle" },
      makeForm({ ...validValues, projectType: "Media & Creative Services" }),
    );

    expect(sendProjectInquiryEmail).toHaveBeenCalledWith(expect.objectContaining({
      projectType: "Media & Creative Services",
    }));
    expect(result.status).toBe("success");
  });

  it("rejects invalid and honeypot submissions without sending email", async () => {
    const invalid = await submitProjectInquiry(
      { status: "idle" },
      makeForm({ ...validValues, email: "invalid" }),
    );
    const spam = await submitProjectInquiry(
      { status: "idle" },
      makeForm({ ...validValues, website: "filled by bot" }),
    );

    expect(invalid.status).toBe("error");
    expect(invalid.fieldErrors?.email).toBeDefined();
    expect(spam.status).toBe("error");
    expect(sendProjectInquiryEmail).not.toHaveBeenCalled();
  });

  it("shows a recoverable error if SMTP delivery fails", async () => {
    vi.mocked(sendProjectInquiryEmail).mockRejectedValueOnce(new Error("SMTP unavailable"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    const result = await submitProjectInquiry({ status: "idle" }, makeForm(validValues));

    expect(result.status).toBe("error");
    expect(result.message).toContain("couldn't send");
    expect(result.values?.email).toBe(validValues.email);
  });
});
