---
date: 2026-05-28
slug: quecto
title: "@quecto"
kind: oss
org: "Open Source (@ivoputzer)"
period: "2025-07 to present"
tags: nodejs,javascript,minimalism,zero-dependencies
description: "Collection of flat, zero-dependency Node.js primitives with zero global state, including @quecto/test using AsyncLocalStorage for isolated suites and logs."
urls:
  - https://github.com/ivoputzer/quecto-node
related:
  - isolating-concurrent-console-logs-across-await-with-asynclocalstorage
  - yieldx-building-an-o1-memory-test-runner-on-v8-async-generators
  - why-modern-stacks-collapse-under-their-own-weight
  - why-im-moving-to-malta
---

# @quecto

A modern monorepo of flat, zero-dependency Node.js primitives built around strict module boundaries, explicit inputs, and zero hidden global state. Continuing the minimalist craft started years earlier with `m!cro`, `@quecto` strips everyday utilities down to small, auditable modules that rely directly on modern Node built-ins.

The suite includes `@quecto/test`, a zero-dependency drop-in replacement for `node:test` using `AsyncLocalStorage` to isolate concurrent suites and console output, and serves as the incubator where the generator mechanics behind `yieldx` first took shape. Every package ships through automated CI checks enforcing zero runtime dependencies, tarball payload drift checks, and OIDC provenance.
