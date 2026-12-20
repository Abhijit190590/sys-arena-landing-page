import "server-only";
import { projectInquiryEmailTemplate } from "@/lib/email-templates/project-inquiry";
import type { ProjectInquiry } from "@/lib/project-inquiry";
import { getResendClient } from "@/lib/resend-client";

export async function sendProjectInquiryEmail(inquiry: ProjectInquiry): Promise<void> {
  const from = process.env.EMAIL_FROM;
  const recipient = process.env.ADMIN_EMAIL;
  if (!from || !recipient) {
    throw new Error("EMAIL_FROM or ADMIN_EMAIL is not configured.");
  }

  const template = projectInquiryEmailTemplate(inquiry);
  const { error } = await getResendClient().emails.send({
    from,
    to: recipient,
    replyTo: inquiry.email,
    subject: template.subject,
    html: template.html,
    text: template.text,
  });

  if (error) {
    throw new Error(`Resend delivery failed: ${error.message}`);
  }
}
