---
date: 2017-04-06
slug: why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
tags: nodejs,concurrency,architecture
description: "Unbounded PDF generation jobs crashed our Node containers with OOM errors. Building m.queue in 64 lines with Object.create and setImmediate kept memory flat."
related:
  - why-standard-load-tests-lie-about-long-running-services
  - why-non-blocking-io-finally-clicked-for-me
  - forty-nine-lines-that-act-like-an-http-server
---

# Why I Built a 60-Line Queue Instead of Giving Node More RAM

![A calm narrow crimson sluice gate metering a torrent of geometric paper sheets into a steady, flat, single-file stream through a compact teal memory vessel.](why-i-built-a-60-line-queue-instead-of-giving-node-more-ram.webp)

Node.js makes concurrency feel effortless right up until you ask it to run work that actually consumes memory. A few weeks ago, I was working on a containerized microservice using Electron under the hood to run long-running PDF generation jobs on demand. In isolation, rendering a single document worked without a hitch. Under real traffic, Node's default instinct to run every asynchronous operation at once turned fatal: firing dozens of heavy render jobs into Electron simultaneously choked the process, blew straight past our container limits, and triggered Out-Of-Memory crashes.

The tempting fix in that situation is to throw more RAM at the container and move on. To me, that gets the architecture completely backwards. I would much rather keep each microservice small and predictable, and scale horizontally when traffic grows, than nurse an oversized Node and Electron container whose memory footprint spikes wildly whenever a burst of requests arrives. What the service actually needed was a simple guardrail: a strict cap on how many incoming jobs run at once.

`Promise.all` offers no backpressure at all; it fires everything immediately and hopes the machine survives. At the same time, pulling in a big utility library like `async` just to get a bounded queue felt heavy for a single microservice concern. So I wrote [`m.queue`](https://github.com/ivoputzer/m.queue), a zero-dependency async queue whose entire implementation fits in roughly sixty lines inside [`index.js`](https://github.com/ivoputzer/m.queue/blob/master/index.js):

```javascript
exports.async = (consumer, concurrency = 1) => {
  return Object.create(Array.prototype, {
    jobs: { value: 0, writable: true },
    idle: { get () { return this.length + this.jobs === 0 } },
    push: {
      value (...args) {
        Array.prototype.push.call(this, args)
        setImmediate(tick, this)
        return this
      }
    }
    // ... unshift, pause, resume
  })

  function tick (queue) {
    while (!queue.paused && queue.jobs < concurrency && queue.length) {
      const [args, fn] = next(queue.shift())
      consumer(...args, (...callbackArgs) => {
        queue.jobs--
        tick(queue)
        fn(...callbackArgs)
      })
      queue.jobs++
    }
    function next (args) {
      return args[args.length - 1] instanceof Function
        ? [args, args.pop()]
        : [args, Function.prototype]
    }
  }
}
```

Because this is 2017 and ES6 `class` syntax is still unreliable to depend on across older Node and Electron targets without a transpiler, especially if you want to extend built-in types like `Array`, I skipped `class` completely. Instead, `m.queue` uses `Object.create(Array.prototype)` so every queue natively inherits `.length`, `.shift()`, and `.pop()`, while overriding `push` and `unshift` to wake up the worker loop.

Scheduling execution with `setImmediate` rather than running tasks synchronously inside `push` quietly solves two subtle edge cases as well. First, you can enqueue a whole batch of items, or call `pause()`, within the same turn of the event loop before a single worker starts. Second, draining hundreds of queued jobs never piles recursive frames onto the call stack.

In day-to-day use, wrapping a worker with `queue.async(worker, 4)` caps a container at four concurrent jobs so memory stays flat under heavy spikes, while `queue.sequence(worker)` forces strict serial execution (`concurrency = 1`) whenever Electron page work needs to drain one document at a time without choking the renderer. Alongside `pause`, `resume`, and an `idle` flag, that is enough to keep a single process honest without introducing Redis, RabbitMQ, or an external job broker just to protect local memory.
