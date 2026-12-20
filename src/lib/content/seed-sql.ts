import { BLOCK_KEYS, type Content } from "@/lib/content/schema";

/** SQL that copies the built-in content into cms_content, leaving existing rows alone. */
export function buildSeedSql(content: Content): string {
  const rows = BLOCK_KEYS.map((key) => {
    const json = JSON.stringify(content[key], null, 2);
    if (json.includes("$cms$")) throw new Error(`Block ${key} contains the SQL quote marker`);
    return `  ('${key}', $cms$${json}$cms$::jsonb)`;
  });
  return [
    "-- Generated from src/lib/content/defaults*.ts by tests/content.test.ts. Already applied: do not edit or regenerate.",
    "insert into public.cms_content (key, data) values",
    rows.join(",\n"),
    "on conflict (key) do nothing;",
    "",
  ].join("\n");
}
