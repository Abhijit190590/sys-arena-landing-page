import { describe, expect, it } from "vitest";
import { parseProjectInquiry, PROJECT_BUDGETS, PROJECT_TYPES } from "@/lib/project-inquiry";

const validInquiry = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  contactNumber: "",
  projectType: "Website Development",
  estimatedBudget: "Not Decided Yet",
  projectDescription: "We need a responsive website for our new community project.",
  referenceLink: "",
};

describe("project inquiry validation", () => {
  it("accepts Media & Creative Services and excludes Web Application", () => {
    expect(PROJECT_TYPES).toEqual([
      "Website Development",
      "UI/UX Design",
      "Media & Creative Services",
      "Custom Solution",
      "Other",
    ]);

    const result = parseProjectInquiry({
      ...validInquiry,
      projectType: "Media & Creative Services",
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.projectType).toBe("Media & Creative Services");
    const removedOption = parseProjectInquiry({
      ...validInquiry,
      projectType: "Web Application",
    });
    expect(removedOption.ok).toBe(false);
  });

  it("accepts valid details including optional empty contact and reference fields", () => {
    const result = parseProjectInquiry(validInquiry);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.email).toBe("asha@example.com");
      expect(result.data.projectType).toBe(PROJECT_TYPES[0]);
      expect(result.data.estimatedBudget).toBe(PROJECT_BUDGETS[4]);
    }
  });

  it("rejects malformed email, unsupported options, and unsafe reference links", () => {
    const result = parseProjectInquiry({
      ...validInquiry,
      email: "not-an-email",
      projectType: "Made up project",
      estimatedBudget: "free",
      referenceLink: "javascript:alert(1)",
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.fieldErrors.email).toBeDefined();
      expect(result.fieldErrors.projectType).toBeDefined();
      expect(result.fieldErrors.estimatedBudget).toBeDefined();
      expect(result.fieldErrors.referenceLink).toBeDefined();
    }
  });
});
