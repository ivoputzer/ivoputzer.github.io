---
date: 2026-12-10
slug: yieldx
title: "yieldx"
kind: oss
org: "Open Source (@ivoputzer)"
period: "2025-07 to present"
tags: nodejs,v8,testing,performance,zero-dependencies
description: "Zero-dependency Node.js test runner built on V8 async generators with O(1) memory, lexical try/finally teardown, worker threads, and 35x-40x speedups."
urls:
  - https://github.com/ivoputzer/yieldx-node
  - https://www.npmjs.com/package/yieldx
related:
  - yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
  - how-do-you-tdd-a-test-runner
  - pull-based-work-stealing-across-node-worker-threads
  - synchronous-in-thread-module-hooks-in-node-with-module-registerhooks
---

# yieldx

A minimal, zero-dependency testing primitive and runner for Node.js built directly on native V8 asynchronous generators (`async function *`). Instead of constructing an in-memory AST of `describe`, `it`, and hook arrays upfront, suites yield plain `[label, task, options]` tuples lazily in `O(1)` memory.

Lexical `try / finally` blocks replace hidden lifecycle hook state machines, while small composable helpers (`test`, `wrap`, `fuzz`) handle suite isolation, parameterized matrices, and live async stream assertions. Around the core, `--import` adapters provide bidirectional `node:test` compatibility using `module.registerHooks` and `AsyncLocalStorage`, paired with a pull-based `node:worker_threads` pool for multicore execution.

In Hyperfine benchmarks against `node --test`, `yieldx` runs 50,000-test stress suites 35x to 40x faster and powers real production test suites such as `wss` v4's end-to-end RFC-6455 multi-frame WebSocket tests.
