---
date: 2017-05-18
slug: my-first-commit-to-nodejs-core-was-a-typo-fix
tags: git,nodejs
description: "How a tiny one-word typo fix in Node.js fs.watch() docs (PR #12550, v7.10.0) broke the intimidating wall between using open source and contributing to it."
related:
  - why-standard-load-tests-lie-about-long-running-services
  - how-do-you-tdd-a-test-runner
  - fosdem-2018-brussels-notes
---

# My First Commit to Node.js Core Was a Typo Fix

![A single tiny crimson mosaic tile slotting cleanly into a massive, towering hexagonal teal and charcoal monolith, sending a subtle geometric ripple outward.](my-first-commit-to-nodejs-core-was-a-typo-fix.webp)

### ...and why you should start there too!

Most developers imagine their first contribution to a major open-source project will be something heroic: a clever optimization in the event loop, a race condition caught in C++, or a clean patch to a networking primitive. Mine was a typo fix in the documentation for `fs.watch()`.

By the spring of 2017, I had already been writing Node.js for years. I had built services with it, shipped packages to npm, and spent more evenings than I care to admit debugging callback chains. One afternoon, while digging into file-watching quirks across operating systems (anyone who has ever relied on `fs.watch()` in production knows you end up reading that page word for word), a typo in the method description jumped off the screen:

```diff
   * `recursive` {boolean} Indicates whether all subdirectories should be
-    watched, or only the current directory. The applies when a directory is
+    watched, or only the current directory. This applies when a directory is
     specified, and only on supported platforms (See [Caveats][]). default =
     `false`
```

My immediate instinct was to ignore it and move on. This was `nodejs/node`, not a weekend side project. It had hundreds of active contributors, strict subsystem commit prefixes, C++ build matrices, and core collaborators whose names I recognized from conference talks. Opening a pull request over a tiny wording mistake in the API docs felt almost embarrassing, like tapping a concert pianist on the shoulder to point out a smudge on the sheet music. Part of me worried a maintainer would close it as noise, or that I would somehow trip over the contribution rules and look careless.

I opened the pull request anyway.

Instead of blindly hitting edit in the browser, I treated the two-line change with the same respect I would give a real code patch. I read through the repository's contributing guidelines, checked how documentation commits were formatted with the `doc:` prefix, kept the change surgical, and submitted PR [`#12550`](https://github.com/nodejs/node/pull/12550).

Nobody mocked it. Nobody treated it like wasted time. A collaborator reviewed it, guided it through the landing process, and merged commit [`434873d24b`](https://github.com/nodejs/node/commit/434873d24b). A few days later, Node.js `v7.10.0` went out. Sitting right there in the official release notes, sandwiched between V8 fixes, URL spec compliance work, and new `crypto` APIs, was a single line bearing my name: `doc: fix typo in fs.watch() description`. Soon after, my name landed in the `AUTHORS` file.

That commit obviously didn't make me a Node.js core engineer, and I would never pretend it did. What it actually broke was something far more stubborn: the invisible wall between *consuming* open-source software and *participating* in it.

Before that small PR, a repository the size of Node.js felt like an intimidating black box maintained by a distant elite. Going through the full lifecycle for a trivial fix demystified the entire machine in one afternoon. You see firsthand how commit logs are enforced, how maintainers speak to contributors in review threads, how release changelogs are generated, and how seriously big projects take clarity in their documentation.

That small bit of familiarity changes how you behave months later when something *real* breaks. Instead of filing a vague "doesn't work on my machine" issue or pulling in another wrapper package to work around a quirk, you feel comfortable cloning the upstream repository, reading the source, reproducing the failure in a test, and opening a real patch.

If you have been putting off contributing to a tool you use every day because you are waiting for a grand architectural insight, stop waiting. Read the docs carefully while you work, notice one confusing sentence or broken example, follow the project's conventions to the letter, and open the pull request. Big contributions almost never start with someone trying to look smart. They start the day you realize the maintainers are just engineers on the other side of a Git repo, and that fixing one small thing is more than enough reason to knock on the door.
