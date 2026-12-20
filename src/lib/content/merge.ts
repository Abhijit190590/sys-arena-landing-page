import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { BLOCK_KEYS, SECTION_IDS, schemas, type BlockKey, type Content } from "@/lib/content/schema";

export type BlockRow = { key: string; data: unknown };
type Sections = Content["layout"]["sections"];

/**
 * A layout saved before a section existed doesn't list it. New sections go in at their default
 * place (straight after the section that comes before them by default) and are shown.
 */
export function placeNewSections(saved: Sections): Sections {
  const out = [...saved];
  SECTION_IDS.forEach((id, i) => {
    if (out.some((s) => s.id === id)) return;
    const before = SECTION_IDS.slice(0, i).reverse().find((p) => out.some((s) => s.id === p));
    const at = before ? out.findIndex((s) => s.id === before) + 1 : 0;
    out.splice(at, 0, { id, visible: true });
  });
  return out;
}

/**
 * Database rows on top of the built-in content. Each block is checked on its own: a missing or
 * invalid block falls back to its built-in version, so one bad edit can never break the rest of
 * the page. `invalid` lists rows that exist but failed their check.
 */
export function mergeContent(rows: BlockRow[]): { content: Content; fallbacks: BlockKey[]; invalid: BlockKey[] } {
  const byKey = new Map(rows.map((r) => [r.key, r.data]));
  const content = { ...DEFAULT_CONTENT } as Record<BlockKey, unknown>;
  const fallbacks: BlockKey[] = [];
  const invalid: BlockKey[] = [];

  for (const key of BLOCK_KEYS) {
    if (!byKey.has(key)) {
      fallbacks.push(key);
      continue;
    }
    const parsed = schemas[key].safeParse(byKey.get(key));
    if (parsed.success) content[key] = parsed.data;
    else {
      fallbacks.push(key);
      invalid.push(key);
    }
  }
  const merged = content as Content;
  merged.layout = { sections: placeNewSections(merged.layout.sections) };
  return { content: merged, fallbacks, invalid };
}
