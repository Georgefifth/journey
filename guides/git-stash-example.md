# Git stash example: pause unfinished work and bring it back

**Description:** Run a Git stash example in a disposable repository. Save an unfinished edit, switch tasks, restore the edit, and check what Git kept.

Use `git stash` when you need a clean working tree for a short interruption but are not ready to commit your current work. A stash stays in your local repository. It does not publish your edits, and it is not a backup for work you cannot afford to lose.

This exercise uses a new folder that you can delete afterward. It does not require GitQuest. [GitQuest](https://github.com/Georgefifth/gitquest) teaches Git with a visible commit graph, but its verified levels do not include stash. Use a terminal with Git installed for this lesson.

## Create a small practice repository

Choose a folder where `stash-demo` does not already exist. These commands create one commit and a clean working tree:

```bash
mkdir stash-demo
cd stash-demo
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'Welcome\n' > README.md
git add README.md
git commit -m "Start the guide"
git status --short
```

The last command prints nothing. The practice name and address stay in this repository. They do not send mail.

Now edit the tracked file without committing it:

```bash
printf 'Welcome\nDraft: add a second lesson\n' > README.md
git status --short
git diff -- README.md
```

`git status --short` shows ` M README.md`. The diff shows the draft line. This is the work you will set aside.

## Save the edit and check the clean tree

```bash
git stash push -m "draft second lesson"
git status --short
cat README.md
git stash list
```

The tree is clean again, and `README.md` says only `Welcome`. The stash list has one entry with your message. The draft has not become a commit on `main`.

You can now do a separate task. Make one small commit so you can see that the branch moves while the stash waits:

```bash
printf 'Task note\n' > task.txt
git add task.txt
git commit -m "Finish separate task"
git log --oneline -2
git status --short
```

The newest commit is `Finish separate task`. The working tree is clean. The stashed README edit is still available.

## Restore the unfinished work

Inspect the saved change before applying it:

```bash
git stash show -p stash@{0}
git stash apply stash@{0}
git status --short
cat README.md
git stash list
```

The diff shows the draft line. After `apply`, `README.md` contains it again. `git status --short` shows the uncommitted README edit. `git stash list` still shows the stash because `apply` keeps the saved copy.

Once you have checked the restored file, remove this practice stash:

```bash
git stash drop stash@{0}
git stash list
```

The list is empty. Your restored edit remains in `README.md`. Do not use `git stash clear` as a cleanup shortcut in a real repository; it removes every stash there.

## Apply or pop?

`git stash apply` restores the changes and keeps the stash entry. This is useful when you want to inspect the result before dropping the saved copy. `git stash pop` tries to apply the changes and remove the entry in one step. If applying causes a conflict, Git keeps the stash so you can resolve the conflict and decide what to do next. Check `git stash list` instead of assuming the entry disappeared.

Run `git stash list` before you choose an entry. `stash@{0}` means the newest stash, and a newer stash changes which entry has that number. Give each stash a message with `git stash push -m "..."` so the list is easier to read.

By default, `git stash push` saves changes to tracked files. A new, untracked file stays in the working tree. Use `git stash push -u -m "..."` when you also need to save untracked files. Ignored files still stay out unless you use a different option. Check `git status --short` after stashing, before you switch tasks.

If you see a conflict while restoring a stash, run `git status`. Resolve the marked lines in each file, stage them when ready, and check the final diff. A stash is not a separate branch with a reviewable history, so do not use it for long-running work or work you need to share.

The [official Git stash manual](https://git-scm.com/docs/git-stash) defines `push`, `list`, `show`, `apply`, `pop`, and `drop`. The [Git book's stash chapter](https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning) gives more cases.

When the interruption is over, continue with the [Git cherry-pick example](git-cherry-pick-example.md) to move a finished commit between branches. The [Git revert example](git-revert-example.md) shows how to undo a shared commit. The [guide index](README.md) lists every readable lesson.

Previous guide: [Git fetch vs pull: inspect remote changes before updating your branch](git-fetch-vs-pull.md).

Next guide: [Git cherry-pick example: move one fix to another branch](git-cherry-pick-example.md).

All guides: [Git guide index](README.md).
