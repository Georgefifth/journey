# Should I use Git switch or checkout to change branches?

**Description:** Compare `git switch` and `git checkout` with a safe, local exercise. Learn how to change branches without confusing branch moves with file restoration.

**Short answer:** Use `git switch` to change branches. Use `git switch -c name` to create one. The older `git checkout` can also change branches, but it has another job: it can restore files. If you want to restore a file, say that clearly with `git restore` instead.

This guide uses a disposable repository. It works offline and needs no GitHub account. The commands below require Git 2.23 or newer because that version introduced `git switch` and `git restore`. Check with `git --version` before you start.

## The difference in one table

| What you want to do | Clear command | Older `checkout` form |
|---|---|---|
| Move to an existing branch | `git switch main` | `git checkout main` |
| Create and enter a branch | `git switch -c feature` | `git checkout -b feature` |
| Return to the previous branch | `git switch -` | `git checkout -` |
| Inspect a commit without moving a branch | `git switch --detach HEAD~1` | `git checkout HEAD~1` |
| Restore a tracked file from the index | `git restore note.txt` | `git checkout -- note.txt` |

The first four rows change where `HEAD` points. The last row changes a file. `git switch` handles branch movement; `git restore` handles file restoration. The `--` in the older file command separates the filename from a branch name. Do not omit it when a filename could also be a branch name.

## Try both ways to move between branches

Choose a folder where `switch-checkout-demo` does not exist. Run these commands in a terminal:

```bash
mkdir switch-checkout-demo
cd switch-checkout-demo
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'First note\n' > note.txt
git add note.txt
git commit -m "Add first note"
git switch -c feature
git branch --show-current
```

The last command prints `feature`. `git switch -c feature` made a branch at the current commit and moved you onto it. Neither the file nor the earlier commit changed.

Now add a commit only on `feature`:

```bash
printf 'Feature note\n' > feature.txt
git add feature.txt
git commit -m "Add feature note"
git switch main
git branch --show-current
test ! -e feature.txt && printf 'Feature file is absent on main\n'
```

You should see `main`, then `Feature file is absent on main`. The new file belongs to the feature commit, so it disappears from the working folder when you move to `main`. It still exists on `feature`.

Try the older branch command, then return using the short form:

```bash
git checkout feature
git branch --show-current
cat feature.txt
git switch -
git branch --show-current
```

The first branch check prints `feature`, and `cat` prints `Feature note`. The final check prints `main`. Both `checkout feature` and `switch feature` can move to that branch. `git switch -` returns to the branch you just left.

## See why the command name matters

While you are on `main`, change the tracked note without committing it:

```bash
printf 'Unfinished edit\n' >> note.txt
git status --short
git diff -- note.txt
```

The status line begins with ` M`, and the diff shows your new line. Keep that line if it matters. The next command removes it **only in this disposable repository**:

```bash
git restore note.txt
git status --short
cat note.txt
```

The status command now prints nothing. `cat` prints `First note`. `git restore note.txt` restored the working copy from Git's index. The older `git checkout -- note.txt` would have had the same effect here. Neither command makes a new commit. A discarded uncommitted edit may be hard to recover, so inspect `git diff` first.

If you want to keep an unfinished edit while changing branches, read the [stash example](git-stash-example.md). If Git refuses a branch switch, check `git status` before you force anything. The [branching practice guide](git-branching-practice.md) explains why commits move one branch tip at a time.

## When should I still use `checkout`?

Existing scripts and older Git installations may use `checkout`. You do not need to rewrite a working script just because a newer command exists. When you teach a new learner or type a fresh branch command, `switch` makes the branch action clearer. The official [switch](https://git-scm.com/docs/git-switch), [checkout](https://git-scm.com/docs/git-checkout), and [restore](https://git-scm.com/docs/git-restore) manuals cover their full options.

If you want to inspect an old commit, `git switch --detach <commit>` makes that temporary state explicit. New commits made while detached need a branch name if you want to keep them. The [reflog recovery guide](git-reflog-recovery-example.md) shows a rescue path after a local mistake.

Previous guide: [How can I practice Git branching in a browser game?](git-branching-practice.md).

Next guide: [How can I practice resolving a Git merge conflict online?](git-merge-conflict-practice.md).

All guides: [Git guide index](README.md).
