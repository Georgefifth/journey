import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { gitGuides, guideMarkdown } from "@/lib/git-guides";

const missingSlugs = [
  "which-git-game-should-i-use",
  "git-switch-vs-checkout",
  "git-delete-branch",
  "git-fetch-vs-pull",
  "git-revert-example",
  "git-reflog-recovery-example",
  "git-unstage-file",
  "git-commit-amend-message",
] as const;

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return missingSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = gitGuides.find((item) => item.slug === slug);
  if (!guide || !missingSlugs.includes(slug as (typeof missingSlugs)[number])) return {};
  const title = `${guide.question} | The Build Log`;
  const description = guide.description;
  const url = `/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "The Build Log", type: "article" },
  };
}

export default async function GitGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = gitGuides.find((item) => item.slug === slug);
  if (!guide || !missingSlugs.includes(slug as (typeof missingSlugs)[number])) return null;
  const markdown = guideMarkdown(slug);
  return (
    <main className="journey-page">
      <article className="relative z-10 mx-auto max-w-3xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
        <nav aria-label="Page navigation" className="identity-nav !max-w-none !px-0">
          <span className="text-[var(--dq-gold)]">GIT LEARNING GUIDES</span>
          <Link href="/">THE BUILD LOG ↗</Link>
        </nav>
        <header className="pb-9 pt-12 sm:pt-20">
          <p className="section-label">LEARN ONE GIT MOVE</p>
          <h1 className="pixel-font pixel-title mt-6 text-lg leading-[1.8] sm:text-2xl">{guide.question}</h1>
          <p className="mt-5 max-w-[65ch] text-2xl leading-snug text-[var(--dq-cream)]">{guide.description}</p>
          <a className="cmd-link mt-7 !bg-[var(--dq-gold)] !text-[var(--dq-blue)]" href="https://github.com/Georgefifth/journey/blob/master/guides/README.md">
            ▶ VIEW THE FULL COURSE
          </a>
        </header>
        <div className="dq-box">
          <div className="dq-box-inner guide-prose !p-5 sm:!p-8">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
              h1: () => null,
              a: ({ href, children }) => {
                const target = href === "README.md"
                  ? "https://github.com/Georgefifth/journey/blob/master/guides/README.md"
                  : href?.endsWith(".md") ? `/${href.slice(0, -3)}` : href;
                return <a href={target}>{children}</a>;
              },
            }}>{markdown}</ReactMarkdown>
          </div>
        </div>
      </article>
    </main>
  );
}
