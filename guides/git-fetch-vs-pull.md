# Git fetch vs pull: inspect remote changes before updating your branch

**Description:** Try `git fetch` and `git pull` with two local repositories. Inspect a new commit before it moves your branch.

`git fetch` downloads new commits and updates a remote-tracking branch such as `origin/main`. It leaves your local `main` where it is. `git pull` fetches and then tries to bring those commits into your current branch. This exercise uses `git pull --ff-only`, so Git moves `main` only when it can do so without a merge commit or a rebase.

You need Git and a terminal. You do not need a GitHub account or a network connection. The two repositories below act like two copies of a shared project.

## Make two local copies

Choose a folder where `fetch-pull-demo` does not exist. The practice name and email stay in the source repository; they do not send mail.

```bash
mkdir fetch-pull-demo
cd fetch-pull-demo
git init -b main source
git -C source config user.name "Practice Learner"
git -C source config user.email "practice@example.invalid"
printf 'Welcome\n' > source/README.md
git -C source add README.md
git -C source commit -m "Start the guide"
git clone source learner
```

`source` stands in for a shared repository. `learner` is your working copy. The clone sets `source` as its remote named `origin` and tracks `origin/main` from local `main`.

## Add a change in the source repository

Make a commit in `source`, as though another person had added it:

```bash
printf 'Remote update\n' > source/note.txt
git -C source add note.txt
git -C source commit -m "Add remote note"
```

The new `note.txt` exists in `source`. It is not yet in `learner`.

## Fetch and inspect before updating

```bash
cd learner
git fetch origin
git log --oneline main..origin/main
git diff --stat main..origin/main
git status -sb
```

The log shows `Add remote note`. The diff summary shows one new file, `note.txt`. The status line says your local `main` is behind `origin/main` by one commit. The file is still absent from your working folder. Fetch updated your view of the remote branch, not your local branch.

If you want to read the full change, run `git diff main..origin/main` before you pull. In a real project, read changes you did not expect before you bring them into your branch.

## Pull the inspected commit

```bash
git pull --ff-only
cat note.txt
git rev-parse main
git rev-parse origin/main
git status --short
```

`cat note.txt` prints `Remote update`. The two `rev-parse` commands print the same commit hash. The final status command prints nothing. Because `main` had no new local commit, Git could move it straight to the fetched commit. This is a **fast-forward**.

## When `--ff-only` stops

If you commit on local `main` while someone else commits on the remote `main`, the two branches diverge. Neither tip is a direct continuation of the other. `git pull --ff-only` then stops with `Not possible to fast-forward, aborting.` It does not choose a merge or rebase for you.

Inspect both sides with `git log --oneline --left-right main...origin/main` after fetching. Then decide with your team whether to merge or rebase. Do not discard either side just to make the pull pass. The [rebase practice guide](git-rebase-practice.md) shows how replaying commits changes a branch.

The [branching practice guide](git-branching-practice.md) explains local branch tips. The [Git practice exercises](git-practice-exercises.md) include a simulated push; this lesson covers receiving a change. Read the official [fetch](https://git-scm.com/docs/git-fetch) and [pull](https://git-scm.com/docs/git-pull) manuals for the full command options.

Previous guide: [Git tag example: mark a commit and check the graph](git-tag-example.md).

Next guide: [Git stash example: pause unfinished work and bring it back](git-stash-example.md).

All guides: [Git guide index](README.md).
