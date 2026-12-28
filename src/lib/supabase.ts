import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Anonymous Supabase client, or null when the project is not configured. */
export function getSupabase(revalidateSeconds?: number) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const fetchWithRevalidation = revalidateSeconds
    ? (input: RequestInfo | URL, init?: RequestInit) =>
        fetch(input, { ...init, next: { revalidate: revalidateSeconds } })
    : undefined;
  return createClient(url, key, {
    auth: { persistSession: false },
    global: fetchWithRevalidation ? { fetch: fetchWithRevalidation } : undefined,
  });
}
