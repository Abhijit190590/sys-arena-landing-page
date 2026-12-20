import "server-only";
import { cache } from "react";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { mergeContent } from "@/lib/content/merge";
import type { Content } from "@/lib/content/schema";
import { getSupabase } from "@/lib/supabase";

/** Landing page content from the database, falling back to the built-in content. */
export const getContent = cache(async (): Promise<Content> => {
  const supabase = getSupabase(300);
  if (!supabase) {
    console.warn("[content] Supabase is not configured; using built-in content.");
    return DEFAULT_CONTENT;
  }

  try {
    const { data, error } = await supabase.from("cms_content").select("key, data");
    if (error || !data) {
      console.error("[content] using built-in content:", error?.message ?? "no data");
      return DEFAULT_CONTENT;
  }
  // Blocks with no row yet (such as newly added sections) quietly use the built-in content.
    const { content, invalid } = mergeContent(data);
    if (invalid.length > 0) console.warn("[content] invalid rows, built-in content used for:", invalid.join(", "));
    return content;
  } catch (error) {
    console.error("[content] Supabase request threw; using built-in content:", error);
    return DEFAULT_CONTENT;
  }
});
