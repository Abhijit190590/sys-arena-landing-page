import { describe, expect, it } from "vitest";
import { parseEnquiry } from "@/lib/enquiry";

function form(values: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
}

const valid = { name: "Asha", email: "Asha@Example.com ", phone: "077510 61743", message: "We want a tech fest in March." };

describe("parseEnquiry", () => {
  it("accepts a valid enquiry and normalises email and phone", () => {
    const r = parseEnquiry(form(valid));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.email).toBe("asha@example.com");
      expect(r.data.phone).toBe("07751061743");
    }
  });

  it.each(["+91 77510 61743", "7751061743"])("accepts phone %s", (phone) => {
    expect(parseEnquiry(form({ ...valid, phone })).ok).toBe(true);
  });

  it.each(["12345", "5751061743", "+1 415 555 0100"])("rejects phone %s", (phone) => {
    const r = parseEnquiry(form({ ...valid, phone }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors.phone).toBeDefined();
  });

  it("reports every missing field", () => {
    const r = parseEnquiry(form({}));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.fieldErrors).sort()).toEqual(["email", "message", "name", "phone"]);
  });
});
