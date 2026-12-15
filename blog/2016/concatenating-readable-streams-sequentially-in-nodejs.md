---
date: 2016-11-22
slug: concatenating-readable-streams-sequentially-in-nodejs
tags: til,nodejs,streams,javascript
description: "Join an ordered list of Node.js Readable streams into one output stream with PassThrough, { end: false }, and an end listener, with no extra packages."
related:
  - why-non-blocking-io-finally-clicked-for-me
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - what-a-stack-overflow-gold-badge-taught-me-about-technical-writing
urls:
  - https://stackoverflow.com/questions/16431163/concatenate-two-or-n-streams/40750995#40750995
---

# TIL: Concatenating N Readable Streams Sequentially in Node.js Without Extra Packages

![Three separate teal and charcoal fluid ribbons flowing seamlessly one after another into a single unified crimson funnel pipe with smooth unbroken laminar lines.](concatenating-readable-streams-sequentially-in-nodejs.webp)

To join an ordered array of Node.js `Readable` streams into a single output stream without buffering everything in memory or pulling in a third-party package, pipe each source into a shared `PassThrough` stream with `{ end: false }` and wait for its `end` event before piping the next one:

```javascript
const { PassThrough } = require('stream')

function concatStreams (streams) {
  const pass = new PassThrough()
  let index = 0

  function next () {
    if (index === streams.length) return pass.end()

    const current = streams[index++]
    current.once('error', err => pass.emit('error', err))
    current.once('end', next)
    current.pipe(pass, { end: false })
  }

  next()
  return pass
}
```

Two details matter here.

First, if you skip the `end` listener and call `stream.pipe(pass, { end: false })` inside a plain `for` loop, every source starts flowing at the same time. Chunks interleave, and if the last stream finishes faster than an earlier one, it closes `pass` early and triggers an `Error: write after end` on the slower source. Waiting on `once('end', next)` keeps the output strictly sequential while `.pipe()` handles backpressure for you.

Second, `.pipe()` does not forward errors from source streams to the destination. Re-emitting each source's `error` event onto `pass` keeps a failed file read or broken HTTP response from hanging the consumer or crashing the process unhandled.

I worked through the `PassThrough` and `{ end: false }` pattern while answering [an old Stack Overflow thread on concatenating N streams](https://stackoverflow.com/questions/16431163/concatenate-two-or-n-streams/40750995#40750995) tonight. Most of the older answers there reach for abandoned npm wrappers, when Node's built-in `stream` module already has every piece you need.


---

**Edit (2026-12-08):** In modern Node.js, you can drop `PassThrough` and manual event wiring altogether. `Readable.from()` paired with `flatMap()` keeps sequential order, backpressure, and error propagation in one line:

```javascript
import { Readable } from 'node:stream'

const concatStreams = streams => Readable.from(streams).flatMap(stream => stream)
```
