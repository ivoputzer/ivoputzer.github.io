---
date: 2026-03-19
slug: why-modern-stacks-collapse-under-their-own-weight
tags: architecture,dependencies,minimalism,nodejs,craft
description: "Every npm install feels like free speed on day one until transitive CVEs and breaking upgrades stall delivery. Why minimal primitives outlast heavy stacks."
related:
  - forty-nine-lines-that-act-like-an-http-server
  - skip-the-string-calculator-kata-practice-on-real-primitives
  - ai-pulls-your-codebase-toward-the-average
books:
  - "9780201835953" # The Mythical Man-Month - Frederick P. Brooks, Jr.
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
  - "9780134494166" # Clean Architecture - Robert C. Martin
---

# Why Modern Stacks Collapse Under Their Own Weight

![A tiny sleek crimson origami paper boat gliding effortlessly past a towering, listing cargo ship overloaded with teetering stacked charcoal boxes.](why-modern-stacks-collapse-under-their-own-weight.webp)

Every greenfield project starts with an intoxicating burst of speed. You scaffold a modern meta-framework, drop in an ORM, wire up an auth SDK, pull in a state library, a validation wrapper, a UI kit, and twenty small utility packages. By Friday afternoon you have a working demo, and everyone feels unstoppable.

Eighteen months later, working inside that exact same repository feels like wading through wet concrete.

Nothing dramatic exploded, and the core business rules are still fairly straightforward. Yet half of every sprint disappears into appeasing Dependabot alerts, untangling breaking major upgrades across plugins, or writing awkward workarounds because an abstraction fights a query your customers actually need. Having spent part of the last few years rescuing neglected web platforms built this exact way, the pattern is depressingly consistent: the stack didn't collapse under the weight of the business. It collapsed under the weight of its own "time-savers".

## Easy on Day One, Expensive by Year Two

Decades ago, Fred Brooks drew a clean line in *The Mythical Man-Month* between **essential complexity** (the inherent difficulty of your domain problem) and **accidental complexity**, the extra machinery we introduce through our own tools and layers.

Modern package registries make it effortless to import accidental complexity by the hundreds of megabytes.

Rich Hickey's talk *Simple Made Easy* still offers the clearest diagnosis for why smart engineers walk straight into this trap. *Easy* means close at hand and quick to install. *Simple* means unentangled: fewer moving parts, transparent state, and minimal coupling. Running `npm install` is extraordinarily *easy*. It is almost never *simple*. You didn't eliminate complexity by importing a wrapper; you just outsourced understanding to a stranger and agreed to pay compound interest on their release schedule.

## Lessons Learned the Hard Way

I am not preaching dependency minimalism from an ivory tower; I learned it partly by getting burned on my own open-source packages.

Back in 2018 I published `wss` (`3.3.4`), a 49-line wrapper around Node's `http` server and `ws`. The code itself hasn't needed a logic change in eight years, yet in 2020 users rightly called me out on Stack Overflow because I had carelessly put `istanbul` under `optionalDependencies` (which `npm` installs by default) instead of `devDependencies` and left `ws` pinned to `^2.3.1`, dragging 47 transitive packages and a high-severity `npm audit` warning into downstream installs. Three years after that, another tiny experimental package I wrote in 2017 (`m.static`) got hit with `CVE-2023-26126`. Every package you install invites an entire tree of human mistakes, abandoned hobbies, and security advisories straight into your build pipeline.

Security and supply-chain noise are only the first bill. Heavy frameworks and ORMs also hit a brutal 80/20 ceiling: they shine on the generic 80% of problems where product demos live, while six months into production your real business lives inside the weird 20% (multi-tenant edge cases, batch aggregations, custom locking, or streaming backpressure). Suddenly you spend three days fighting an ORM's query builder to emit ten lines of SQL you could have written and indexed cleanly in minutes.

Over time, leaning on stacked framework DSLs quietly erodes team skill too. Engineers stop sharpening durable fundamentals like HTTP semantics, SQL query plans, OS sockets, streams, and standard-library primitives, and instead spend their careers memorizing version-specific framework magic with a 24-month shelf life.

## The Art of Choosing What Not to Import

None of this justifies reckless "Not Invented Here" syndrome. Hand-rolling your own cryptography, TLS stack, database engine, or HTML sanitizer is irresponsible. Battle-tested libraries exist for unforgiving domains where edge cases bite hard.

The craft lies in noticing how much modern runtimes already give you for free. Dan McKinley's *Choose Boring Technology* framed architectural novelty as a tiny budget of **Innovation Tokens**, and Rob Pike put it even more bluntly in his Go Proverbs: **"A little copying is better than a little dependency."**

In 2026, Node.js ships `fetch`, `AbortSignal.timeout`, Web Streams, `util.parseArgs`, `AsyncLocalStorage`, `crypto`, and `node:test` right out of the box. Before pulling in a 50KB HTTP client wrapper with interceptor plugins and six transitive packages just to get retries and timeouts, look at what native JavaScript actually looks like:

```js
export async function fetchJson(url, { retries = 2, timeoutMs = 3000, ...options } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) })
      if (!res.ok && (res.status < 500 || attempt >= retries)) {
        throw new Error(`HTTP ${res.status} from ${url}`)
      }
      if (res.ok) return await res.json()
    } catch (err) {
      if (attempt >= retries) throw err
    }
    await new Promise(r => setTimeout(r, 200 * 2 ** attempt))
  }
}
```

Fourteen lines. Zero transitive dependencies, zero supply-chain CVEs, zero breaking major upgrades next spring, and zero mystery when an upstream service stalls at 2 a.m. Any engineer on your team can read the whole function in twenty seconds, step through it in a debugger, or delete it when requirements change. As Andrew Hunt and David Thomas warn in *The Pragmatic Programmer*, relying on opaque third-party code you never read is programming by coincidence; and as Robert C. Martin argues in *Clean Architecture*, external libraries belong at arm's length as swappable details, never welded into core domain logic.

## Travel Light

Large corporations can sometimes hide heavy dependency trees behind dedicated platform squads whose full-time job is chasing migrations and security patches. Small teams do not have that luxury, which makes restraint their biggest competitive advantage.

Speed in week one is easy to fake by stacking third-party abstractions. **Sustained speed in year three belongs to the teams carrying the least dead weight.**
