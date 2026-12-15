---
date: 2024-07-18
slug: isolating-concurrent-console-logs-across-await-with-asynclocalstorage
tags: til,nodejs,javascript,concurrency
description: "A file-scoped array breaks across await when async tasks interleave. AsyncLocalStorage isolates per-task state like console.log buffers without passing context."
related:
  - how-do-you-tdd-a-test-runner
  - yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
  - pull-based-work-stealing-across-node-worker-threads
---

# TIL: Isolating Concurrent `console.log` Output Across `await` With `AsyncLocalStorage`

![Three parallel transparent glass tubes carrying distinct crimson, teal, and charcoal fluid pulses that weave over and under each other without ever mixing.](isolating-concurrent-console-logs-across-await-with-asynclocalstorage.webp)

For an embarrassing stretch of years, I scrolled right past `AsyncLocalStorage` in the Node docs because the name sounded like browser `window.localStorage`, and I could not figure out who on earth needed an asynchronous version of a 5MB key-value string store on the backend. The "Local" actually comes from *Thread-Local Storage* (`TLS` in C or `ThreadLocal` in Java), adapted for single-threaded async continuations.

If you only ever nest synchronous callbacks, you still do not need `AsyncLocalStorage` from `node:async_hooks`; a plain `stack.push()` / `stack.pop()` array scoped to your module tracks the active parent just fine. Plain arrays fall apart the instant an `await` sits in the middle of the block and two tasks run concurrently on the same event loop.

Suppose two `async` jobs run via `Promise.all()`, and deep inside third-party helpers both call `console.log()` before and after awaiting I/O. A module-level `let activeBuffer` gets overwritten mid-run as soon as Task A suspends at `await` and Task B starts, scrambling both logs together. Wrapping each task in `storage.run(buffer, fn)` lets Node snapshot and restore the exact store across every `await`, timer, and promise continuation automatically:

```js
import { AsyncLocalStorage } from 'node:async_hooks'
import { format } from 'node:util'

const logStore = new AsyncLocalStorage()
const writeStdout = process.stdout.write.bind(process.stdout)

console.log = (...args) => {
  const buffer = logStore.getStore()
  const line = `${format(...args)}\n`
  if (buffer) buffer.push(line)
  else writeStdout(line)
}

export async function runWithCapturedLogs (label, fn) {
  const lines = []
  await logStore.run(lines, fn)
  writeStdout(`--- ${label} ---\n${lines.join('')}`)
}
```

Run ten noisy `async` jobs concurrently through `runWithCapturedLogs`, and every stray `console.log` lands in its own task's buffer and flushes in one clean block at the end, without threading a logger instance through a single function argument.

Scrambled terminal logs might seem cosmetic, right until you picture the exact same race condition across concurrent handlers appending interleaved byte chunks to an output file, executing SQL queries against another request's open database transaction, or leaking one tenant's auth scope into a neighbor's background write.


---

**Edit (2025-07-26):** You can build a synchronous test AST with a plain array, so [`@quecto/test`](https://github.com/ivoputzer/quecto-node/tree/main/packages/test) did not need `AsyncLocalStorage` for its runner core; where I actually used this exact trick in `@quecto/test` was buffering `console.log` output so concurrent async tests never interleaved lines in the terminal (and later in [`yieldx`](../2025/yieldx-building-an-o1-memory-test-runner-on-v8-async-generators.md) to guard against concurrent `describe()` imports).
