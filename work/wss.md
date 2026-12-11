---
date: 2026-12-09
draft: true
slug: wss
title: "wss"
kind: oss
org: "Open Source (@ivoputzer)"
period: "2014-03 to present"
tags: nodejs,websockets,minimalism,networking
description: "A 49-line Node.js wrapper over ws and http/https exposing an http.createServer API with automatic TLS detection, HTTP 426 fallback, and clean socket teardown."
urls:
  - https://github.com/ivoputzer/wss
  - https://www.npmjs.com/package/wss
related:
  - forty-nine-lines-that-act-like-an-http-server
  - http-426-upgrade-required-lives-inside-nodes-http-status-codes
  - why-linux-drops-burst-socket-connections-before-node-sees-them
  - why-modern-stacks-collapse-under-their-own-weight
---

# wss

A 49-line Node.js wrapper bridging `ws` and Node's built-in `http` and `https` modules so spinning up a production WebSocket server feels identical to calling `http.createServer`.

Passing `key` and `cert` (or `pfx`) automatically creates an `https` server, while plain HTTP requests that fail to upgrade receive a clean `426 Upgrade Required` response from `http.STATUS_CODES`. Calling `.listen()` forwards arguments straight to Node's underlying server for ports, Unix domain sockets, file descriptors, and OS `backlog` limits, and `.close()` terminates active clients cleanly during shutdown.

After running unchanged on npm for eight years from `3.3.4` with steady weekly downloads, `wss` v4 shipped in December 2026 for modern Node.js with its end-to-end RFC-6455 multi-frame suite verified on `yieldx`.
