import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Git stash example: save and restore unfinished work | The Build Log",
  description: "Try a Git stash example in a disposable repository. Save an unfinished edit, complete another task, restore the edit, and check what Git kept.",
  alternates: { canonical: "/git-stash-example" },
  openGraph: {
    title: "Git stash example: save and restore unfinished work",
    description: "A tested Git stash exercise with apply, pop, and untracked-file checks.",
    url: "/git-stash-example",
    siteName: "The Build Log",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "The Build Log pixel-art quest map" }],
    type: "article",
  },
};

const start = "mkdir stash-demo\ncd stash-demo\ngit init -b main\ngit config user.name \"Practice Learner\"\ngit config user.email \"practice@example.invalid\"\nprintf 'Welcome\\n' > README.md\ngit add README.md\ngit commit -m \"Start the guide\"";
const save = "printf 'Welcome\\nDraft: add a second lesson\\n' > README.md\ngit stash push -m \"draft second lesson\"\ngit status --short\ngit stash list";
const restore = "git stash show -p stash@{0}\ngit stash apply stash@{0}\ngit status --short\ncat README.md\ngit stash list";
const separateTask = "printf 'Task note\\n' > task.txt\ngit add task.txt\ngit commit -m \"Finish separate task\"";

export default function GitStashExample() {
  return (
    <main className="journey-page">
      <article className="relative z-10 mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
        <nav aria-label="Page navigation" className="identity-nav !max-w-none !px-0">
          <span className="text-[var(--dq-gold)]">SAVE FILE: GIT GUIDE</span>
          <Link href="/#firstcommit-gitquest">THE BUILD LOG ↗</Link>
        </nav>
        <header className="pb-12 pt-12 sm:pt-20">
          <p className="section-label">PAUSE AN UNFINISHED EDIT</p>
          <h1 className="pixel-font pixel-title mt-7 text-lg leading-[1.8] sm:text-2xl">GIT STASH EXAMPLE</h1>
          <p className="mt-5 max-w-[58ch] text-2xl leading-snug text-[var(--dq-cream)]">Set work aside. Finish another task. Bring your edit back.</p>
          <p className="mt-3 max-w-[58ch] text-xl leading-relaxed">This example uses a disposable repository, so you can see what stash saves and what stays in your working tree.</p>
          <a className="cmd-link mt-7 !bg-[var(--dq-gold)] !text-[var(--dq-blue)]" href="https://github.com/Georgefifth/journey/blob/master/guides/git-stash-example.md">▶ RUN THE FULL EXERCISE</a>
        </header>

        <section className="dq-box" aria-labelledby="what-stash-does"><div className="dq-box-inner !p-5 sm:!p-8">
          <h2 id="what-stash-does" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">WHAT STASH DOES</h2>
          <p className="mt-5 text-xl leading-relaxed">A stash saves unfinished tracked-file changes in your local repository and makes the working tree clean again. It does not create a commit on your branch or send your edits to a remote. Use it for a short interruption, not as a backup or a place for long-running work.</p>
          <p className="mt-5 text-xl leading-relaxed">The commands below make a new practice folder. Choose another name if <code>stash-demo</code> already exists. The practice name and address stay in that repository and do not send mail.</p>
          <pre className="mt-6 whitespace-pre-wrap break-words border border-[var(--dq-border)] p-4 text-sm sm:text-lg"><code>{start}</code></pre>
        </div></section>

        <section className="mx-auto mt-14 max-w-2xl" aria-labelledby="save-the-edit">
          <h2 id="save-the-edit" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">SAVE THE EDIT</h2>
          <p className="mt-5 text-xl leading-relaxed">First, change the tracked README. Then save it with a message. Check the status before you switch tasks.</p>
          <pre className="mt-6 whitespace-pre-wrap break-words border border-[var(--dq-border)] p-4 text-sm sm:text-lg"><code>{save}</code></pre>
          <p className="mt-5 text-xl leading-relaxed"><code>git status --short</code> should print nothing. The README is back to its committed text, <code>Welcome</code>. <code>git stash list</code> shows the saved draft with your message. You can now make a separate commit without including that draft.</p>
          <p className="mt-5 text-xl leading-relaxed">For example, write <code>Task note</code> to a new <code>task.txt</code>, add it, and commit it. The new commit moves <code>main</code> forward while the README draft waits in the stash.</p>
          <pre className="mt-6 whitespace-pre-wrap break-words border border-[var(--dq-border)] p-4 text-sm sm:text-lg"><code>{separateTask}</code></pre>
        </section>

        <section className="mx-auto mt-14 max-w-2xl" aria-labelledby="restore-the-edit">
          <h2 id="restore-the-edit" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">BRING IT BACK</h2>
          <p className="mt-5 text-xl leading-relaxed">Inspect the newest stash before applying it. <code>stash@{`{0}`}</code> means the newest entry; check the list first if you saved more than one.</p>
          <pre className="mt-6 whitespace-pre-wrap break-words border border-[var(--dq-border)] p-4 text-sm sm:text-lg"><code>{restore}</code></pre>
          <p className="mt-5 text-xl leading-relaxed">The README now contains <code>Draft: add a second lesson</code> again. Its change is uncommitted. <code>git stash apply</code> keeps the stash entry, so inspect the file and status before running <code>git stash drop stash@{`{0}`}</code> in this practice repository.</p>
        </section>

        <section className="mx-auto mt-14 max-w-2xl" aria-labelledby="common-choices">
          <h2 id="common-choices" className="pixel-font text-[11px] leading-relaxed text-[var(--dq-gold)] sm:text-sm">COMMON CHOICES</h2>
          <p className="mt-5 text-xl leading-relaxed"><code>git stash apply</code> restores changes and keeps the stash. <code>git stash pop</code> tries to restore them and remove the entry. If the restore conflicts, Git keeps the stash. Check <code>git status</code> and <code>git stash list</code>, resolve the marked lines, and inspect the final diff.</p>
          <p className="mt-5 text-xl leading-relaxed">A plain stash does not include new untracked files. Add <code>-u</code> to <code>git stash push</code> when those files must be saved too. Ignored files still stay out. Always check <code>git status --short</code> before changing branches.</p>
          <p className="mt-5 text-xl leading-relaxed">The <a className="underline hover:text-[var(--dq-gold)]" href="https://git-scm.com/docs/git-stash">official Git stash manual</a> defines each command. The <a className="underline hover:text-[var(--dq-gold)]" href="https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning">Git book chapter</a> covers longer examples.</p>
        </section>

        <nav aria-label="Related Git guides" className="mx-auto mt-14 max-w-2xl border-t border-[var(--dq-border)] pt-7">
          <p className="pixel-font text-[9px] leading-relaxed text-[var(--dq-gold)]">CONTINUE LEARNING</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-xl">
            <Link href="/git-cherry-pick-example" className="underline hover:text-[var(--dq-gold)]">Git cherry-pick example</Link>
            <a href="https://github.com/Georgefifth/journey/blob/master/guides/README.md" className="underline hover:text-[var(--dq-gold)]">All readable Git guides</a>
          </div>
        </nav>
      </article>
    </main>
  );
}
