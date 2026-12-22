import { readFileSync } from "node:fs";
import { join } from "node:path";

const guideRoot = join(process.cwd(), "guides");
const index = readFileSync(join(guideRoot, "README.md"), "utf8");
const entries = [...index.matchAll(/^### \[([^\]]+)\]\(([^)]+)\.md\)\s*\n\s*([^\n]+)/gm)];

export const gitGuides = entries.map(([, question, slug, summary]) => ({
  question,
  slug,
  description: summary.trim(),
}));

export function guideMarkdown(slug: string): string {
  if (!gitGuides.some((guide) => guide.slug === slug)) {
    throw new Error(`Unknown Git guide: ${slug}`);
  }
  return readFileSync(join(guideRoot, `${slug}.md`), "utf8");
}
