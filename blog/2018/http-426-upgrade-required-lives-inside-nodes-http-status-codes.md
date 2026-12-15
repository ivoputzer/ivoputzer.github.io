---
date: 2018-05-10
slug: http-426-upgrade-required-lives-inside-nodes-http-status-codes
tags: til,http,websockets,nodejs
description: "Plain HTTP requests to a WebSocket port hang without a request listener. Reply with 426 Upgrade Required using Node's built-in http.STATUS_CODES[426]."
related:
  - forty-nine-lines-that-act-like-an-http-server
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - concatenating-readable-streams-sequentially-in-nodejs
---

# TIL: HTTP `426 Upgrade Required` Lives Right Inside Node's `http.STATUS_CODES`

![A minimalist upward-pointing crimson escalator step bridging a plain flat charcoal floor up to a sleek elevated teal bidirectional tunnel.](http-426-upgrade-required-lives-inside-nodes-http-status-codes.webp)

Attach a WebSocket server to `http.createServer()` without a request listener, and any plain HTTP `GET` that hits that port without `Upgrade: websocket` (a stray `curl` check, a browser tab, or a misconfigured load-balancer health probe) hangs open until the socket times out. Returning `404` or `400` closes the socket faster, yet misleads whoever is debugging the endpoint.

RFC 7231 defines `426 Upgrade Required` for this exact case, and Node ships the standard status phrase right inside `http.STATUS_CODES[426]`:

```javascript
const { createServer, STATUS_CODES } = require('http')

const server = createServer((req, res) => {
  const body = STATUS_CODES[426]
  res.writeHead(426, {
    'Content-Length': Buffer.byteLength(body),
    'Content-Type': 'text/plain',
    'Upgrade': 'websocket'
  })
  res.end(body)
})
```

That listener never interferes with real WebSocket clients: whenever an incoming HTTP request carries an `Upgrade` header, Node's HTTP parser routes the socket straight to the `upgrade` event instead of `request`.
