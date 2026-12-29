---
date: 2026-12-29
slug: when-a-forty-nine-line-wrapper-eats-its-only-dependency
tags: nodejs,websockets,protocols,javascript
description: "For eight years, wss was 49 lines of glue around ws. Twenty days after cutting v4, I deleted its only dependency and built an RFC 6455 server on Node core."
related:
  - forty-nine-lines-that-act-like-an-http-server
  - yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
urls:
  - https://github.com/ivoputzer/wss
  - https://github.com/ivoputzer/wss/pull/8
  - https://www.npmjs.com/package/wss
---

# When a 49-line wrapper eats its only dependency

![The familiar outer casing of a compact Swiss pocket mechanism resting open on a drafting table, its single bulky external module set aside while a self-contained movement of crisp teal and crimson gears locks cleanly into the original charcoal shell.](when-a-forty-nine-line-wrapper-eats-its-only-dependency.webp)

Back in 2018, I wrote [a short ode to restraint](../2018/forty-nine-lines-that-act-like-an-http-server.md) about [`wss`](https://www.npmjs.com/package/wss). At the time, the entire package was forty-nine lines of JavaScript. None of it did real networking: my code checked your options for TLS credentials, picked `http` or `https`, returned `426 Upgrade Required` on plain HTTP requests, and handed the upgraded socket straight to `ws`.

For eight years I did not push a single commit while `wss` collected a few hundred downloads a week on npm. Earlier this month I finally dusted the repo off for `v4`, updated the runtime baseline, and added a smug two-sentence postscript to the 2018 post bragging that the core wrapper had stayed just as small.

Twenty days later, I merged [PR #8](https://github.com/ivoputzer/wss/pull/8) and shipped `wss@5.0.0` without `ws` in `package.json` at all.

## Why I dropped `ws` after twelve years

Nothing is wrong with `ws`. It remains one of the most dependable packages in the Node ecosystem. When I started `wss` in 2014, wrapping `ws` was the obvious call: Node core handed you raw `Upgrade` sockets and `Buffer` slices, while everything above TCP (`Sec-WebSocket-Accept` handshakes, frame masking, fragmentation, interleaved control frames, UTF-8 validation, and close codes) meant maintaining finicky binary plumbing.

Two things shifted that math by late 2026. First, Node `>= 22` now ships a built-in global `WebSocket` client, fast typed-array views, and stateful `{ fatal: true }` `TextDecoder` streams in V8, which made half of a client-and-server library redundant for server-only workloads. Second, I had spent the past few months writing raw UDP, DTLS, SCTP, and SSH wire codecs from scratch with zero dependencies. Keeping an external dependency inside `wss` just to parse a two-to-fourteen-byte RFC 6455 frame header started nagging at me.

## Keeping the 2018 shell, replacing the engine

The one thing my 2018 self got right was the public API. Spinning up a WebSocket server in Node still looks just like calling `http.createServer`:

```js
import { createServer } from 'wss'

createServer((ws) => {
  ws.send('welcome!')
  ws.on('message', (data) => ws.send(data))
}).listen(8080)
```

Pass `cert` and `key` and you get TLS; leave them out and plain HTTP requests still get a clean `426 Upgrade Required`. If you already have an HTTP server handling routes, `createServerFrom` wraps it directly, `.listen()` forwards ports or Unix sockets straight to Node, and `.close()` drains active clients before shutting down.

The fun surprise was how small the whole replacement stayed. Skipping `permessage-deflate` compression and leaning directly on Node's built-in `crypto`, `Uint32Array`, and streaming `TextDecoder` meant the entire RFC 6455 server fit in just under 1k lines of JavaScript with zero runtime dependencies. Upgrade handshakes, masked frame decoding, fragmented UTF-8 checks, `Ping` / `Pong` / `Close` control frames, and pre-framed broadcasts all sit inside `src/` now, verified end to end against [`yieldx`](../2025/yieldx-building-an-o1-memory-test-runner-on-v8-async-generators.md) fuzzers and headless Chromium.

## What actually aged well

Re-reading that 2018 article today, one part held up better than the wrapper thesis. Interfaces outlive implementations. Modeling `wss` on `http.createServer` eight years ago meant I could swap out the entire networking engine underneath `v5` without breaking the reason I published the package in the first place.

Forty-nine lines of glue was a good stopping point for eight years. Then `PR #8` sat open in a tab for a couple of weeks, and today it was cold outside, so I polished it up and hit merge.
