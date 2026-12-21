import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const enquiry = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "College Tech Fest",
  message: "We would like to discuss a collaboration.",
};

describe("WhatsApp enquiry link", () => {
  it("includes every submitted field in the message", () => {
    expect(buildWhatsAppMessage(enquiry)).toContain("Full Name: Asha Rao");
    expect(buildWhatsAppMessage(enquiry)).toContain("Email Address: asha@example.com");
    expect(buildWhatsAppMessage(enquiry)).toContain("Subject: College Tech Fest");
    expect(buildWhatsAppMessage(enquiry)).toContain("We would like to discuss a collaboration.");
  });

  it("encodes the message for the official click-to-chat URL", () => {
    const url = new URL(buildWhatsAppUrl(enquiry));
    expect(url.origin + url.pathname).toBe("https://wa.me/917751061743");
    expect(url.searchParams.get("text")).toBe(buildWhatsAppMessage(enquiry));
    expect(url.search).toContain("%0A");
  });
});
