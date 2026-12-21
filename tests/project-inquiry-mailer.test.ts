import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  Resend: vi.fn(),
  send: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({ Resend: mocks.Resend }));

import { projectInquiryEmailTemplate } from "@/lib/email-templates/project-inquiry";
import { sendProjectInquiryEmail } from "@/lib/project-inquiry-mailer";

const inquiry = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  contactNumber: "+91 98765 43210",
  projectType: "Website Development" as const,
  estimatedBudget: "₹5,000–₹15,000" as const,
  projectDescription: "We need a responsive website for our new community project.",
  referenceLink: "https://example.com/inspiration",
};

function configureResend() {
  vi.stubEnv("RESEND_API_KEY", "re_test_key");
  vi.stubEnv("EMAIL_FROM", "SYS-Arena <verified@example.com>");
  vi.stubEnv("ADMIN_EMAIL", "contact@sys-arena.co.in");
  mocks.Resend.mockImplementation(function ResendMock() {
    return { emails: { send: mocks.send } };
  });
  mocks.send.mockResolvedValue({ data: { id: "email-id" }, error: null });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("sendProjectInquiryEmail", () => {
  it("uses the existing Resend key and sender and sends all inquiry details to the admin recipient", async () => {
    configureResend();

    await sendProjectInquiryEmail(inquiry);

    expect(mocks.Resend).toHaveBeenCalledWith("re_test_key");
    expect(mocks.send).toHaveBeenCalledWith(expect.objectContaining({
      from: "SYS-Arena <verified@example.com>",
      to: "contact@sys-arena.co.in",
      replyTo: inquiry.email,
      subject: "New project inquiry from Asha Rao",
      text: expect.stringContaining(inquiry.projectDescription),
      html: expect.stringContaining(inquiry.referenceLink),
    }));
    const text = mocks.send.mock.calls[0]?.[0].text as string;
    expect(text).toContain(inquiry.contactNumber);
    expect(text).toContain(inquiry.projectType);
    expect(text).toContain(inquiry.estimatedBudget);
    expect(text).toContain(inquiry.email);
  });

  it("surfaces Resend API errors instead of reporting success", async () => {
    configureResend();
    mocks.send.mockResolvedValueOnce({
      data: null,
      error: { name: "validation_error", message: "Invalid sender", statusCode: 422 },
    });

    await expect(sendProjectInquiryEmail(inquiry)).rejects.toThrow("Invalid sender");
  });

  it("fails closed when the existing sender or admin recipient is missing", async () => {
    configureResend();
    vi.stubEnv("EMAIL_FROM", "");

    await expect(sendProjectInquiryEmail(inquiry)).rejects.toThrow("EMAIL_FROM or ADMIN_EMAIL");
    expect(mocks.Resend).not.toHaveBeenCalled();
  });

  it("escapes untrusted project content in the HTML template", () => {
    const template = projectInquiryEmailTemplate({
      ...inquiry,
      projectDescription: "<script>alert(1)</script>",
    });

    expect(template.html).toContain("&lt;script&gt;");
    expect(template.html).not.toContain("<script>");
  });
});
