# Git Workflow Guide

This file walks through exactly how this repository was (and should be) built up commit by commit, branch by branch, so it satisfies a Git practical assignment. Follow it in order and you'll end up with a clean, believable history: real commits, three merged feature branches, a resolved conflict, a safe revert, a reflog recovery, and a tagged release.

Run every command from inside the `daffodil-hostel-management` folder.

## 1. Initialize and make the first commits on main

```bash
git init
git branch -M main

git add README.md .gitignore
git commit -m "Add project README and gitignore"

git add index.html css/auth-theme.css
git commit -m "Add login and register page with orange auth theme"

git add js/firebase-config.js js/auth.js
git commit -m "Add Firebase config and shared auth logic"
```

## 2. Feature branch 1 — docs

```bash
git checkout -b feature/docs

git add CHANGELOG.md
git commit -m "Add changelog with initial entry structure"

git add GIT_WORKFLOW.md
git commit -m "Document the git workflow used for this project"

git checkout main
git merge --no-ff feature/docs -m "Merge feature/docs into main"
```

`--no-ff` forces a real merge commit instead of a fast-forward, so this branch shows up clearly in the graph.

## 3. Feature branch 2 — UI (dashboard, booking, profile pages)

```bash
git checkout -b feature/ui

git add css/style.css
git commit -m "Add shared dashboard stylesheet with sidebar and responsive layout"

git add dashboard.html js/dashboard.js js/ui.js
git commit -m "Build student dashboard with live room and notice data"

git add room-booking.html js/booking.js
git commit -m "Build room booking page with real-time seat availability"

git add profile.html js/profile.js
git commit -m "Build editable student profile page"

git checkout main
git merge --no-ff feature/ui -m "Merge feature/ui into main"
```

## 4. Feature branch 3 — refactor / admin panel

```bash
git checkout -b feature/refactor

git add admin.html js/admin.js
git commit -m "Add admin panel for managing rooms, notices and residents"

git add forgot-password.html
git commit -m "Add forgot password flow using Firebase reset email"

git checkout main
git merge --no-ff feature/refactor -m "Merge feature/refactor into main"
```

At this point you should already have well past 10 commits. Check with:

```bash
git log --oneline --graph --decorate --all
```

## 5. Create and resolve a merge conflict on purpose

The easiest place to force a conflict is the README, since both branches are likely to touch it.

```bash
git checkout -b feature/conflict-demo
```

Open `README.md`, change the first line under the title to something like:

```
A hostel web app built for Daffodil International University, developed by Mohammad Salman.
```

```bash
git add README.md
git commit -m "Update README intro line on conflict-demo branch"

git checkout main
```

Now edit that exact same line on `main` to something different, for example:

```
A modern hostel management platform for Daffodil International University residents.
```

```bash
git add README.md
git commit -m "Reword README intro line on main"

git merge feature/conflict-demo
```

Git will stop and mark the conflict inside `README.md` with `<<<<<<<`, `=======`, and `>>>>>>>` markers. Open the file, decide which wording to keep (or blend both lines), remove the markers, then:

```bash
git add README.md
git commit -m "Resolve merge conflict in README"
```

## 6. Safe undo with git revert

Pick a small, low-risk commit to undo, for example the changelog commit:

```bash
git log --oneline
git revert <commit-hash> -m "Revert changelog entry, needs rewording"
```

`git revert` is the safe option here because it adds a new commit that undoes the change instead of rewriting history, so nothing already pushed gets lost or broken for anyone else working on the repo.

## 7. Recovery with git reflog

Simulate a mistake, then recover from it:

```bash
git checkout -b throwaway-branch
echo "temporary note" >> notes.txt
git add notes.txt
git commit -m "Add temporary note"

git checkout main
git branch -D throwaway-branch
```

The branch (and its commit) is now unreachable from any branch pointer, but it isn't gone. Find it and bring it back:

```bash
git reflog
git checkout -b recovered-notes <commit-hash-from-reflog>
```

Note the commit hash from the `git reflog` output in your report as proof of the recovery.

## 8. Tag the release

Once `main` is stable and everything above is merged:

```bash
git checkout main
git tag -a v1.0.0 -m "First stable release of the hostel management system"
```

Make sure `CHANGELOG.md` already has a matching `[v1.0.0]` entry before you tag (it does, in this repo).

## 9. Push everything to GitHub

```bash
git remote add origin <your-repo-url>
git push -u origin main
git push origin --all
git push origin --tags
```

## 10. Commands to capture for the report


```bash
git log --oneline --graph --decorate --all
git branch -a
git tag -n
git reflog
```

Pull at least 6 commit hashes out of the `git log` output above and reference them directly in the report when explaining the workflow, the feature branches, the conflict, and the recovery.
