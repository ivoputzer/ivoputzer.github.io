---
date: 2018-09-12
slug: why-linux-drops-burst-socket-connections-before-node-sees-them
tags: til,linux,networking,nodejs,websockets
description: "Passing backlog 2048 to server.listen() in Node does nothing while Linux clamps net.core.somaxconn to 128. Inspect listening caps with ss -lnt and sysctl."
related:
  - forty-nine-lines-that-act-like-an-http-server
  - why-standard-load-tests-lie-about-long-running-services
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
---

# TIL: Why Linux Drops Burst Socket Connections Before Node Even Sees Them (`somaxconn`)

![A burst of incoming teal geometric spheres colliding with a narrow crimson doorway threshold, with excess spheres bouncing harmlessly away before reaching the spacious chamber inside.](why-linux-drops-burst-socket-connections-before-node-sees-them.webp)

Passing a high `backlog` like `server.listen(8080, '0.0.0.0', 2048)` in Node.js does nothing if Linux is still running its default `net.core.somaxconn` ceiling of `128`. The `listen(2)` syscall silently clamps your requested backlog to `somaxconn`, and when a reconnect burst overflows that queue, the kernel drops incoming handshakes before `libuv` ever receives a socket, leaving zero errors in your Node logs while CPU sits nearly idle.

You can check the effective kernel cap on any listening port directly with `ss -lnt` (on `LISTEN` sockets, `Send-Q` prints the active backlog ceiling, while `Recv-Q` shows pending connections waiting for `accept()`):

```sh
$ ss -lnt 'sport = :8080'
State    Recv-Q   Send-Q     Local Address:Port      Peer Address:Port
LISTEN   0        128              0.0.0.0:8080           0.0.0.0:*

$ sudo sysctl -w net.core.somaxconn=2048
$ sudo sysctl -w net.ipv4.tcp_max_syn_backlog=2048
```

Restart the Node process after raising `somaxconn` because the kernel reads that ceiling only once when `listen(2)` binds the port, and remember on Docker that `net.core.somaxconn` is isolated per network namespace (`docker run --sysctl net.core.somaxconn=2048`) rather than inherited from the host.
