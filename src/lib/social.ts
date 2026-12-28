import type { Content } from "@/lib/content/schema";

export type SocialKey = "instagram" | "facebook" | "x" | "youtube" | "linkedin";

export const OFFICIAL_INSTAGRAM_URL =
  "https://www.instagram.com/sys_arena_community/";

const NETWORKS: {
  key: SocialKey;
  name: string;
  field: keyof Content["site"];
}[] = [
  { key: "instagram", name: "Instagram", field: "instagramUrl" },
  { key: "facebook", name: "Facebook", field: "facebookUrl" },
  { key: "x", name: "X (Twitter)", field: "xUrl" },
  { key: "youtube", name: "YouTube", field: "youtubeUrl" },
  { key: "linkedin", name: "LinkedIn", field: "linkedinUrl" },
];

/** Official profiles that are set, in a fixed order. Unset ones are left out entirely. */
export function socialLinks(
  site: Content["site"],
): { key: SocialKey; name: string; href: string }[] {
  return NETWORKS.flatMap(({ key, name, field }) => {
    const href =
      key === "instagram" ? OFFICIAL_INSTAGRAM_URL : String(site[field] ?? "");
    return href ? [{ key, name, href }] : [];
  });
}
