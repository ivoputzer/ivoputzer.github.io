---
date: 2019-01-18
slug: coinbase-pro-api
title: "coinbase-pro-api"
kind: oss
org: "Open Source (@ivoputzer)"
period: "2018-06 to 2019-01"
tags: nodejs,crypto,fintech,api,zero-dependencies
description: "Zero-dependency Node.js REST client for Coinbase Pro built on native modules, paired with coinbase-pro-feed for standard Readable stream WebSocket market data."
urls:
  - https://github.com/ivoputzer/coinbase-pro-api
  - https://www.npmjs.com/package/coinbase-pro-api
  - https://github.com/ivoputzer/coinbase-pro-feed
related:
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - re-serializing-parsed-json-breaks-payment-webhook-hmac-signatures
---

# coinbase-pro-api

A lean, zero-dependency Node.js client for Coinbase Pro's signed REST API, created after handing the unscoped `coinbase-pro` npm package name over to Coinbase and splitting the client cleanly into two focused modules.

Rather than wrapping exchange traffic in stateful SDK classes and third-party HTTP stacks, `coinbase-pro-api` talks directly over Node's built-in HTTPS and crypto modules with zero external runtime dependencies. Its companion package, `coinbase-pro-feed`, exposes the live WebSocket order-book feed as a standard Node `Readable` stream so consumers process market ticks without buffering giant in-memory state trees.
