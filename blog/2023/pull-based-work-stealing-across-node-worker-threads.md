---
date: 2023-08-17
slug: pull-based-work-stealing-across-node-worker-threads
tags: til,nodejs,concurrency,performance
description: "Static array chunking leaves worker_threads idle when one job runs slow. Let persistent workers pull tasks over parentPort, and know when cluster fits better."
related:
  - piping-test-files-into-xargs-p-gives-you-process-isolated-parallelism
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - isolating-concurrent-console-logs-across-await-with-asynclocalstorage
---

# TIL: Pull-Based Work Stealing Across `node:worker_threads`

![Three geometric robotic arms reaching independently into a shared central tray of varied crimson and teal blocks, pulling the next piece the instant their hand is free.](pull-based-work-stealing-across-node-worker-threads.webp)

Slicing a batch of CPU-heavy tasks into static chunks upfront (`chunks[workerId]`) across `node:worker_threads` wastes cores whenever one slow job lands in a single thread's bucket while the other workers finish early and sit idle.

Instead, keep a single `index` cursor on the main thread and turn `parentPort` into a pull queue: spawn `N` persistent workers, hand each one initial task, and send `jobs[index++]` every time a worker posts back a result:

```js
import { Worker, isMainThread, parentPort } from 'node:worker_threads'

if (!isMainThread) {
  parentPort.on('message', async (job) => {
    if (job === null) process.exit(0)
    parentPort.postMessage(await runHeavyTask(job))
  })
}

export const runPool = (jobs, threads = 4) => new Promise((resolve, reject) => {
  let index = 0
  let active = Math.min(threads, jobs.length)
  if (active === 0) return resolve([])
  const results = []

  for (let i = 0; i < active; i++) {
    const worker = new Worker(new URL(import.meta.url))
    worker.on('message', (res) => {
      results.push(res)
      worker.postMessage(index < jobs.length ? jobs[index++] : null)
    })
    worker.on('error', reject)
    worker.on('exit', (code) => {
      if (code !== 0) reject(new Error(`Worker exited with ${code}`))
      else if (--active === 0) resolve(results)
    })
    worker.postMessage(jobs[index++])
  }
})
```

Digging into `worker_threads` also clarified the exact boundary against `node:cluster`:

- **`node:cluster` forks full OS processes** (separate PIDs and completely isolated memory spaces) built to **share a single TCP or HTTP listening port** across cores with hard crash isolation. Reach for `cluster` when scaling stateless network servers horizontally on one box.
- **`node:worker_threads` runs threads inside one OS process** (separate V8 isolates and event loops, while able to transfer `ArrayBuffer` ownership or share memory directly via `SharedArrayBuffer`). Reach for `worker_threads` when parallelizing CPU-bound work, parsers, or batch runners inside a single process without paying full OS fork overhead.


---

**Edit (2025-07-25):** I reused this exact `parentPort` pull loop inside [`yieldx`](../2025/yieldx-building-an-o1-memory-test-runner-on-v8-async-generators.md) (`bin/yieldx.js` and `worker.js`, swapped over to Node 22's `Promise.withResolvers()`) to balance test files across `-p N` cores.
