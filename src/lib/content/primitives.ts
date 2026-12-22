import { z } from "zod";

/** Plain text. Wrap words in *asterisks* to show them in the brand gradient. */
export const text = (max = 400) => z.string().trim().max(max);

/** Links may only go to a page section, an internal page, a web page, a phone number or an email. */
export const href = z
  .string()
  .trim()
  .max(500)
  .refine((v) => /^(#[\w-]*|\/(?!\/)[\w/-]*(?:#[\w-]+)?|https:\/\/[^\s]+|tel:\+?[\d]+|mailto:[^\s@]+@[^\s@]+)$/.test(v), {
    message: "Use #section, /internal-page, https://…, tel:+91… or mailto:…",
  });

/** Empty string means "not set": the matching link stays hidden. */
export const optionalHref = z.union([z.literal(""), href]);

export const link = z.object({ label: text(60), href });

export const ICONS = [
  "trophy", "clock", "graduation-cap", "code", "wrench", "presentation", "monitor-play",
  "party-popper", "radio", "laptop", "smartphone", "camera", "wifi", "map-pin",
  "megaphone", "clapperboard", "mic", "gamepad", "eye", "target", "users", "sparkles", "handshake",
] as const;
export const icon = z.enum(ICONS);
export type IconName = z.infer<typeof icon>;
