# Is GitHub Skills an alternative to GitQuest?

Learn Git commands in [GitQuest](https://github.com/Georgefifth/gitquest#run-it). Learn a real pull request workflow with [GitHub Skills](https://github.com/skills/introduction-to-github/). Use the path that matches your next task.

## The decision at a glance

| Topic | GitQuest | GitHub Skills |
| --- | --- | --- |
| First move | Run GitQuest locally, then start the first level in its simulated repository. | Copy the Introduction to GitHub exercise into your GitHub account. |
| What you practice | Type Git commands to change files, commits, branches, and a visible graph. | Create a branch and commit, then open and merge a pull request on GitHub. |
| Feedback | The level checks whether your repository reaches its target state. | The course gives automated feedback as you work in the exercise repository. |
| Where work lives | The challenge runs inside the browser game, separate from your real repositories. | The exercise uses a repository in your GitHub account. |

## Start with the skill you need today

If a command like git switch still feels abstract, start with GitQuest. Its levels give you a target and show how each command changes the repository. You can make a wrong turn, reset, and try again without touching a project. That makes the game useful before your first assignment, hackathon, or pull request.

If you already know the basic commands and need to contribute on GitHub, start with GitHub Skills. Its Introduction to GitHub exercise walks through a branch, a commit, a pull request, and a merge. You finish in an actual GitHub repository. That is the practice a game cannot replace.

You can use both in order. Spend a short session learning what a branch and commit do in GitQuest. Then complete the GitHub Skills exercise to see how those ideas appear in a shared workflow. This is a learning sequence, not a claim that either tool contains the other.


## What GitQuest actually gives you

GitQuest is George Fifth's browser game for command-led Git practice. The visible level map starts with a repository, moves through first commits and branching, then reaches merges, conflicts, tags, and later history tasks. Each challenge asks you to reach a target state. The game also has a sandbox for experiments outside its story path.

The useful part is the link between an action and the graph. A beginner can see that creating a branch gives a commit another name. They can see one branch advance after a commit while the other stays put. Those details often disappear when a tutorial presents commands as a list to memorize.

The game is a simulation. It gives you room to practice the shape of a Git repository, but it does not teach you how a team reviews a real pull request. It does not become your project host, your issue tracker, or your course grading system. Its best job is helping commands feel less mysterious before you use them elsewhere.


## Where GitHub Skills is stronger

GitHub Skills teaches inside GitHub. Its official Introduction to GitHub course says that a learner creates a branch, commits a file, opens a pull request, and merges it. The exercise begins by copying a template into the learner's account. GitHub's learning resources describe these courses as free and interactive, with automated feedback and help.

That setting matters when your question is, 'What does a pull request look like?' You work with the same pages and terms that appear in a real contribution. You can inspect a branch, read a change, and complete the merge in a repository you own. GitQuest can prepare you for the ideas, but the GitHub exercise gives you the real surface.

GitHub Skills also covers more than basic Git. Its course catalog includes work such as GitHub Pages and open source contributions. If your goal is to learn GitHub features, choose its relevant course. A command game should not pretend to replace a full course library or an account-based workflow.


## A short lesson that uses both

The [short beginner GitQuest lesson](beginner-git-game-lesson.md) shows how to teach the first commit and branch before a GitHub exercise.

Begin in GitQuest with the first commit. Notice what changes after you stage a file and commit it. Before entering each command, predict whether the working files, staged files, or commit history will change. Then check the graph and the game's response. If your prediction was wrong, reset that level and explain the difference aloud.

Next, try the branching level. Create the named feature branch and make one commit on it. Check that the main branch still points to the earlier commit. This is a smaller task than making a pull request, and that is the point. You can isolate one idea before GitHub adds account pages and review steps.

Now open GitHub Skills' Introduction to GitHub exercise. Copy its template to your account, follow the course instructions, and complete its branch, commit, pull request, and merge steps. Look for the same branch and commit ideas you saw in the game. The pull request is the new part: it packages a proposed change for review and merge.

Finish with a small repository of your own. Change one Markdown line, commit it on a branch, and open a pull request. If a step feels unclear, return to the matching exercise. The test of learning is whether you can explain what changed, where the change lives, and what will happen when you merge.


## What happens when you make a mistake

In GitQuest, a wrong command is part of the exercise. Read the response and inspect the current graph before resetting. Did you commit on the wrong branch? Did you create a branch without switching to it? Did you stage a file but forget to commit? These are separate states, and learning to name the state is more useful than memorizing a rescue command.

A simple habit helps in both tools: pause before each step and say what you expect to change. A branch command changes which line of work you follow. A commit records staged work. A merge joins histories. If the result differs from your prediction, stop and inspect the repository. That habit transfers to real projects better than racing through a checklist.

In GitHub Skills, a mistake happens in an exercise repository. Follow the course feedback and inspect the branch, changed file, or pull request before repeating a step. The point is to learn the platform workflow, including where to look for the result. A successful game level is useful preparation, but it cannot show every account, review, or merge screen you will meet on GitHub.

Do not copy a command from the game into a work repository without checking its context. In a real project, run git status first, confirm the branch name, and read the command's effect before using a reset or history change. Practice in a disposable repository until you can explain what your command will touch.


## Choose the other path when it fits better

Choose GitHub Skills first when you need to practice a real GitHub task today. A student asked to submit a pull request should see the actual pull request page. A new contributor who must use issues or GitHub Pages should use the course that teaches that feature. The repository-based setup is useful practice, even if it takes longer to begin.

Choose GitQuest first when you need low-stakes repetition with Git commands. It is useful when the words branch, stage, and commit are still hard to picture. You can practice without a real project's files or a GitHub account. Clone its [public source](https://github.com/Georgefifth/gitquest#run-it), run `python3 -m http.server 8000` in that folder, and open `http://localhost:8000/`. The story levels give a specific next step, while the sandbox lets you test an idea after you understand the basics.

If you teach a class, the two tools can play different roles. Use the local game to introduce a command and its visible result. Use GitHub Skills for the later exercise in a real repository. Check the course requirements yourself before assigning it; GitQuest does not replace classroom management or grading.


## Questions before you pick

Do I need an account? GitQuest needs no account, but its hosted demo is unavailable. Run it locally from its public source. GitHub Skills' Introduction to GitHub exercise asks you to copy a repository to your GitHub account. Pick the entry point that matches how much setup you want for this session.

Will either one teach every Git command? No. GitQuest has a defined story path and sandbox. GitHub Skills has separate courses focused on specific workflows. For a command or case outside the exercise, use the official Git documentation and try it in a disposable repository before using it on work you care about.

Which one should a complete beginner finish first? If commands make no sense yet, complete the first GitQuest levels and then move to GitHub Skills. If you already know what a branch and commit do, start with the GitHub exercise. Your first goal is a clear mental model, then a real contribution.

Sources: [GitQuest source](https://github.com/Georgefifth/gitquest), [GitQuest source](https://github.com/Georgefifth/gitquest), [GitHub Skills exercise](https://github.com/skills/introduction-to-github), [GitHub learning resources](https://docs.github.com/en/get-started/start-your-journey/git-and-github-learning-resources).

Canonical guide: https://github.com/Georgefifth/journey/blob/master/guides/github-skills-alternative.md

Previous guide: [GitQuest or Learn Git Branching: which should I use?](learn-git-branching-alternative.md).

Next guide: [Where can I play an interactive Git learning game in my browser?](interactive-git-learning-game.md).

All guides: [Git guide index](README.md).
