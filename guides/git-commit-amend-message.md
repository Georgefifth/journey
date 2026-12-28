# How do I correct my latest Git commit message?

**Description:** Correct the latest commit message on an unshared branch, check the new commit, and understand what changes after a push.

**Short answer:** On a branch only you use, run `git commit --amend -m "Correct message"`. Git replaces the latest commit with a new commit ID. Check the result with `git log -1 --format='%h %s'` before you share the branch.

Use this when the latest commit contains the right files but its message has a typo or hides what changed. If you need to change an older message, this command alone will not do it.

## Check the commit and your files first

Run these commands in your repository:

```bash
git branch --show-current
git status --short
git log -1 --format='%h %s'
```

The branch name helps you confirm where you are. An empty `git status --short` means you have no staged or working changes. Check this before amending: **Git includes staged changes in the amended commit**. If you only mean to fix the message, unstage anything you do not want in it. The [unstaging guide](git-unstage-file.md) shows how to keep those edits in your working files.

## Try a message correction in a disposable repository

Choose a folder where `amend-message-practice` does not exist. These commands stay on your computer and do not push anywhere:

```bash
mkdir amend-message-practice
cd amend-message-practice
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'First note\n' > note.txt
git add note.txt
git commit -m "Add frist note"
git switch -c message-fix
git log -1 --format='%h %s'
git commit --amend -m "Add first note"
git log -1 --format='%h %s'
git status --short
```

The last log line ends with `Add first note`. Its short ID differs from the ID printed before the amend. The final status prints nothing. The file content stays `First note` because you changed only the message.

For a message correction, use `-m` as above, or run `git commit --amend` to edit the message in your configured editor. The [Git commit manual](https://git-scm.com/docs/git-commit) documents both forms.

## If you already shared the commit

Amending replaces a commit. Even a message-only correction creates a new ID, so a branch you pushed now has different history from the remote. If teammates or a pull request use that branch, changing its history can disrupt their work and review. Ask collaborators before rewriting it. For a shared mainline branch, leave the published commit in place and clarify its purpose in the next commit or the pull request discussion. Do not force-push a shared branch as a routine typo fix.

If you have not pushed the branch, the local exercise above is safe. If you did push your own private branch, decide with its reviewers before updating the remote. The [Git book's undo chapter](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things) explains why amended commits are replacements.

If the commit changed the wrong files, read [How do I undo one Git commit?](git-revert-example.md). If the file is only staged, use [How do I unstage a file?](git-unstage-file.md) instead.

Previous guide: [How do I unstage a file in Git without losing my edits?](git-unstage-file.md).

Next guide: [How do I undo one Git commit?](git-revert-example.md).

All guides: [Git guide index](README.md).
