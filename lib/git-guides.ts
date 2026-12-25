import { readFileSync } from "node:fs";
import { join } from "node:path";

const guideRoot = join(process.cwd(), "guides");
const index = readFileSync(join(guideRoot, "README.md"), "utf8");
const descriptions = JSON.parse(readFileSync(join(guideRoot, "descriptions.json"), "utf8")) as Record<string, string>;
const entries = [...index.matchAll(/^### \[([^\]]+)\]\(([^)]+)\.md\)/gm)];
if (entries.some(([, , slug]) => !descriptions[slug])) {
  throw new Error("A Git guide is missing its site description");
}

export const gitGuides = entries.map(([, question, slug]) => ({
  question,
  slug,
  description: descriptions[slug],
}));

export function guideMarkdown(slug: string): string {
  if (!gitGuides.some((guide) => guide.slug === slug)) {
    throw new Error(`Unknown Git guide: ${slug}`);
  }
  return readFileSync(join(guideRoot, `${slug}.md`), "utf8");
}
