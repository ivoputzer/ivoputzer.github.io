---
date: 2026-05-07
slug: explicit-resource-management-using-makes-native-c-memory-teardown-leak-proof
tags: til,javascript,nodejs,c,memory
description: "V8 sees tiny JS wrappers, not multi-gigabyte C or GPU buffers behind them. Pair [Symbol.dispose]() with ES2025 using blocks for leak-proof native teardown."
related:
  - researchers-dont-write-production-software
  - fine-tuning-a-small-local-model-beats-stuffing-ten-thousand-tokens-into-every-prompt
  - why-modern-stacks-collapse-under-their-own-weight
---

# TIL: Explicit Resource Management (`using`) Makes Native C Memory Teardown Leak-Proof in Node

![A tiny sleek crimson key floating over a massive underwater teal iceberg block, connected by a taut mechanical spring that snaps cleanly shut the moment a bracket closes.](explicit-resource-management-using-makes-native-c-memory-teardown-leak-proof.webp)

V8 garbage collection and `FinalizationRegistry` cannot reliably release native C or Metal GPU buffers allocated via Node-API: V8 only sees a tiny JavaScript wrapper on its heap, not the gigabytes of model weights or KV-cache pinned behind that raw C pointer, so it feels zero memory pressure to run a collection cycle before unified memory fills up. Manual `.dispose()` calls solve GC laziness right up until an early `return` or thrown error skips cleanup.

Implement `[Symbol.dispose]()` for synchronous `using` scopes, and `[Symbol.asyncDispose]()` for `await using` whenever async work (like waiting on a GPU command stream or worker thread) has to finish before `free()` touches the pointer:

```js
import { createRequire } from 'node:module'
const addon = createRequire(import.meta.url)('./addon.node')

export class NativeBuffer {
  #ptr

  constructor(bytes) {
    this.#ptr = addon.alloc(bytes)
  }

  [Symbol.dispose]() {
    if (this.#ptr !== null) {
      addon.free(this.#ptr)
      this.#ptr = null
    }
  }

  async [Symbol.asyncDispose]() {
    if (this.#ptr !== null) {
      // await Promise.all(... async stuff before freeing native memory ...)
      this[Symbol.dispose]()
    }
  }
}

export async function runStep() {
  using scratch = new NativeBuffer(64 * 1024 * 1024)
  await using streamBuf = new NativeBuffer(256 * 1024 * 1024)
  // Both C buffers are freed deterministically on scope exit, or when an error throws
}
```

Nulling `#ptr` makes disposal idempotent so an early manual cleanup can never double-free C memory at block exit, and lets you keep `FinalizationRegistry` strictly as a test-time alarm that logs a warning whenever a caller forgets `using` and leaks a handle.

### Testing It Locally With a Minimal C Addon

Node's ESM loader cannot `import` compiled `.node` binaries directly, which is why the snippet above (`index.mjs`) loads `./addon.node` through `createRequire`. To test the full flow locally without `node-gyp` or extra packages, put `calloc` and `free` straight into a single `<node_api.h>` file (`addon.c`):

```c
#include <node_api.h>
#include <stdint.h>
#include <stdlib.h>

static napi_value alloc_wrap(napi_env env, napi_callback_info info) {
  size_t argc = 1;
  int64_t bytes = 0;
  napi_value argv[1], external;
  napi_get_cb_info(env, info, &argc, argv, NULL, NULL);
  napi_get_value_int64(env, argv[0], &bytes);
  napi_create_external(env, calloc(1, (size_t)bytes), NULL, NULL, &external);
  return external;
}

static napi_value free_wrap(napi_env env, napi_callback_info info) {
  size_t argc = 1;
  napi_value argv[1];
  void *ptr = NULL;
  napi_get_cb_info(env, info, &argc, argv, NULL, NULL);
  napi_get_value_external(env, argv[0], &ptr);
  free(ptr);
  return NULL;
}

NAPI_MODULE_INIT() {
  napi_property_descriptor props[] = {
    {"alloc", NULL, alloc_wrap, NULL, NULL, NULL, napi_default, NULL},
    {"free", NULL, free_wrap, NULL, NULL, NULL, napi_default, NULL}
  };
  napi_define_properties(env, exports, 2, props);
  return exports;
}
```

Compile it straight to `addon.node` with `clang` (on Linux, replace `-undefined dynamic_lookup` with `-fPIC`):

```sh
NODE_INC="$(dirname "$(node -p 'process.execPath')")/../include/node"
clang -shared -undefined dynamic_lookup -I"$NODE_INC" addon.c -o addon.node
```
