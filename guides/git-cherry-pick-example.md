# Git cherry-pick example: move one fix to another branch

**Description:** A tested Git cherry-pick example that moves one commit to another branch. Follow the commands, check the new commit, and recover from a conflict.

Use `git cherry-pick` when one useful commit is ready for another branch but the rest of its source branch is not. For example, a feature branch may contain a finished spelling fix and an unfinished feature. Cherry-picking the spelling fix onto `main` copies that commit's change. It creates a **new commit** on `main`; it does not move the original commit or merge the whole feature branch.

This lesson uses a disposable local repository. You can paste each block into a terminal with Git installed. The example does not use GitQuest: George Fifth's [GitQuest source](https://github.com/Georgefifth/gitquest) teaches other Git graph tasks, but it does not provide a cherry-pick level.

## Make a small repository

Run these commands in a safe scratch folder. They create only a new `cherry-pick-demo` directory and local commits. Use a different directory name if you already have one with that name.

```bash
mkdir cherry-pick-demo
cd cherry-pick-demo
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'Welcome\n' > README.md
git add README.md
git commit -m "Start the guide"
```

The local name and address mark the practice commits. They do not contact anyone. The starting graph has one commit, and `main` points to it.

## Put one finished fix on a feature branch

Create `feature` from the starting commit. Make one small, complete fix, then add separate unfinished work.

```bash
git switch -c feature
printf 'Welcome\nRead the guide\n' > README.md
git add README.md
git commit -m "Clarify the guide"
git rev-parse HEAD
```

Copy the commit hash printed by `git rev-parse HEAD`. This is the finished fix you will take to `main`. Now make a second commit that you will leave on `feature`:

```bash
printf 'Work in progress\n' > draft.txt
git add draft.txt
git commit -m "Begin draft"
git log --oneline --decorate -3
```

The log shows `Begin draft` above `Clarify the guide`. Both commits belong to `feature`. Only the earlier `Clarify the guide` commit belongs on `main` for this exercise. Give `main` its own commit, so the two branch histories differ before the pick:

```bash
git switch main
printf 'Main branch note\n' > main.txt
git add main.txt
git commit -m "Add main note"
```

## Cherry-pick just the finished commit

Switch to the **destination** branch before running the command. Replace `<fix-hash>` with the real hash you copied. Do not type the angle brackets.

```bash
git status --short
git cherry-pick <fix-hash>
git log --oneline --decorate -3
cat README.md
test ! -e draft.txt && echo "Draft stayed on feature"
```

Run `git cherry-pick` only when `git status --short` shows no pending changes. After the pick, `README.md` contains `Read the guide`, while `draft.txt` is absent. The top `main` commit has the `Clarify the guide` message, but its hash differs from the original on `feature`. Git made a new commit because its parent on `main` is different.

You can check both branches together with `git log --oneline --graph --decorate --all`. The graph should show the draft only on `feature`. This check matters more than the success message: it proves that you brought across one fix without bringing unfinished work.

## What if Git reports a conflict?

A conflict happens when the destination branch changed the same part of a file. Git pauses the cherry-pick and marks the conflicting lines. Run `git status`, open each marked file, and decide which final text you want. Remove the conflict markers, then stage the resolved files and continue:

```bash
git status
git add README.md
git cherry-pick --continue
```

If the fix is wrong for this branch, use `git cherry-pick --abort` while the operation is paused. That returns the destination branch to its pre-pick state. Do not run `--abort` after a completed cherry-pick; at that point, review the new commit and choose an appropriate correction.

## When should you use another command?

Use a merge when the destination needs the whole branch and its branch history. Use a rebase when you are moving a line of commits onto a new base. Use cherry-pick for a selected commit, such as a tested fix needed before the rest of a feature is ready. Repeated picks of the same change can create duplicate work, so check `git log` and the file diff before you apply it again.

To move a line of commits onto a new base, follow the [GitQuest rebase lesson](git-rebase-practice.md).

The [official Git cherry-pick manual](https://git-scm.com/docs/git-cherry-pick) describes the command and its conflict controls. To practice a different history change, try the [Git rebase practice guide](git-rebase-practice.md). The [guide index](README.md) lists the full learning set.

Previous guide: [Git stash example: pause unfinished work and bring it back](git-stash-example.md).

Next guide: [How do I practice Git rebase in GitQuest?](git-rebase-practice.md).

All guides: [Git guide index](README.md).
