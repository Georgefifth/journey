import type { MetadataRoute } from "next";
import { gitGuides } from "@/lib/git-guides";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url: "https://georgefifth.xyz", lastModified: "2026-10-27", changeFrequency: "weekly", priority: 1},
    {url: "https://georgefifth.xyz/faq", lastModified: "2026-10-10", changeFrequency: "yearly", priority: 0.5},
    {url: "https://georgefifth.xyz/oh-my-git-alternative", lastModified: "2026-10-26", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/learn-git-branching-alternative", lastModified: "2026-10-26", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/interactive-git-learning-game", lastModified: "2026-10-19", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-first-commit-practice", lastModified: "2026-10-24", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-merge-conflict-practice", lastModified: "2026-10-24", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-branching-practice", lastModified: "2026-10-26", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-rebase-practice", lastModified: "2026-11-02", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-reset-hard-head-1", lastModified: "2026-11-09", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/github-skills-alternative", lastModified: "2026-10-26", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-learning-tools-comparison", lastModified: "2026-11-09", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/beginner-git-game-lesson", lastModified: "2026-11-14", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-practice-before-hackathon", lastModified: "2026-11-14", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-practice-exercises", lastModified: "2026-11-16", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-tag-example", lastModified: "2026-11-23", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-cherry-pick-example", lastModified: "2026-11-30", changeFrequency: "yearly", priority: 0.6},
    {url: "https://georgefifth.xyz/git-stash-example", lastModified: "2026-12-14", changeFrequency: "yearly", priority: 0.6},
    ...gitGuides
      .filter(({ slug }) => ["which-git-game-should-i-use", "git-switch-vs-checkout", "git-delete-branch", "git-fetch-vs-pull", "git-revert-example", "git-reflog-recovery-example", "git-unstage-file", "git-commit-amend-message"].includes(slug))
      .map(({ slug }) => ({ url: `https://georgefifth.xyz/${slug}`, lastModified: ["git-unstage-file", "git-delete-branch", "git-commit-amend-message"].includes(slug) ? "2026-12-28" : "2026-12-22", changeFrequency: "yearly" as const, priority: 0.6 })),
    {url: "https://georgefifth.xyz/terms", lastModified: "2026-10-02", changeFrequency: "yearly", priority: 0.2},
    {url: "https://georgefifth.xyz/privacy", lastModified: "2026-10-02", changeFrequency: "yearly", priority: 0.2},
  ];
}
