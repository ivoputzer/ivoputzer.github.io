---
date: 2018-10-16
slug: skip-the-string-calculator-kata-practice-on-real-primitives
tags: tdd,kata,nodejs,craft
description: "Why toy katas like String Calculator stall after a few runs, and how rebuilding real zero-dependency Node.js utilities in m!cro sharpens TDD and API craft."
related:
  - what-co-training-clean-code-taught-me
  - how-do-you-tdd-a-test-runner
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
---

# Skip the String Calculator Kata: Practice TDD on Real Primitives Instead

![A toy plastic abacus fading into the background while sharp, precision steel draftsman compasses and teal geometric primitives sit crisply in the foreground.](skip-the-string-calculator-kata-practice-on-real-primitives.webp)

Every developer who has spent time around eXtreme Programming or Agile workshops knows the classic kata circuit by heart. You sit down with a partner and implement FizzBuzz, Roman Numerals, the Bowling Game, or a String Calculator. Those exercises are genuinely great on your very first afternoon learning Red-Green-Refactor, because the problem stays tiny enough that you can focus purely on rhythm.

After the third or fourth run, though, toy math puzzles stop stretching how you think about software. They do not teach you about asynchronous edge cases, messy platform conventions, or how an API feels to another developer importing it for the first time.

Over the past year and a half, my answer to stale textbook katas has been [`m!cro`](https://github.com/ivoputzer/m.cro), a small collection of ES6+ Node.js modules built under strict constraints. Every module has to solve one concrete problem, stay tiny, carry zero runtime dependencies, follow [`standard`](https://standardjs.com/) formatting, and ship with 100% honest test coverage across CI.

Instead of slicing comma-separated numbers inside a String Calculator, the idea is to run your katas on the small primitives you actually reach for in real codebases: parsing CLI flags out of `process.argv` ([`m.args`](https://github.com/ivoputzer/m.args)), building function spies ([`m.spy`](https://github.com/ivoputzer/m.spy)), stripping ANSI escape codes from terminal output ([`m.noansi`](https://github.com/ivoputzer/m.noansi)), flattening nested arrays ([`m.flatten`](https://github.com/ivoputzer/m.flatten)), generating ranges ([`m.range`](https://github.com/ivoputzer/m.range)), watching file trees ([`m.watch`](https://github.com/ivoputzer/m.watch)), serving static files ([`m.static`](https://github.com/ivoputzer/m.static)), bounding async concurrency ([`m.queue`](https://github.com/ivoputzer/m.queue)), or building a tiny test runner ([`m.test`](https://github.com/ivoputzer/m.test)).

Even when a finished module weighs thirty or eighty lines of JavaScript, treating a real utility like a deliberate kata exposes messy problems no toy math puzzle ever touches. Writing `m.args` forces you to figure out how short flag clusters, `--key=value` syntax, booleans, and positional arguments behave cleanly without surprises. Writing `m.spy` forces you to think carefully about context binding, call inspection, and clean test ergonomics. Writing [`m.home`](https://github.com/ivoputzer/m.home) or `m.watch` brings you straight up against operating system quirks across Linux, macOS, and Windows.

Because each scope is still small enough to finish in an evening (or pair on with a teammate, the way [Alessio Coser](https://github.com/AlessioCoser) recently jumped in to build `m.spy` and `m.args`), you get to practice the full craft loop: API naming, edge-case testing, documentation, coverage, and publishing a clean package contract.

The point of `m!cro` is not to tell production teams to reject established libraries and hand-roll every utility from scratch. In real business software, using battle-tested tools makes complete sense. As a personal practice ground, however, rebuilding tiny slices of your daily toolkit from zero builds mechanical sympathy for the runtime you work in. You stop treating `node_modules` like a magical black box the moment you have written, tested, and broken your own small version of what lives inside it.


---

**Edit (2023-09-12):** The funniest part of the `m!cro` experiment is watching how Node.js and V8 eventually swallowed half the list straight into the runtime. `Array.prototype.flat()` arrived with Node 11 in late 2018 (making `m.flatten` redundant right away), `util.stripVTControlCharacters()` landed in Node 16.10 (`m.noansi`), `util.parseArgs()` arrived in Node 16.17 and 18.3 (`m.args`), and `node:test` alongside built-in mocking in Node 18 and 20 absorbed `m.test` and `m.spy`. Honestly, that is the happiest possible ending for a zero-dependency micro-library: the day the platform itself makes your kata obsolete.

**Edit (2026-06-15):** That itch never really went away, it just moved up a level. [`@quecto/*`](https://github.com/ivoputzer/quecto-node) is the new frontier of the exact same kata, applying strict zero-dependency security boundaries to modern ES2025+ primitives. Instead of rebuilding what Node core already solved, `@quecto/*` focuses on harder isolation and runtime-native problems: zero global state, lazy iterator and async-generator pipelines, deterministic semver tooling (currently: [`testbump`](https://github.com/ivoputzer/testbump)), and worker-isolated testing ([`@quecto/test`](https://github.com/ivoputzer/quecto-node/tree/main/packages/test)).
