---
date: 2019-06-18
slug: default-function-parameters-zero-boilerplate-dependency-injection-in-js
tags: til,javascript,testing,tdd,clean-code
description: "Skip proxyquire in JS unit tests: accept external I/O as trailing ES6 default parameters so production callers stay clean and tests inject a fake directly."
related:
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - what-puzzled-me-about-dont-look-for-things-and-singletons
  - how-do-you-tdd-a-test-runner
---

# TIL: Default Function Parameters Give You Zero-Boilerplate Dependency Injection in JS

![A clean geometric cylinder with a built-in snap-in teal default plug that slides out effortlessly to accept a crimson test plug with zero extra scaffolding.](default-function-parameters-zero-boilerplate-dependency-injection-in-js.webp)

You do not need `proxyquire`, `rewire`, or module-loader hijacks just to stub `https.get` or `fetch` in JavaScript unit tests. Accept external I/O as a trailing destructured ES6 default parameter (`{ get } = https`) instead:

```javascript
const https = require('https')

function fetchTicker (productId, { get } = https) {
  return new Promise((resolve, reject) => {
    get(`https://api.pro.coinbase.com/products/${productId}/ticker`, res => {
      let raw = ''
      res.on('data', chunk => { raw += chunk })
      res.on('end', () => resolve(JSON.parse(raw)))
    }).on('error', reject)
  })
}

// Production: callers never see the second argument
fetchTicker('BTC-USD')

// Unit test: inject a stub directly
fetchTicker('BTC-USD', { get () { /* stub */ } })
```

Production code calls `fetchTicker('BTC-USD')` with zero wiring overhead, while tests pass an inline fake without touching Node's `require.cache` or coupling assertions to internal file paths.

As a bonus, if a function starts accumulating four or five injected defaults in that options object, it is an immediate hint that the function is taking on too many responsibilities.
