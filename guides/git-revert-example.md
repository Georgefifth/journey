# Git revert example: undo one commit without changing history

**Description:** Follow a tested Git revert example in a disposable repository. Find the commit, reverse it, and check that the original history remains.

Use `git revert` when a commit has reached a shared branch and you need to undo its effect. Revert adds a new commit with the inverse change. The original commit stays in history, so teammates do not have to replace the history they already pulled.

This guide gives you a small repository you can create and delete. It does not need GitQuest. George Fifth's [GitQuest source](https://github.com/Georgefifth/gitquest) covers visual Git exercises, but it has no verified revert level. Run this example in a terminal with Git installed.

## Start with a clean practice repository

Choose a scratch folder. The commands create a new `revert-demo` directory. Stop if that name already exists, or choose another name.

```bash
mkdir revert-demo
cd revert-demo
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'Welcome\n' > README.md
git add README.md
git commit -m "Start the guide"
```

The name and address apply only to this practice repository. They do not send mail. `main` now has one commit, and `README.md` contains `Welcome`.

Make a second commit that you will undo. It changes the file in a way you can see:

```bash
printf 'Welcome\nBroken instruction\n' > README.md
git add README.md
git commit -m "Add broken instruction"
git log --oneline -2
cat README.md
```

The top log line is `Add broken instruction`. Its short hash identifies the exact commit to reverse. The file contains the broken line. In a real repository, inspect the change with `git show <hash>` before you undo it. A commit title alone does not prove what the commit changed.

## Revert the bad commit

First check that your working tree is clean. Then revert the latest commit. `--no-edit` accepts Git's default revert message, so the example works without opening an editor.

```bash
git status --short
git revert --no-edit HEAD
git log --oneline -3
cat README.md
```

`git status --short` should print nothing before the revert. After the command, `README.md` contains `Welcome` again. The log has **three commits**: the starting commit, the bad commit, and a new revert commit. The bad commit did not disappear. This is why revert is a useful correction for a branch other people may already have pulled.

In a real repository, replace `HEAD` with the hash of the commit you intend to undo:

```bash
git show <commit-hash>
git revert <commit-hash>
```

Do not type the angle brackets. Check `git status` and inspect the new diff before you push. Reverting an older commit can conflict with later edits to the same lines. It can also reverse a change that newer work still needs.

## Check that the result is right

The command's success message is only one check. Inspect both the file and the new commit:

```bash
git status --short
git show --stat --oneline HEAD
git diff HEAD~1 HEAD -- README.md
```

The working tree should be clean. The last diff should remove `Broken instruction`. The original bad commit remains in `git log`. If the new diff removes useful changes, do not push it. Review the history and make a more precise correction.

## What if the revert conflicts?

Git may pause when later commits changed the same lines. `git status` names the files that need attention. Open each file, choose the final text, and remove the conflict markers. Then stage the resolved file and continue:

```bash
git status
git add README.md
git revert --continue
```

Use `git revert --abort` if you decide the paused revert is wrong. It returns to the state before that revert began. Do not use `--abort` after a revert has already completed; there is no paused operation to abort. If you need to undo a completed revert, inspect that revert commit and decide whether another revert or a small new fix is safer.

## Revert or reset?

`git revert` records a new commit that reverses a chosen commit. Use it when the old history must stay readable, especially on a shared branch. `git reset --hard` moves a branch pointer and discards tracked working changes. Use it only when you understand what it will remove and who has the branch. The [Git reset practice guide](git-reset-hard-head-1.md) shows a separate, disposable reset exercise.

For a visual reset before using real Git, follow the [GitQuest reset lesson](git-reset-hard-head-1.md).

For a merge commit, plain `git revert <merge-hash>` is not enough. Git needs a mainline parent, such as `git revert -m 1 <merge-hash>`. That choice can affect later merges, so inspect the parents and read the [official Git revert manual](https://git-scm.com/docs/git-revert) before doing it on shared work.

If you want to move one finished commit between branches instead of undoing it, use the [Git cherry-pick example](git-cherry-pick-example.md). The [guide index](README.md) lists all the readable Git lessons.

Previous guide: [How do I practice Git rebase in GitQuest?](git-rebase-practice.md).

Next guide: [How do I practice git reset --hard HEAD~1 safely?](git-reset-hard-head-1.md).

All guides: [Git guide index](README.md).
