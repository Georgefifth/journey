# How do I delete a Git branch safely?

**Description:** Delete a merged local branch, check an unmerged branch before removal, and delete a remote branch.

**Short answer:** Check `git log --oneline main..branch-name`, switch off the branch, then run `git branch -d branch-name` for a merged local branch. To delete a branch on `origin`, run `git push origin --delete branch-name` after checking that nobody still needs it.

Deleting a branch removes its name, not a merged commit's place in history. An unmerged commit can become hard to find after its branch name is removed. Check before deleting, especially on shared work.

## Check where you are

From your repository, inspect the current branch and the names you might remove:

```bash
git status --short
git branch --show-current
git branch --list
git branch --merged main
git log --oneline main..branch-name
```

Replace `main` with your repository's mainline branch. The `main..branch-name` log lists commits reachable from `branch-name` but not from `main`. An empty list is one useful check before deletion. Check for uncommitted edits with `git status --short`; branch deletion does not save them. Git cannot delete the branch currently checked out, so switch to `main` first.

## Delete a merged local branch

In a repository where `topic` has been merged into `main`, run:

```bash
git switch main
git branch -d topic
git branch --list topic
```

The final command prints nothing when the local branch name is gone. Use the real branch name in place of `topic`. `-d` checks whether the branch is fully merged into its upstream branch, or into `HEAD` when it has no upstream. The [Git branch manual](https://git-scm.com/docs/git-branch) defines this check. A branch pushed to its upstream can pass this check even when `main` lacks its commits. Check `git log --oneline main..topic` before deletion. If Git refuses, inspect the commits before you decide what to do next.

## Handle an unmerged branch

Do not turn a refused `-d` into `-D` without checking the work. A successful `-d` also does not prove the work is on `main`. Review the commits and keep a named backup if you need them:

```bash
git log --oneline main..topic
git branch backup/topic topic
```

You can merge the work into `main` after review, or leave `topic` in place. If you intentionally want to discard it, `git branch -D topic` forces local branch deletion. Use it only after you have confirmed the commits are unwanted or saved under another name. Never run that force form on a real project as part of this exercise.

## Delete a remote branch

A local branch and a branch on a remote are separate names. First inspect the remote, then check with collaborators before removing a shared branch:

```bash
git remote -v
git ls-remote --heads origin topic
git push origin --delete topic
git ls-remote --heads origin topic
```

The last command prints nothing if `origin` no longer has that branch. The deletion affects other people who use that remote, so avoid deleting a branch tied to active work. The [Git push manual](https://git-scm.com/docs/git-push) documents the `--delete` form. A local remote-tracking name may remain until your next fetch. Run `git fetch --prune origin` when you want to refresh those names; it does not delete your local work branch.

## Try it in a disposable repository

These commands make a temporary repository and a bare remote inside one new folder. Pick a folder name that does not already exist. No network or GitHub account is needed.

```bash
mkdir branch-delete-practice
cd branch-delete-practice
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'Start\n' > note.txt
git add note.txt
git commit -m "Start practice"
git init --bare ../branch-delete-practice-remote.git
git remote add origin ../branch-delete-practice-remote.git
git push -u origin main
git switch -c topic
printf 'More\n' >> note.txt
git add note.txt
git commit -m "Add topic note"
git push -u origin topic
git switch main
git merge --ff-only topic
git branch -d topic
git push origin --delete topic
git branch --list topic
git ls-remote --heads origin topic
```

The final two checks print nothing. `main` still contains the topic commit. This exercise removes only branch names made in these two practice folders. You may delete those folders when finished.

If you need to change branches before deleting one, read [Git switch versus checkout](git-switch-vs-checkout.md). To learn how a branch receives new commits, try the [branching practice guide](git-branching-practice.md).

Previous guide: [Should I use Git switch or checkout to change branches?](git-switch-vs-checkout.md).

Next guide: [How can I practice resolving a Git merge conflict online?](git-merge-conflict-practice.md).

All guides: [Git guide index](README.md).
