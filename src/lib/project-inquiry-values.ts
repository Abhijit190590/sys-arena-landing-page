export const PROJECT_TYPES = [
  "Website Development",
  "UI/UX Design",
  "Custom Solution",
  "Media & Creative Services",
  "Other",
] as const;

export const PROJECT_BUDGETS = [
  "Under ₹5,000",
  "₹5,000–₹15,000",
  "₹15,000–₹30,000",
  "₹30,000+",
  "Not Decided Yet",
] as const;

export type ProjectInquiry = {
  fullName: string;
  email: string;
  contactNumber: string;
  projectType: (typeof PROJECT_TYPES)[number];
  estimatedBudget: (typeof PROJECT_BUDGETS)[number];
  projectDescription: string;
  referenceLink: string;
};

export type ProjectInquiryValues = Record<keyof ProjectInquiry, string>;
export type ProjectInquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof ProjectInquiry, string>>;
  values?: Partial<ProjectInquiryValues>;
};

export function readProjectInquiry(form: FormData): ProjectInquiryValues {
  const get = (key: keyof ProjectInquiry) => String(form.get(key) ?? "");
  return {
    fullName: get("fullName"),
    email: get("email"),
    contactNumber: get("contactNumber"),
    projectType: get("projectType"),
    estimatedBudget: get("estimatedBudget"),
    projectDescription: get("projectDescription"),
    referenceLink: get("referenceLink"),
  };
}
