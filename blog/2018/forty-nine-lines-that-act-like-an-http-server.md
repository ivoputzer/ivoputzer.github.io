---
date: 2018-08-29
slug: forty-nine-lines-that-act-like-an-http-server
tags: nodejs,websockets,minimalism
description: "Why ivoputzer/wss wraps ws and Node's http/https modules in 49 lines so spinning up a WebSocket server with TLS and 426 fallback feels like http.createServer."
related:
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - npm-pack-dry-run-shows-what-you-are-actually-about-to-ship-to-npm
---

# Forty-Nine Lines That Pretend to Be `http.createServer`

![A compact pocket-sized Swiss mechanical watch open to show just a handful of precision teal and crimson gears powering a full-duplex glowing bridge.](forty-nine-lines-that-act-like-an-http-server.webp)

If you read the documentation for [`wss`](https://github.com/ivoputzer/wss), you might expect a fairly serious networking library. It talks about RFC-6455 handshakes, TLS fallback, Unix domain sockets, raw file descriptor handles, IPv6 dual-stack binding, and Linux `sysctl` limits like `somaxconn` and `tcp_max_syn_backlog`.

Open [the source file](https://github.com/ivoputzer/wss/blob/edeefd1891f5d40589fcf952e79404a6e0fde844/index.js), though, and the whole package is forty-nine lines of JavaScript.

Almost nothing inside `wss` actually implements networking. Every bit of that socket machinery comes straight from Node core and `ws`. All `wss` really does is bridge the gap between them so spinning up a WebSocket server feels identical to calling `http.createServer`.

With raw `ws`, developers always end up writing the same small pile of boilerplate: spin up an HTTP or HTTPS server depending on whether TLS certificates exist, handle non-upgrade HTTP requests cleanly, attach `ws.Server`, expose `.listen()`, and remember to terminate active sockets during teardown. That friction is small, yet every project rewrites it slightly differently.

So those forty-nine lines simply standardize the glue. If you pass `key` and `cert` (or `pfx`), `wss.createServer` builds an `https` server; otherwise it creates an `http` server. Any plain HTTP request that hits it without upgrading gets a clean `426 Upgrade Required` straight out of `http.STATUS_CODES`. If you already have an HTTP server serving routes, `createServerFrom` wraps it directly. Calling `.listen()` just forwards its arguments to Node's underlying server so ports, Unix sockets, file descriptors, and OS `backlog` settings all work exactly as Node documents them, while `.close()` terminates connected clients cleanly before shutting the server down.

There is a nice lesson hidden inside a package this small. Good developer ergonomics rarely require building a giant abstraction layer. Often, the only job of a wrapper is to borrow an interface every engineer already knows by heart (like `http.createServer`), handle one annoying piece of wiring cleanly, and step completely out of the way so the platform underneath can do the real work.


---

**Edit (2025-08-29):** Seven years after publishing `3.3.4`, those forty-nine lines still pull over 400 weekly downloads on npm without a single commit since 2018. Half the secret to code that survives nearly a decade is knowing how little you actually had to write in the first place.

**Edit (2026-12-09):** I finally broke that eight-year commit streak to publish [`wss` v4](https://www.npmjs.com/package/wss) for modern Node, verifying the RFC-6455 multi-frame suite end to end on [`yieldx`](../2025/yieldx-building-an-o1-memory-test-runner-on-v8-async-generators.md). The core wrapper stayed just as small.

**Edit (2026-12-29):** That restraint lasted twenty days. In [`wss` v5](https://github.com/ivoputzer/wss/pull/8), I removed `ws` altogether and turned `wss` into a standalone, zero-dependency RFC 6455 WebSocket server on Node core. The `http.createServer` interface from 2018 stayed; the wrapper thesis did not. Full story in [*When a 49-line wrapper eats its only dependency*](../2026/when-a-forty-nine-line-wrapper-eats-its-only-dependency.md).
