# Git reflog example: recover a commit after a local reset

**Description:** Recover a committed file after a mistaken local reset. This tested exercise uses a disposable repository and a rescue branch.

`git reset --hard HEAD~1` moves your branch back one commit. The later commit may still be in your local repository even though the branch no longer names it. `git reflog` records where your branch tip was, so you can find that commit and give it a new branch name.

Use this exercise in a scratch folder. It does not need a GitHub account or GitQuest.

## Make two commits

Choose a folder where `reflog-demo` does not exist. These commands make a new repository and set a name for this repository only.

```bash
mkdir reflog-demo
cd reflog-demo
git init -b main
git config user.name "Practice Learner"
git config user.email "practice@example.invalid"
printf 'Welcome\n' > README.md
git add README.md
git commit -m "Start the guide"
printf 'Recovery note\n' > note.txt
git add note.txt
git commit -m "Add recovery note"
git log --oneline -2
```

The log shows `Add recovery note` above `Start the guide`. The second commit contains `note.txt`.

## Reset the branch and find the old tip

Check that the working tree is clean before the reset. Then move `main` back one commit and inspect the local reflog:

```bash
git status --short
git reset --hard HEAD~1
git reflog -3
```

The first command should print nothing. After the reset, `note.txt` is gone from the working folder. The reflog should show `reset: moving to HEAD~1` at `HEAD@{0}` and `commit: Add recovery note` at `HEAD@{1}`. The hashes will differ on your computer.

Do the next step now, before another command moves `HEAD`. Save the commit shown at `HEAD@{1}` and inspect it:

```bash
lost_tip=$(git rev-parse 'HEAD@{1}')
git show --format='%h %s' --no-patch "$lost_tip"
```

The output should say `Add recovery note`. If it does not, stop. Find that entry in `git reflog` and use its hash instead. The numbered `HEAD@{1}` position can change as you work.

## Give the commit a rescue branch

Create a branch at the saved commit, switch to it, and check both the file and history:

```bash
git branch rescue "$lost_tip"
git switch rescue
cat note.txt
git log --oneline main..rescue
git status --short
```

`cat note.txt` prints `Recovery note`. The log shows `Add recovery note` as a commit on `rescue` but not `main`. The last command prints nothing. Your commit and file are now reachable from `rescue`; `main` still points to the first commit.

## Know the limits

Reflogs are **local** and their entries expire. Git can remove an unreachable commit after its reflog entry expires and cleanup runs. Recover it while the entry and commit still exist. This method does not promise recovery of uncommitted edits erased by `git reset --hard`. It also does not repair a shared branch that others already use. Read the [official Git reflog reference](https://git-scm.com/docs/git-reflog) for the retention rules.

The [reset guide](git-reset-hard-head-1.md) explains what `--hard` changes. If a commit is already shared and you need to undo it, use the [revert example](git-revert-example.md) to add a new inverse commit instead of rewriting shared history.

Previous guide: [How do I practice git reset --hard HEAD~1 safely?](git-reset-hard-head-1.md).

All guides: [Git guide index](README.md).
