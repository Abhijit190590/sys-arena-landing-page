const WHATSAPP_PHONE = "917751061743";

export type WhatsAppEnquiry = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function buildWhatsAppMessage(enquiry: WhatsAppEnquiry): string {
  return [
    "Hello SYS-Arena, I have an enquiry.",
    "",
    `Full Name: ${enquiry.name.trim()}`,
    `Email Address: ${enquiry.email.trim()}`,
    `Subject: ${enquiry.subject.trim()}`,
    "Message:",
    enquiry.message.trim(),
  ].join("\n");
}

export function buildWhatsAppUrl(enquiry: WhatsAppEnquiry): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildWhatsAppMessage(enquiry))}`;
}
