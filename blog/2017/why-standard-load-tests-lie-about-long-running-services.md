---
date: 2017-04-04
slug: why-standard-load-tests-lie-about-long-running-services
tags: performance,testing,microservices,nodejs
description: "Benchmarking a multi-second PDF rendering service exposed Artillery's arrivalRate >= 1 floor, leading to a 6-line patch (PR #280) for sub-1 req/s soak tests."
related:
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - why-non-blocking-io-finally-clicked-for-me
  - when-one-mysql-node-isnt-enough-aws-rds-aggregations
---

# Why Standard Load Tests Lie About Long-Running Services

![A sleek minimalist metronome ticking slowly and steadily over a long horizontal timeline, measuring deep heavy teal waves rather than rapid shallow crimson spikes.](why-standard-load-tests-lie-about-long-running-services.webp)

Most load-testing tools are built around a quiet assumption: every HTTP endpoint responds in twenty milliseconds, and real traffic starts at dozens or thousands of requests per second. That assumption holds up fine when you are benchmarking a JSON cache or a CRUD API. It falls apart the moment your service does heavy, slow work on purpose.

Over the last couple of weeks, I ran straight into that blind spot while stress-testing a microservice cluster that renders and assembles multi-page PDF documents. Depending on the payload, a single render legitimately takes several seconds and eats real memory under the hood. Before testing how the cluster autoscales across nodes, we needed an honest baseline on a single worker container: how memory behaves over twenty minutes, where latency bends upward, and at what point overlapping jobs saturate one instance.

With Artillery's defaults, expressing that single-container baseline was unexpectedly broken. Because its scheduler assumes virtual user arrivals happen at one per second or faster (`arrivalRate >= 1`), the gentlest phase you can run is already sixty heavy jobs per minute. On a single container where each PDF takes three or four seconds to render, firing a new request every second is not a baseline soak test. It is an immediate self-inflicted denial-of-service attack.

What we actually wanted to write in our test config was one arrival every four seconds (`0.25`), or one every two seconds (`0.5`), sustained over a twenty-minute window:

```yaml
config:
  target: "http://pdf-worker.local:3000"
  phases:
    - duration: 1200
      arrivalRate: 0.25
```

Digging into Artillery's `lib/dist.js`, `distribute(m, n)` assumed `m` would never sit between `0` and `1`. On March 17, I opened [issue `#279`](https://github.com/artilleryio/artillery/issues/279) and sent a six-line patch in [PR `#280`](https://github.com/artilleryio/artillery/pull/280) (`ac4304e`) to allow fractional arrival rates below `1`:

```javascript
function distribute(m, n) {
  // ...
  let result = [];

  if (m < 1) {
    result.push(m);
    for (let i = 0; i < n - 1; i++) {
      result.push(0);
    }
  } else if (m < n) {
    for (let i = 0; i < n; i++) {
      result.push(i < m ? 1 : 0);
    }
  }
  // ...
}
```

What followed was a good design debate with Artillery's maintainer, Hassy. From an API-ergonomics angle, his hesitation made sense: talking about `0.5` or `0.7` virtual users per second felt strange to him. He suggested using `arrivalCount` paired with `duration` (for example, `5` arrivals over `10` seconds) or introducing a separate `interArrivalTime` key, and ultimately decided against merging fractional `arrivalRate` values.

I pushed back because `arrivalCount` couples throughput directly to test duration. The moment you stretch a soak test from five minutes to thirty minutes, every arrival count in the file silently changes rate unless you recalculate all of them by hand. A rate is orthogonal to duration: whether `arrivalRate` is `2.5` or `0.25`, arrivals per second separates *how hard* you hit a service from *how long* you observe it.

**We agreed to disagree, which is how open source should work. Maintainers carry the long-term weight of every configuration knob they accept, and respecting that boundary beats arguing a GitHub thread into the ground.**

In our own pipeline, carrying those six lines locally (`ac4304e`) unblocked us the same afternoon and gave us clean twenty-minute memory and latency curves per container before tuning cluster autoscaling.


---

**Edit (2024-08-24):** Seven years later, in August 2024, another developer popped back into [issue `#279`](https://github.com/artilleryio/artillery/issues/279) asking for the exact same `arrivalRate < 1` support. That tiny 2017 patch got dusted off one more time.
