# How do I unstage a file in Git without losing my edits?

**Description:** Unstage one file, every file, or part of a file. Run a small Git exercise and check that your edits stay in place.

**Short answer:** Run `git restore --staged path/to/file` to remove a file from the next commit while keeping its edits in your working folder. Then run `git status --short` to confirm the file moved out of the staging area. This command needs Git 2.23 or newer and an existing commit.

If you accidentally staged a secret, unstaging keeps it out of the *next* commit. It does not erase an earlier commit or remove the secret from a remote service. Rotate an exposed credential and follow the service's incident steps if it was already shared.

## Check which changes are staged

Git has three places to think about: the last commit, the staging area for the next commit, and your working files. `git add` copies the current file content into the staging area. You can keep editing the working file afterward, so the staged and working versions may differ.

Before changing anything, run:

```bash
git status --short
git diff --cached -- path/to/file
git diff -- path/to/file
```

The **first** column of the short status shows staged changes. The **second** column shows working file changes. `git diff --cached` shows what your next commit would include. Plain `git diff` shows edits that are still outside it. These checks help you choose the right file before you unstage anything.

## Try unstaging one file safely

Use a fresh folder for this exercise. Choose a name that does not already exist:

```bash
mkdir unstage-practice
cd unstage-practice
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'First line\n' > note.txt
git add note.txt
git commit -m "Start practice"
printf 'First line\nSecond line\n' > note.txt
git add note.txt
git status --short
```

The last command prints `M  note.txt`. The `M` in the first column means the second line is staged. The practice name and address stay in this local repository; this exercise does not send mail.

Now unstage the file and check both places:

```bash
git restore --staged note.txt
git status --short
git diff --cached -- note.txt
git diff -- note.txt
cat note.txt
```

Status now prints ` M note.txt`. The staged diff is empty. The working diff still shows `Second line`, and `cat` still prints both lines. You changed what the next commit contains, not the file in your folder.

To stage the edit again, run `git add note.txt`. To commit it, check `git diff --cached` first. Then use `git commit -m "Add second line"` if the staged diff matches your intent.

## Unstage every file or just part of one

If you staged several files by mistake, use `git restore --staged .` from the repository root. The dot means paths under your current folder. From a subfolder, it may leave staged paths elsewhere. Run `git status --short` before and after so you can see the scope.

If a file has several staged changes and you want to keep only some in the next commit, use `git restore --staged -p note.txt`. Git shows each staged hunk and asks which to remove from the staging area. Press `?` at the prompt to see the choices. Review the result with `git diff --cached -- note.txt`; do not assume the selected hunks match what you meant.

If you need the older form, `git reset HEAD -- note.txt` also unstages one file after a first commit. It does not remove the working edits in this case. The explicit `restore --staged` form makes your target clearer. Git's [restore manual](https://git-scm.com/docs/git-restore) and [reset manual](https://git-scm.com/docs/git-reset) define the full behavior.

## What if this is the first commit?

Before the first commit, the repository has no `HEAD` commit to restore from. For a **new** file you staged with `git add`, use `git rm --cached -- note.txt` to remove it from the index while keeping the file on disk. Check `git status --short`: it should show `?? note.txt`, which means the file is untracked.

The `--cached` flag matters. Without it, `git rm` also removes the working file. If you want the file in your first commit after all, run `git add note.txt` again and inspect `git diff --cached`.

## Unstaging and discarding are different

`git restore --staged note.txt` changes the staging area and keeps your working edits. `git restore note.txt` changes the working file and can discard edits you have not committed. Do not omit `--staged` when your goal is only to unstage. The [Git book's undo chapter](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things) shows both actions in context.

If you already made a commit, unstaging is too late for that commit. Read the [Git revert example](git-revert-example.md) when you need to undo a shared commit. Read the [reflog recovery guide](git-reflog-recovery-example.md) when a local reset moved a branch and you need its old tip. The [Git switch versus checkout guide](git-switch-vs-checkout.md) explains why `restore` is the clear file command.

Previous guide: [How do I undo one Git commit?](git-revert-example.md).

Next guide: [How do I recover a commit after a local reset?](git-reflog-recovery-example.md).

All guides: [Git guide index](README.md).
