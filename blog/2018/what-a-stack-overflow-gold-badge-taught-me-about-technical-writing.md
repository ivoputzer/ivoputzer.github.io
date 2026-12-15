---
date: 2018-02-19
slug: what-a-stack-overflow-gold-badge-taught-me-about-technical-writing
tags: writing,javascript,stackoverflow,craft
description: "Hitting 100 upvotes and a Great Answer gold badge on a 12-line JavaScript Stack Overflow post (#38530325) showed me why clear, edge-case-aware docs win."
related:
  - my-first-commit-to-nodejs-core-was-a-typo-fix
  - what-co-training-clean-code-taught-me
  - when-writing-code-becomes-cheaper-than-reading-it
---

# What a Twelve-Line Stack Overflow Answer Taught Me About Technical Writing

![A single gleaming geometric golden-crimson ribbon pinned cleanly onto a crisp minimalist index card with twelve neat horizontal lines of symmetry.](what-a-stack-overflow-gold-badge-taught-me-about-technical-writing.webp)

Last week, I noticed a notification on my [Stack Overflow profile](https://stackoverflow.com/u/1086697): a `Great Answer` gold badge awarded on February 12 for hitting 100 upvotes on [an old JavaScript answer from 2016](https://stackoverflow.com/questions/2332811/capitalize-words-in-string/38530325#38530325) about capitalizing words in a string.

Out of everything I have ever written online, that specific post is barely twelve lines long. It is not a deep systems breakdown or an architecture treatise. It just answers one everyday question clearly. Yet going back to read why that tiny answer kept picking up votes while much longer explanations sat buried below it reminded me of how good technical writing actually works.

Most technical answers fail in one of two ways. Either they paste a cryptic one-liner without explaining why it works (leaving the next developer to copy-paste blind), or they bury the working snippet beneath three paragraphs of history, caveats, and edge-case hedging before getting to the point.

That 2016 answer happened to hit the sweet spot almost by accident, following three simple instincts.

First, put the working answer on line one. If someone lands on a question mid-sprint, they want to see `'your string'.replace(/\b\w/g, l => l.toUpperCase())` immediately, alongside the ES5 fallback for anyone still stuck supporting older environments. Respecting the reader's time earns the right to explain the mechanics afterward.

Second, explain the mechanism in plain terms without showing off. Breaking `\b` and `\w` down into two short lines turns a magic regex into something the reader actually understands and can modify later.

Third, catch the silent trap before it hits production. In English-only examples, `\b\w` looks completely bulletproof. The moment real international names or accented characters like `'ÿöur striñg'` enter the system, `[a-zA-Z0-9]` breaks quietly. Taking thirty seconds to call out the non-ASCII edge case and offer `/(^|\s)\S/g` right beneath it (while noting why a non-capturing group isn't even needed with the `g` flag) turns a quick snippet into a complete answer someone can actually trust.

We spend a lot of time as engineers talking about clean code, yet we rarely apply the same discipline to documentation, READMEs, and pull request descriptions. Good technical writing works just like a well-designed function: give the caller what they need upfront, make the mechanics transparent, and handle the real-world boundary case before it surprises someone else in production.


---

**Edit (2026-12-07):** That single post went on past 280 upvotes and helped push my 47 old Stack Overflow answers past 4.3 million developers reached. Even in an era where most people ask an LLM instead of searching Stack Overflow, the exact same rule holds: concise answers that explicitly surface hidden edge cases (like non-ASCII inputs) still separate real engineering judgment from copy-paste luck.
