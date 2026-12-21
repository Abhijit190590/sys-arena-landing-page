import { createHash } from "node:crypto";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const MAX_TRACKED_ADDRESSES = 10_000;
const attempts = new Map<string, { count: number; expiresAt: number }>();

/** Best-effort per-process rate limit; retain only a short-lived hash, never a raw address. */
export function isEnquiryRateLimited(identifier: string, now = Date.now()): boolean {
  for (const [key, record] of attempts) {
    if (record.expiresAt <= now) attempts.delete(key);
  }

  const key = createHash("sha256").update(identifier).digest("hex");
  const current = attempts.get(key);
  if (!current || current.expiresAt <= now) {
    if (!current && attempts.size >= MAX_TRACKED_ADDRESSES) {
      const oldest = attempts.keys().next().value;
      if (oldest) attempts.delete(oldest);
    }
    attempts.set(key, { count: 1, expiresAt: now + WINDOW_MS });
    return false;
  }
  if (current.count >= MAX_SUBMISSIONS) return true;

  current.count += 1;
  return false;
}
