import { describe, expect, it } from "vitest";
import { parseEnquiry } from "@/lib/enquiry";

function form(values: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
}

const valid = { name: "Asha", email: "Asha@Example.com ", subject: "Tech fest inquiry", message: "We want a tech fest in March." };

describe("parseEnquiry", () => {
  it("accepts a valid enquiry and normalises its text fields", () => {
    const r = parseEnquiry(form(valid));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.email).toBe("asha@example.com");
      expect(r.data.subject).toBe("Tech fest inquiry");
    }
  });

  it.each(["A", "x".repeat(161)])("rejects an invalid subject", (subject) => {
    const r = parseEnquiry(form({ ...valid, subject }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors.subject).toBeDefined();
  });

  it.each(["short", "x".repeat(2001)])("rejects a message outside its length limits", (message) => {
    const r = parseEnquiry(form({ ...valid, message }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors.message).toBeDefined();
  });

  it("reports every missing field", () => {
    const r = parseEnquiry(form({}));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.fieldErrors).sort()).toEqual(["email", "message", "name", "subject"]);
  });
});
