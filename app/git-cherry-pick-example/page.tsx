import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Git cherry-pick example: move one fix to another branch | The Build Log",
  description: "Follow a tested Git cherry-pick example. Copy one finished commit to main, check that unfinished work stayed behind, and handle a conflict.",
  alternates: { canonical: "/git-cherry-pick-example" },
  openGraph: {
    title: "Git cherry-pick example: move one fix to another branch",
    description: "A tested, step-by-step example for moving one Git commit between branches.",
    url: "/git-cherry-pick-example",
    siteName: "The Build Log",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "The Build Log pixel-art quest map" }],
    type: "article",
  },
};

const code = "git switch main\ngit status --short\ngit cherry-pick <fix-hash>";

export default function GitCherryPickExample() {
  return (
    <main className="journey-page">
      <article className="relative z-10 mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
        <nav aria-label="Page navigation" className="identity-nav !max-w-none !px-0">
          <span className="text-[var(--dq-gold)]">SAVE FILE: GIT GUIDE</span>
          <Link href="/#firstcommit-gitquest">THE BUILD LOG ↗</Link>
        </nav>
        <header className="pb-12 pt-12 sm:pt-20">
          <p className="section-label">MOVE ONE FINISHED FIX</p>
          <h1 className="pixel-font pixel-title mt-7 text-lg leading-[1.8] sm:text-2xl">GIT CHERRY-PICK EXAMPLE</h1>
          <p className="mt-5 max-w-[58ch] text-2xl leading-snug text-[var(--dq-cream)]">Copy one commit. Leave unfinished work on its branch.</p>
          <p className="mt-3 max-w-[58ch] text-xl leading-relaxed">This tested example creates two feature commits and one main commit, then brings only the finished fix to main.</p>
          <a className="cmd-link mt-7 !bg-[var(--dq-gold)] !text-[var(--dq-blue)]" href="https://github.com/Georgefifth/journey/blob/master/guides/git-cherry-pick-example.md">▶ RUN THE FULL EXERCISE</a>
        </header>
        <section className="dq-box" aria-labelledby="command"><div className="dq-box-inner !p-5 sm:!p-8">
          <h2 id="command" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">THE COMMAND</h2>
          <p className="mt-5 text-xl leading-relaxed">Switch to the destination branch first. Copy the finished commit hash from the source branch. Use a clean working tree.</p>
          <pre className="mt-6 overflow-x-auto border border-[var(--dq-border)] p-4 text-base sm:text-lg"><code>{code}</code></pre>
          <p className="mt-5 text-xl leading-relaxed">Replace <code>&lt;fix-hash&gt;</code> with the real commit hash. Git makes a new commit on main with that change. The unfinished feature commit stays on its branch. Check both with <code>git log --oneline --graph --decorate --all</code>.</p>
        </div></section>
        <section className="mx-auto mt-14 max-w-2xl" aria-labelledby="walkthrough">
          <h2 id="walkthrough" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">CHECK THE RESULT</h2>
          <ol className="mt-8 divide-y divide-[var(--dq-border)]">
            <li className="py-6"><h3 className="text-2xl text-[var(--dq-cream)]">1. Make two feature commits</h3><p className="mt-2 text-xl leading-relaxed">The first fixes a guide. The second adds a draft file. Main gets its own note. The full exercise gives you exact commands for a disposable repository.</p></li>
            <li className="py-6"><h3 className="text-2xl text-[var(--dq-cream)]">2. Copy only the fix</h3><p className="mt-2 text-xl leading-relaxed">Switch to main and cherry-pick the first commit. Do not pick the draft commit. Git creates a new hash on main.</p></li>
            <li className="py-6"><h3 className="text-2xl text-[var(--dq-cream)]">3. Inspect both branches</h3><p className="mt-2 text-xl leading-relaxed">The graph shows the fix on main. The draft file remains only on feature. This proves the whole branch was not merged.</p></li>
          </ol>
        </section>
        <section className="mx-auto mt-14 max-w-2xl" aria-labelledby="conflict">
          <h2 id="conflict" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">IF THE PICK CONFLICTS</h2>
          <p className="mt-5 text-xl leading-relaxed">Run <code>git status</code>. Resolve the marked lines, stage each resolved file, then run <code>git cherry-pick --continue</code>. If the fix does not fit, use <code>git cherry-pick --abort</code> while Git is paused.</p>
          <p className="mt-5 text-xl leading-relaxed">Use a merge when you need the whole branch. Use rebase when you need to replay a line of commits. The <a className="underline hover:text-[var(--dq-gold)]" href="https://git-scm.com/docs/git-cherry-pick">official Git manual</a> lists the exact controls.</p>
        </section>
        <nav aria-label="Related Git guides" className="mx-auto mt-14 max-w-2xl border-t border-[var(--dq-border)] pt-7">
          <p className="pixel-font text-[9px] leading-relaxed text-[var(--dq-gold)]">CONTINUE LEARNING</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-xl"><Link href="/git-rebase-practice" className="underline hover:text-[var(--dq-gold)]">Git rebase practice</Link><Link href="/git-stash-example" className="underline hover:text-[var(--dq-gold)]">Git stash example</Link><a href="https://github.com/Georgefifth/journey/blob/master/guides/README.md" className="underline hover:text-[var(--dq-gold)]">All readable Git guides</a></div>
        </nav>
      </article>
    </main>
  );
}
