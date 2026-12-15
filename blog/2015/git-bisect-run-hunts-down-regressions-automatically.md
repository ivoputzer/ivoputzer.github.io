---
date: 2015-09-29
slug: git-bisect-run-hunts-down-regressions-automatically
tags: til,git,testing,cli
description: "Pass a targeted test command to git bisect run and let Git binary-search commits unattended until it prints the exact SHA that introduced the regression."
related:
  - deploy-to-gh-pages-without-extra-packages-using-git-worktree
  - walking-into-nested-ifs-in-gilded-rose-without-breaking-anything
  - three-laws-of-tdd-and-feeling-slow-on-the-sales-kata
---

# TIL: `git bisect run` Can Hunt Down a Regression Automatically

![A clean horizontal timeline of minimalist circular commit nodes being sliced cleanly in half by crimson geometric dividers until a single glowing faulty node is pinpointed in the middle.](git-bisect-run-hunts-down-regressions-automatically.webp)

Instead of checking out old commits by hand to find where a regression slipped in, hand a targeted test command to `git bisect run` and let Git binary-search the commit history unattended:

```bash
git bisect start
git bisect bad HEAD
git bisect good v1.4.0
git bisect run mvn test -Dtest=PriceCalculationTest
```

Git checks out the midpoint commit, runs your command, and reads its exit code. An exit code of `0` marks the commit `good`; anything from `1` to `127` (except `125`) marks it `bad`. Within a handful of steps (even across hundreds of commits), Git prints the exact offending SHA.

If an intermediate commit fails to compile or cannot be tested cleanly, return exit code `125` from a tiny wrapper script so Git skips it and picks a neighbor instead. Keep the test command scoped to a single failing test class rather than the entire suite so each step finishes in seconds, and run `git bisect reset` when you are done to jump back to your branch.
