import { describe, expect, it } from "vitest";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { schemas } from "@/lib/content/schema";
import { OFFICIAL_INSTAGRAM_URL, socialLinks } from "@/lib/social";

const site = DEFAULT_CONTENT.site;

describe("socialLinks", () => {
  it("always uses the official Instagram profile", () => {
    expect(socialLinks(site).map((l) => l.key)).toEqual(["instagram"]);
    expect(socialLinks({ ...site, instagramUrl: "" })[0].href).toBe(
      OFFICIAL_INSTAGRAM_URL,
    );
    expect(
      socialLinks({
        ...site,
        instagramUrl: "https://www.instagram.com/outdated_account/",
      })[0].href,
    ).toBe(OFFICIAL_INSTAGRAM_URL);
  });

  it("lists set profiles in a fixed order", () => {
    const links = socialLinks({
      ...site,
      linkedinUrl: "https://linkedin.com/company/x",
      instagramUrl: "https://instagram.com/x",
    });
    expect(links.map((l) => l.key)).toEqual(["instagram", "linkedin"]);
  });

  it("accepts a saved site row from before the social fields existed", () => {
    const { facebookUrl, xUrl, youtubeUrl, linkedinUrl, ...old } = site;
    void [facebookUrl, xUrl, youtubeUrl, linkedinUrl];
    const parsed = schemas.site.parse(old);
    expect(parsed.youtubeUrl).toBe("");
  });

  it("refuses a non-https profile link", () => {
    expect(
      schemas.site.safeParse({ ...site, xUrl: "javascript:alert(1)" }).success,
    ).toBe(false);
  });
});
