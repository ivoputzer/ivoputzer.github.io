---
date: 2024-12-23
slug: synchronous-in-thread-module-hooks-in-node-with-module-registerhooks
tags: til,nodejs,javascript,esm
description: "Node v23.5.0 added module.registerHooks() for synchronous, in-thread resolve and load hooks across import and require without spinning up a loader worker."
related:
  - yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
  - explicit-resource-management-using-makes-native-c-memory-teardown-leak-proof
  - how-do-you-tdd-a-test-runner
---

# TIL: Synchronous In-Thread Module Hooks in Node With `module.registerHooks`

![A single straight crimson rail line equipped with precision brass and teal inline switchblade diverters, redirecting module blocks instantaneously without detouring to a side track.](synchronous-in-thread-module-hooks-in-node-with-module-registerhooks.webp)

Node `v23.5.0` just shipped `registerHooks()` in `node:module`, eliminating the biggest headache of custom module loaders: unlike `module.register()`, which spawns a separate worker thread and forces async IPC messaging on every module load, `registerHooks({ resolve, load })` runs synchronously right on the active thread and intercepts both ESM `import` and CommonJS `require()`.

Pass a preload file via `node --import ./hook.mjs app.mjs` to inspect or rewrite module source in memory as Node loads it:

```js
// hook.mjs
import { realpathSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { pathToFileURL } from 'node:url'

const entryUrl = pathToFileURL(realpathSync(process.argv[1])).href

registerHooks({
  load (url, context, next) {
    const result = next(url, context)
    if (url !== entryUrl) return result

    return {
      ...result,
      source: `${result.source}\nconsole.debug('[hook] loaded entry:', ${JSON.stringify(url)})\n`
    }
  }
})
```

Two details save you an hour of debugging here: wrap `process.argv[1]` in `realpathSync()` before converting it to a file URL (otherwise macOS symlinks like `/tmp` -> `/private/tmp` silently mismatch the resolved `url` inside `load`), and remember `result.source` can arrive as a `string`, `Buffer`, or `Uint8Array` depending on module format.

Think how much pipeline spaghetti we could have skipped back in the Gulp and `babel-register` days if Node had shipped synchronous, zero-worker `resolve` and `load` hooks out of the box. Every time a primitive like this lands in core, my head immediately fills up with side projects: importing `.sql` or `.proto` files straight into Node as pre-compiled functions with zero codegen watchers on disk, enforcing zero-network sandboxes in CI by intercepting `resolve` calls on untrusted dependencies, or translating custom DSLs in memory without dragging a bundler into a backend repo.


---

**Edit (2025-07-28):** That entry-file `registerHooks({ load })` append trick turned out to be the exact bridge I needed for `node --test --import yieldx/compat/to-native` in [`yieldx`](../2025/yieldx-building-an-o1-memory-test-runner-on-v8-async-generators.md), letting `node:test` discover and run pure generator test suites that never import `node:test` themselves.
