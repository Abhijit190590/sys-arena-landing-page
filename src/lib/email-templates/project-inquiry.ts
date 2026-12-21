import type { ProjectInquiry } from "@/lib/project-inquiry";

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}

export function projectInquiryEmailTemplate(inquiry: ProjectInquiry) {
  const descriptionHtml = escapeHtml(inquiry.projectDescription).replace(/\r?\n/g, "<br />");
  const referenceHtml = inquiry.referenceLink
    ? `<a href="${escapeHtml(inquiry.referenceLink)}">${escapeHtml(inquiry.referenceLink)}</a>`
    : "Not provided";

  return {
    subject: `New project inquiry from ${inquiry.fullName.replace(/[\r\n]+/g, " ")}`,
    text: [
      "A new client project inquiry was submitted through the SYS-Arena website.",
      "",
      `Name: ${inquiry.fullName}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.contactNumber || "Not provided"}`,
      `Project type: ${inquiry.projectType}`,
      `Estimated budget: ${inquiry.estimatedBudget}`,
      `Project description:`,
      inquiry.projectDescription,
      `Reference URL: ${inquiry.referenceLink || "Not provided"}`,
    ].join("\n"),
    html: `
      <div style="background:#071522;color:#f0f5f1;font-family:Arial,sans-serif;padding:32px">
        <div style="margin:0 auto;max-width:640px;border:1px solid #244453;border-radius:16px;background:#0e2634;padding:28px">
          <p style="color:#c99570;font-size:12px;font-weight:bold;letter-spacing:2px">SYS-ARENA · PROJECT INQUIRY</p>
          <h1 style="font-size:24px;margin:12px 0 24px">New client project request</h1>
          <table style="border-collapse:collapse;width:100%;font-size:14px">
            <tbody>
              <tr><th align="left" style="padding:10px 0;color:#adbec1">Name</th><td style="padding:10px 0">${escapeHtml(inquiry.fullName)}</td></tr>
              <tr><th align="left" style="padding:10px 0;color:#adbec1">Email</th><td style="padding:10px 0"><a style="color:#55b9ac" href="mailto:${escapeHtml(inquiry.email)}">${escapeHtml(inquiry.email)}</a></td></tr>
              <tr><th align="left" style="padding:10px 0;color:#adbec1">Phone</th><td style="padding:10px 0">${escapeHtml(inquiry.contactNumber || "Not provided")}</td></tr>
              <tr><th align="left" style="padding:10px 0;color:#adbec1">Project type</th><td style="padding:10px 0">${escapeHtml(inquiry.projectType)}</td></tr>
              <tr><th align="left" style="padding:10px 0;color:#adbec1">Estimated budget</th><td style="padding:10px 0">${escapeHtml(inquiry.estimatedBudget)}</td></tr>
              <tr><th align="left" style="padding:10px 0;color:#adbec1">Reference URL</th><td style="padding:10px 0">${referenceHtml}</td></tr>
            </tbody>
          </table>
          <h2 style="font-size:16px;margin:24px 0 8px">Project description</h2>
          <p style="background:#071522;border-radius:10px;line-height:1.6;padding:16px">${descriptionHtml}</p>
        </div>
      </div>
    `,
  };
}
