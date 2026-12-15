---
date: 2025-07-24
pinned: true
slug: yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
tags: nodejs,v8,testing,performance,javascript
description: "A test runner needs no AST, only a recursive generator stream. How yieldx hit 35x-40x speedups over node:test with O(1) memory and bidirectional --import hooks."
related:
  - how-do-you-tdd-a-test-runner
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - forty-nine-lines-that-act-like-an-http-server
urls:
  - https://github.com/ivoputzer/yieldx-node
---

# `yieldx`: Building an O(1)-Memory Test Runner on V8 Async Generators

![A sleek minimalist turbine generating a continuous flat ribbon of luminous teal and crimson sparks passing through a razor-thin constant-width aperture.](yieldx-building-an-o1-memory-test-runner-on-v8-async-generators.webp)

Back in 2017, a coffee-break question from [Joe Bew](https://github.com/joebew42) pushed me to write [`m.test`](https://github.com/ivoputzer/m.test) in roughly a hundred lines of JavaScript. Revisiting that exact test-runner kata whenever a runtime evolves has stayed one of my favorite ways to separate genuine engineering constraints from habits we only repeat out of thirty years of xUnit muscle memory.

[`yieldx`](https://github.com/ivoputzer/yieldx-node) did not start out as its own project. Earlier on, I was hacking on [`@quecto/test`](https://github.com/ivoputzer/quecto-node/tree/main/packages/test), trying to build a fast, zero-dependency drop-in replacement for Node's built-in `node --test`. On the surface, that sounded sensible. Deep down, though, the execution mechanic I really wanted to explore was built entirely on native V8 Generators, and every afternoon I got stuck trying to force a lazy, pull-based generator engine behind `node:test`'s eager, push-based API.

At some point I closed my laptop, came back, and said screw the drop-in replacement.

I had maintained enough open-source tooling solo to know that baking every legacy runner convention, mock API, and compatibility quirk directly into one engine is not a one-person job. If I was going to see whether V8 generators could actually carry a real test runner, I needed to extract the mechanic into its own repository, give it a DSL shaped around generators rather than against them, and push `node:test` compatibility out to adapters at the edges.

## No AST Required: A 17-Line Recursive Core

Every mainstream JavaScript test framework, from Mocha and Jest to `node:test`, starts by building an in-memory **Abstract Syntax Tree (AST)** of your suite. When a file executes, `describe()` and `test()` push closures, subtest contexts, and `beforeEach` / `afterEach` hook arrays into a tree before a single assertion runs.

`yieldx` was born from this 17-line uncompromising thought exercise proving that a test runner does not need an AST at all; it only needs a recursive generator stream:

```js
export async function run (label, fn, concurrency = 1, indent = '') {
  if (fn?.constructor?.name.includes('Generator')) {
    console.log(`${indent}▶ ${label}`)
    const iterator = fn()
    return Promise.all(
      Array.from({ length: concurrency }, async () => {
        for await (const [l, f] of iterator) await run(l, f, concurrency, `${indent}  `)
      })
    )
  }
  try {
    await fn()
    console.log(`${indent}✔ ${label}`)
  } catch (error) {
    console.error(`${indent}✘ ${label}\n${indent}${error?.stack ?? error}`)
  }
}
```

Even after adding `skip` / `todo` flags, `AbortController` timeouts, high-resolution timings, and custom reporters in [`index.js`](https://github.com/ivoputzer/yieldx-node/blob/main/index.js), the engine never deviated from that exact loop. Instantiating `const iterator = fn()` once and draining that shared iterator across `concurrency` async loops inside `Promise.all` gives you bounded, work-stealing event-loop concurrency without a single queue class or scheduler dependency.

## De-Demonizing the Generator DSL

Let's address the elephant in the room. When you have spent years typing `describe` and `it`, seeing `export default async function * ()` at the top of a test file triggers an immediate double-take. In day-to-day use, though, a regular `yieldx` suite reads almost identically to what you already write:

```js
import assert from 'node:assert/strict'
import { test } from 'yieldx'

export default async function * () {
  yield test`math primitives`(async function * () {
    yield test`adds two integers`(() => {
      assert.equal(2 + 2, 4)
    })

    yield test`resolves async work`(async () => {
      assert.equal(await Promise.resolve(42), 42)
    })
  })
}
```

And here is the ceiling: the most complex thing you will ever run into in `yieldx` is combining `test`, `wrap`, and `fuzz` all at once:

```js
import assert from 'node:assert/strict'
import { test, wrap, fuzz } from 'yieldx'

export default async function * () {
  yield test`ledger operations`(async function * () {
    yield * wrap(
      fuzz([10, 25, 100], n => `settles ${n} cents`, async (n, { tx }) => {
        assert.equal(await tx.apply(n), n)
      }),
      async () => ({ tx: await openSandboxTx() }),
      async ({ tx }) => tx.rollback()
    )
  })
}
```

Even that nested example stops looking intimidating the moment you peek at how `test`, `wrap`, and `fuzz` are implemented and realize there is zero magic underneath.

In traditional runners, `describe`, `it`, and `beforeEach` look friendly only because they mutate hidden global state behind your back. In `yieldx`, `test` is literally a one-line tagged template that returns a plain `[label, task, options]` tuple:

```js
export const test = (str, ...args) => (task, options = {}) =>
  [String.raw({ raw: str }, ...args), task, options]
```

Once a test suite is just a stream of plain `[label, task, options]` tuples, composition stops needing framework plugins and becomes ordinary JavaScript functions:

- **Suite-level setup is just block scope:** Spin up a server at the top of `async function *`, run a `for` loop of `yield test\`...\`` assertions inside `try`, and close the server in `finally`. No floating `let server` declarations, no guessing hook execution order.
- **Per-test isolation is just `wrap()`:** Instead of registering detached `beforeEach` and `afterEach` callbacks, `wrap(tests, before, after)` pulls each tuple from an inner generator, merges fresh state into `context`, and guarantees `after()` runs inside a native `try / finally`.
- **Generative and live-stream testing become trivial:** `fuzz()` is a three-line generator yielding tuples lazily in `O(1)` memory. Better yet, you can `for await` over a live WebSocket, database cursor, or event stream and `yield` assertions in real time as packets arrive, testing infinite or time-paced streams that push-based runners cannot even start without buffering everything into memory first.

After writing two real suites with it, the mental shift clicked completely. What looked unusual on paper started feeling like every other clean DSL, and I moved my own projects onto it without friction.

## Adapters and Worker Threads Around the Edges

Because `yieldx` is still an early `0.0.0-draft.2` cut, I wanted all the practical ecosystem plumbing to live *around* the core rather than inside it: [`compat/`](https://github.com/ivoputzer/yieldx-node/tree/main/compat) for bidirectional `node:test` interoperability, and [`worker.js`](https://github.com/ivoputzer/yieldx-node/blob/main/worker.js) plus [`bin/yieldx.js`](https://github.com/ivoputzer/yieldx-node/blob/main/bin/yieldx.js) for multicore execution.

The `--import` adapters make sure adopting the generator DSL is never a one-way door:

- **`node --test --import yieldx/compat/to-native`** uses `node:module` `registerHooks({ load })` to spot when `node:test` loads a pure `yieldx` file, appends a tiny `setImmediate` bridge in memory, and pipes every yielded tuple straight into native `t.test()` subtests.
- **`yieldx` with [`compat/to-yield.js`](https://github.com/ivoputzer/yieldx-node/blob/main/compat/to-yield.js)** goes the other way, using `AsyncLocalStorage` to capture legacy `describe` / `it` blocks and compiling them back into a `yieldx` generator stream (mapping `beforeEach` / `afterEach` straight onto `wrap()`, or yielding a bare stream at full speed when a suite has no hooks).

For `-p N` multicore runs, [`bin/yieldx.js`](https://github.com/ivoputzer/yieldx-node/blob/main/bin/yieldx.js) trades 2017's `xargs -P` process-spawn overhead for a zero-dependency `node:worker_threads` pool (`node:util` `parseArgs`, `Promise.withResolvers()`, and even a recursive `function * findFiles` directory walker). Workers pull one file at a time off a shared index over `parentPort`, so one slow integration file never starves idle cores.

## Hyperfine Benchmarks Against `node --test`

To verify whether skipping AST construction and subtest IPC serialization actually compounds at scale or plateaus early, I ran Hyperfine (`v1.20.0`) benchmarks on my M4 Pro MacBook Pro (24GB) comparing `yieldx` against `node --test` across both BDD (`describe`/`it`) and flat Tape-style (`test()`) suites:

| Workload | `node --test` (BDD) | `node --test` (Tape) | `yieldx` | Speedup |
| :--- | ---: | ---: | ---: | ---: |
| **50,000 tests (`stress`, 1 core)** | `4.236 s` | `3.762 s` | `105.4 ms` | **35.7x to 40.2x** |
| **10,000 sync assertions (`unit` AST thrash)** | `716.6 ms` | `652.6 ms` | `37.6 ms` | **17.4x to 19.1x** |
| **Multicore `stress` + `unit` (`-p 4`)** | `4.620 s` | `4.353 s` | `168.4 ms` | **25.9x to 27.4x** |
| **Full mixed benchmark suite (`-p 4`)** | `4.129 s` | `3.837 s` | `1.194 s` | **3.21x to 3.46x** |
| **Async I/O multiplexing (`io`)** | `139.0 ms` | `139.8 ms` | `37.9 ms` | **3.66x to 3.69x** |
| **DB isolation (`try/finally` vs `beforeEach`)** | `67.5 ms` | `67.9 ms` | `23.6 ms` | **2.86x to 2.87x** |
| **Live 1,000-event async stream (`stream`)** | `1.296 s` | `1.298 s` | `1.209 s` | **1.07x** (`3.3x` less user CPU) |
| **CPU-bound hashing (`crypto`, 1 core)** | `911.7 ms` | `915.3 ms` | `881.7 ms` | **1.03x to 1.04x** |

The bottom two control rows keep the headline numbers honest:

- **Single-core CPU math (`crypto`):** `1.03x` (`881.7 ms` vs `911.7 ms`). When hashing saturates one thread, runner overhead vanishes into the noise; CPU-heavy suites scale via `-p N` across cores.
- **Timed live streams (`stream`):** Wall-clock time follows the stream's emission schedule (`1.21 s` vs `1.30 s`), while user CPU drops by more than two thirds (`79 ms` vs `259 ms`) and assertions fire live without stalling startup on an upfront buffer.
- **AST thrashing, I/O overlap, and scale (`unit`, `io`, `db`, `stress`):** Ten thousand synchronous assertions unroll and garbage-collect in `37.6 ms` instead of `716 ms`. Fifty thousand tests finish in `105 ms` instead of `4.2 seconds`. Overlapping 1,000 delayed 10ms I/O tasks with `-c 1000` collapses ~10 seconds of serial waiting down to ~15ms, and plain `try / finally` teardowns run nearly 3x faster than `beforeEach` hook arrays.

## Where `yieldx` Goes Next

When I first extracted that 17-line loop into [`yieldx`](https://github.com/ivoputzer/yieldx-node), I genuinely did not know whether a pure generator runner would hold up outside synthetic micro-benchmarks. Watching `0.0.0-draft.2` power real project suites, and still feel snappier than `node --test` even on small everyday repositories, answered that question fast. I cannot wait to dedicate more focused time to it: slimming down the rough adapter scaffolding at the edges and letting the core generator model shine.

If those numbers sound too good to be true, do not take my benchmark table on faith. Pick the single test file in your codebase where `yieldx` shines first, whether that is a slow parameterized matrix, a `beforeEach`-heavy integration suite, or an async event stream, rewrite just that one file as an `async function *`, and clock it yourself.


---

**Edit (2026-12-09):** While shipping v4 of [`wss`](https://www.npmjs.com/package/wss), I migrated its test suite onto `yieldx` in production, including its end-to-end RFC-6455 multi-frame WebSocket tests ([`test/e2e/multi-frame.test.js`](https://github.com/ivoputzer/wss/blob/main/test/e2e/multi-frame.test.js)). Spinning up a compressed WebSocket server at the top of an `async function *`, yielding `test\`roundtrips ${label}\`` across binary frames inside a `for` loop, and tearing both sockets down in one `finally` block confirmed the model holds up cleanly in real release work.
