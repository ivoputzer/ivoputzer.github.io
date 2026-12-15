---
date: 2022-03-17
slug: deploy-to-gh-pages-without-extra-packages-using-git-worktree
tags: til,git,github-pages,cli,minimalism
description: "Skip third-party gh-pages deploy packages. Mount an orphan gh-pages branch straight onto your build folder with git worktree and push static output directly."
related:
  - i-lost-my-domain-reclaimed-my-archive-and-moved-back-to-gh-pages
  - git-bisect-run-hunts-down-regressions-automatically
  - npm-pack-dry-run-shows-what-you-are-actually-about-to-ship-to-npm
---

# TIL: Deploy to `gh-pages` Without Extra Packages Using `git worktree`

![A minimalist bonsai tree branching cleanly into two separate pots sharing a single root system, with one crisp crimson branch dropping static geometric pages directly onto a shelf.](deploy-to-gh-pages-without-extra-packages-using-git-worktree.webp)

Pulling in a third-party `gh-pages` npm package (and dozens of transitive dependencies) just to push a static build folder to another Git branch is unnecessary weight. `git worktree` lets you mount an orphan `gh-pages` branch straight onto your ignored output directory (`_site` or `dist`):

```bash
# One-time setup if gh-pages does not exist yet
git switch --orphan gh-pages
git commit --allow-empty -m "Initialize gh-pages"
git switch main

# Mount gh-pages onto your gitignored build folder
git worktree add _site gh-pages
```

From there, deploying static sites or Markdown workshop slides is three plain Git commands after your build finishes:

```bash
npm run build
git -C _site add -A
git -C _site commit -m "Deploy site" && git -C _site push origin gh-pages
```

Because `_site` shares your main repository's `.git` object store, you get incremental commit history on the generated HTML and assets without cloning the repo into `/tmp` or dirtying `main`. Just watch out for one detail: `_site/.git` is a tiny pointer file linking back to `.git/worktrees/_site`, so if your build script cleans the output directory beforehand, make sure it deletes `_site/*` rather than running `rm -rf _site` and wiping `.git` along with it.

In practice, `git worktree add _site gh-pages` earns its keep on small repos, workshop slide decks, and prototypes where wiring up CI is overkill, or when you want a zero-dependency local deploy script before handing automation over to GitHub Actions.


---

**Edit (2022-08-10):** GitHub shipped native GitHub Actions deployment for Pages (`actions/upload-pages-artifact` and `actions/deploy-pages`), so once a project moves onto CI you can upload `_site` directly as a build artifact and ditch the `gh-pages` branch altogether.

**Edit (2023-08-21):** For small repos where a local worktree deploy still fits best, Git 2.42 added `--orphan` directly to `git worktree add`, shrinking the first-time setup to one command: `git worktree add --orphan -b gh-pages _site`.
