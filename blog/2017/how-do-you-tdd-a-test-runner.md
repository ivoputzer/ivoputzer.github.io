---
date: 2017-07-12
slug: how-do-you-tdd-a-test-runner
tags: tdd,nodejs,testing
description: "A coffee-break question from Joe Bew turned into m.test: a 100-line Node.js test runner built around process.once('beforeExit'), assert, and Unix xargs."
related:
  - skip-the-string-calculator-kata-practice-on-real-primitives
  - yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
  - piping-test-files-into-xargs-p-gives-you-process-isolated-parallelism
---

# How Do You TDD a Test Runner?

![A minimalist Escher-inspired geometric loop where a sleek teal caliper measures an identical crimson caliper, resting beside a steaming espresso cup silhouette.](how-do-you-tdd-a-test-runner.webp)

Over a coffee in Trento recently, a colleague, [Joe Bew](https://github.com/joebew42), asked me a question that kept me up for days: if you had to write a test runner from scratch using Test-Driven Development, how would you actually test it?

Node.js has no built-in test runner right now, so most teams pull in Mocha, Jasmine, Tape, or Ava before writing a single line of application code. Of course, if you want to build a new test runner, you could install an existing framework to test it, the same way compiler authors bootstrap a new compiler with an old one. Or you could start directly with Node's `assert` module and run `node test.js` (or `node test` with a `test/index.js` entry point).

The real paradox sits underneath: how do you trust a test runner whose entire job is to verify assertions, without accidentally writing a runner that passes its own tests by mistake?

While working through that kata in [`m.test`](https://github.com/ivoputzer/m.test), I realized most of the friction comes from expecting a JavaScript test runner to do too many jobs. Popular runners drag in dozens of dependencies because they try to reinvent the operating system inside Node. They build custom file globbers, parallel worker schedulers, module-cache resetters, assertion DSLs, and complex CLI wrappers.

My breakthrough was deciding to throw all of that out. Instead of building an entire universe to manage suites, **the file itself becomes the test suite.**

If you want to run a single suite, you execute the file directly with Node (for example `node test/index.js`, or via [`bin/m.test`](https://github.com/ivoputzer/m.test/blob/613c8b91eb9d57eb9779a4472e4cdbc452e73369/bin/m.test), which simply exposes `global.test` and loads the file). If you want to run fifty suites, or run them concurrently across CPU cores, you do not build a file walker or worker pool in JavaScript. Unix solved that forty years ago: you pipe your files into `xargs`.

```sh
find test -name '*.test.js' | xargs -n 1 -P 4 bin/m.test
```

Suddenly every suite runs inside its own fresh Node process, zero shared state leaks between files, and standard tools like `node --inspect` work natively without fighting a framework CLI.

Once the runner stops pretending to be a shell script, the remaining design problem becomes astonishingly small and clear. Even after adding real-world features like `skip`, `timeout`, `beforeEach`, `afterEach`, nested test contexts, `uncaughtException` trapping, and a tree reporter with timings, the entire engine of `m.test` still fits in roughly a hundred lines of plain JavaScript.

The whole mechanism revolves around a single queue drained on Node's `beforeExit` event:

```javascript
const queue = []

exports.test = (label, fn) => queue.push({ label, fn })

process.once('beforeExit', function next (err) {
  if (err || queue.length === 0) return
  const [context, ...pending] = queue
  const done = (err) => {
    if (queue.length > 0) {
      console.log(context.label)
    } else if (err) {
      process.exitCode = 1
      console.log('\x1b[31m✘\x1b[0m %s', context.label)
    } else {
      console.log('\x1b[32m✔\x1b[0m %s', context.label)
    }
    queue.forEach((child) => Object.assign(child, { parent: context }))
    queue.push(...pending)
    next(err)
  }
  try {
    queue.length = 0
    context.fn(done)
    if (context.fn.length === 0) done(null)
  } catch (err) {
    done(err)
  }
})
```

Registering a test just pushes a label and a function onto that queue. Skipping a test swaps the function for a no-op (`Function.prototype`). Lifecycle hooks like `beforeEach` and `afterEach` do not need an elaborate state machine; they simply walk the queued tests and wrap each test function in another function. Even nested contexts fall out naturally from the same loop: right before a test function runs, the queue clears itself, captures any inner tests pushed during execution, binds them to their parent context for indented reporting, and pushes them back ahead of the remaining work.

Keeping the mental model that small does not magically erase the TDD bootstrapping paradox, though it makes it far easier to reason about. Passing assertions still prove almost nothing about a test runner. If your queue drops an async callback, forgets to trap an uncaught exception, or fails to flip `process.exitCode = 1`, a suite full of green checks can still lie and exit cleanly with zero. You end up testing the failure paths from the outside, running broken suites as separate Node processes and verifying their exit codes and output the same way `xargs` or CI will.

I am still not sure I have a clean, definitive answer to Joe's question. What the kata gave me instead was a much sharper boundary between what a tool needs to own and what the platform already solves. Rely on `assert`, let each file be a suite, let the process boundary be your sandbox, let `xargs` handle orchestration, and the rest of the runner shrinks down to something you can hold completely in your head.


---

**Edit (2026-12-02):** That offhand question stuck in my head for nearly ten years and turned into one of my favorite mechanical katas to revisit whenever runtimes evolve, mostly as a reminder of how little you actually need to write tests in any language. Later iterations include [`yieldx`](https://github.com/ivoputzer/yieldx-node), which reimagines test execution around native V8 asynchronous generators with `O(1)` memory and lexical `try / finally` teardowns instead of lifecycle hooks, and [`@quecto/test`](https://github.com/ivoputzer/quecto-node/tree/main/packages/test), a zero-dependency drop-in replacement for `node:test` using `AsyncLocalStorage` to isolate suites and logs.
