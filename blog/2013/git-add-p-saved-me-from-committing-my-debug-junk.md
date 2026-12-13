---
date: 2013-08-09
slug: git-add-p-saved-me-from-committing-my-debug-junk
tags: til,git,pairing,cli
description: "Running git add . stages leftover debug printouts alongside real changes. Use git add -p to step through hunks interactively and stage, skip, or split edits."
related:
  - surviving-starway-to-orione-vagrant-and-four-languages
  - git-bisect-run-hunts-down-regressions-automatically
  - my-first-commit-to-nodejs-core-was-a-typo-fix
---

# TIL: `git add -p` Saved Me From Committing My Debug Junk

![An overhead view of a drafting table where a clean crimson scalpel carefully separates neat teal code-block paper slips from tangled crumpled charcoal scraps, selecting only the clean hunks to place into a tidy box.](git-add-p-saved-me-from-committing-my-debug-junk.webp)

Out of habit, I used to run `git add .` before every commit, which is the fastest way to accidentally push a leftover `var_dump()` or `System.out.println()` that I dropped into a method ten minutes earlier.

Pairing today showed me `git add -p` (`--patch`). Instead of staging whole files blindly, Git walks you through every changed hunk one at a time and asks what to do with it:

```text
$ git add -p
diff --git a/src/Cart.php b/src/Cart.php
@@ -18,6 +18,8 @@ class Cart
     public function total()
     {
+        var_dump($this->items);
         return array_sum($this->prices());
     }
Stage this hunk [y,n,q,a,d,/,s,e,?]? n
```

Pressing `y` stages the hunk, `n` leaves that debug line unstaged in your working tree, and `s` splits a big hunk into smaller pieces when real code and temporary debug lines sit a few lines apart in the same file. Follow it with `git diff --staged` so you read the exact patch Git is about to record before `git commit` ever opens your editor.
