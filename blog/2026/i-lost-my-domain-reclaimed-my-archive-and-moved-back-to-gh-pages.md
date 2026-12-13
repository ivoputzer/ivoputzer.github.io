---
date: 2026-12-01
slug: i-lost-my-domain-reclaimed-my-archive-and-moved-back-to-gh-pages
tags: meta,writing,markdown,github-pages
description: "After letting ivoputzer.blog expire into squatter hands, I moved back to plain Markdown on GitHub Pages and published a decade of private engineering notes."
related:
  - why-im-moving-to-malta
  - why-modern-stacks-collapse-under-their-own-weight
  - deploy-to-gh-pages-without-extra-packages-using-git-worktree
---

# I Lost My Domain, Reclaimed My Archive, and Moved Back to GitHub Pages

![A bright crimson geometric lighthouse key unlocking a weathered wooden archive chest of crisp plain-text cards, arranged neatly on a minimalist stone table.](i-lost-my-domain-reclaimed-my-archive-and-moved-back-to-gh-pages.webp)

There is a specific kind of developer embarrassment reserved for typing your own name into a browser and discovering that your old blog now belongs to a domain squatter.

That is what happened to `ivoputzer.blog`. Between leaving Claranet in late 2022, life throwing its share of curveballs outside of code, and disappearing down local-AI and systems R&D rabbit holes, a renewal notice slipped past my inbox filter. By the time I noticed, the domain was gone, parked and waiting for ransom.

Lesson one: put your critical domains on a calendar reminder and a backup card.

Lesson two, the far more important one, is that **losing a domain shouldn't mean losing your work.**

## Renting Platforms vs. Owning Plain Text

Every few years, developers get tempted by shiny publishing platforms. First it was WordPress with thirty plugins and weekly security patches. Then Medium promised built-in distribution, right up until it slapped aggressive paywalls over people's own technical tutorials. Then everyone migrated to newsletter tools, custom headless CMSs, and JavaScript-heavy blog starters that need three breaking dependency upgrades just to render a code block.

When you build your writing around rented platforms or fragile stacks, you spend half your energy maintaining the container instead of shipping the words.

Plain Markdown sitting in a Git repository, compiled to static HTML and served on GitHub Pages, has quietly outlived every single one of those trends.

* **Zero lock-in:** If GitHub vanished tomorrow, a `git clone` gives me every post, image, and timestamp intact on my laptop.
* **Zero maintenance tax:** No database migrations, no plugin CVEs, no 2MB of client-side hydration just to show prose.
* **Readable in 2050:** A `.md` file written today will still be completely legible to any human or text editor thirty years from now.

With [codin.gg](https://codin.gg), I keep coming back to the same baseline for software: keep it *Simple, Durable, and Reliable*. A static Markdown archive compiled cleanly with Eleventy and served on GitHub Pages is that exact philosophy applied to writing. When I eventually point a fresh domain at it, the DNS is just a pointer; the source of truth stays safely in Git.

## Restoring (and Actually Publishing) the Archive

Losing `ivoputzer.blog` also forced me to confront an uncomfortable habit shared by a lot of senior engineers: **doing interesting work in private and never writing it down publicly.**

Over the years, from early XPeppers onboarding study logs and tiny npm utilities to debugging production WebSockets, leaving agency life to build an independent engineering collective, and wrestling with AI workflows in 2026, most of my lessons never made it onto the old site (which only ever held one introductory post and an about page). Instead, a decade of writing sat scattered across my Notes app, half-finished Markdown drafts, private repo scratchpads, and architecture post-mortems.

So as I rebuild this space on GitHub Pages, I’m not starting with an empty folder. I went back through years of raw Notes app entries and unfinished drafts, cleaned them up, and finally published the engineering notes I should have put online at the time, dated back to when those lessons actually happened, right alongside what I am working on today.

## What Comes Next

I am writing this from Malta, entering a new chapter and pulling a decade of engineering scars, open-source lessons, and systems thinking out of private folders and into the open.

You will find essays here on why AI pulls codebases toward the average, how review queues collapse when writing code gets cheaper than reading it, why minimal stacks outlast heavy frameworks, and what actually breaks when teams confuse reckless speed with agility.

Don't trust your words to a platform whose business model might pivot next quarter, and don't trust your archive to a single forgotten DNS renewal. Keep your notes in plain text, commit them to `main`, and hit publish while the lesson is still fresh.
