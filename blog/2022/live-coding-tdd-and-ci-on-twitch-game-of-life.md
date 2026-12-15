---
date: 2022-06-14
slug: live-coding-tdd-and-ci-on-twitch-game-of-life
tags: twitch,tdd,ci,nodejs,kata
description: "Streaming Conway's Game of Life live on Twitch showed why wiring CI and a dummy test from commit one catches Node ESM and Mocha snags before real logic."
related:
  - skip-the-string-calculator-kata-practice-on-real-primitives
  - what-co-training-clean-code-taught-me
  - how-do-you-tdd-a-test-runner
urls:
  - https://www.twitch.tv/claranet_it/clip/KitschySleepyDootPhilosoraptor-aJaLt075omkaV3sD
  - https://github.com/ivoputzer/game-of-life-kata-js
---

# Live TDD on Twitch: Why My First Dummy Test Immediately Caught a Real Bug

![A glowing minimalist checkerboard grid of Conway cellular automata squares in teal and crimson framed inside a clean broadcast viewfinder with a green-teal checkmark pulse.](live-coding-tdd-and-ci-on-twitch-game-of-life.webp)

At Claranet, producing technical content came with stepping into a Technical Principal role. Having spent time behind the scenes helping colleagues run company livestreams before, on June 10 it was finally my turn to sit in front of the camera for a single evening session on Twitch, walking through Conway's Game of Life in Node.js.

Even with a proper studio setup ready from the lakehouse, the opening minutes were still surreal. We started slightly late, and talking into an empty microphone before anyone arrives in chat feels genuinely strange. Fortunately, twenty to thirty people, mostly colleagues, quickly jumped into the stream and started firing questions and comments back onto the screen. Within minutes, the awkward monologue turned into a remote mob programming session.

Before writing any code, I spent the first stretch explaining what a kata actually is and walking through the four rules of Conway's Game of Life. From there, we jumped into bootstrapping the project from [`claranet-it/game-of-life-kata-js`](https://github.com/claranet-it/game-of-life-kata-js). Rather than diving straight into grid math, we followed the exact discipline I preach in client work and training courses: initialize the Node project, wire up GitHub Actions Continuous Integration, and get a single dummy test passing first.

That dummy test broke immediately live on stream.

I had recently updated Node.js, and when we pushed [the first dummy test commit (`ae8a74e`)](https://github.com/ivoputzer/game-of-life-kata-js/commit/ae8a74ead582ce710c33bdb71517d9cc39955069), Mocha choked on the new ES module `import` syntax. Nothing in the Game of Life code was wrong because we hadn't even written any yet. Mocha simply needed the module boundary switched from `index.js` to `index.mjs` before it would pick up the syntax cleanly.

Hitting that snag on camera turned out to be the best teaching moment of the night. When developers skip CI setup and start hacking domain logic immediately, tooling mismatches like Node ESM changes get tangled up inside half-written business rules thirty minutes later. Because we insisted on a walking skeleton and a trivial dummy test first, the environment problem surfaced immediately in isolation, took two minutes to solve, and stayed out of our way for the rest of the evening.

Once CI and Mocha turned green, the actual kata flowed calmly. Step by step, we let tests drive `load(grid)` and `countAliveNeighbors()`, committing incrementally as the core survival, overpopulation, and resurrection rules came together and refactoring `load.next` once the behavior was covered (all sitting on [`v0`](https://github.com/ivoputzer/game-of-life-kata-js/tree/v0)).

Streaming TDD to thirty peers does not require nerves of steel, and there is even a [short clip from the `claranet_it` broadcast](https://www.twitch.tv/claranet_it/clip/KitschySleepyDootPhilosoraptor-aJaLt075omkaV3sD) to prove we survived it. When your feedback loop starts with a working test runner and CI from commit one, coding in public stops feeling like walking a tightrope and starts feeling like what software engineering should always be: a calm, transparent conversation.