---
date: 2026-11-26
slug: why-im-moving-to-malta
tags: malta,career,codingg,ai,crypto,nodejs
description: "After four independent years building codin.gg, local MLX bindings, and solar battery tools, why I am relocating to Malta in 2027 and joining a team again."
related:
  - why-i-left-a-scaling-company-to-build-codin-gg
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - researchers-dont-write-production-software
  - why-modern-stacks-collapse-under-their-own-weight
---

# Why I'm Moving to Malta (And What Kind of Engineering Problems I Want to Solve Next)

![Minimalist geometric silhouettes of Alpine mountain peaks transitioning seamlessly across a calm teal Mediterranean horizon into warm limestone Maltese coastal arches under a crimson sun.](why-im-moving-to-malta.webp)

Growing up in Northern Italy speaking Italian, German, and English, your career map usually comes with one default arrow pointing north. Sooner or later, people expect you to pack for Munich, Zurich, or Vienna.

Instead, I flew south to Malta from October 7 to 24 for a two-week reset. After spending the previous stretch tucked away in Piovere and Tignale, quiet cliffside villages perched high above Lake Garda, I wanted a real change of air and an honest vibe check on where to build the next chapter of my life.

Somewhere between Gozo's quiet, rugged coastline and the buzz and vibrancy around Valletta, the Three Cities, and Sliema, the island got under my skin. Two weeks did not feel like enough. So on November 23 I flew right back down for a full month (staying through December 23) to experience everyday life here properly, with the goal of making Malta home permanently in 2027.

After four years out on my own, I am also ready to plug back into a full-time team and build something substantial with peers again.

## Four Years Outside the Org Chart

Before stepping out on my own in late 2022, I spent nearly a decade growing from an apprentice developer into a Technical Principal and trainer across XPeppers and Claranet, shipping Java payment gateways, high-traffic booking APIs, and monolith migrations until the endless meetings and agency grind finally wore me thin. I left to start [codin.gg](https://codin.gg) and explore what a small engineering collective could look like without corporate overhead or locking people into work they hate.

If I am being completely candid, the four years that followed were not some non-stop LinkedIn highlight reel. Life outside of software threw a steady string of heavy personal losses and curveballs my way, and for a stretch I needed room to breathe far more than I needed another packed corporate calendar.

Instead of rushing straight back onto an org chart, I travelled a bit, spent time in Tenerife, and took on selective client work. Most of that paid work was unglamorous rescue engineering: reviving neglected web platforms, untangling aging frameworks, and stabilizing old systems that needed steady hands rather than shiny rewrites.

In the quiet stretches in between, I poured my energy into R&D and systems rabbit holes I never had room for during a decade of full-time delivery.

## Where My Curiosity Went When Nobody Was Timing the Sprint

Most of my experiments over the last few years still sit in private folders, born purely out of scratching my own itches and refusing to depend on opaque vendor black boxes.

### 1. Local AI Without Vendor Lock-In (`mlx-node`)
Watching almost every team wire critical product flows straight into hosted LLM APIs still makes me uneasy. Very few people ask what happens to their margins or availability if token prices jump, policies shift, or an upstream endpoint disappears overnight.

Trying to run models locally from Node.js pulled me down a deep rabbit hole. I started with HTTP harnesses around OpenAI-compatible endpoints and LM Studio, moved to `lmstudio.js`, and briefly suffered through `child_process.spawn` bridges into Python scripts (never again). Eventually I contributed upstream to the Rust-based [`mlx-node`](https://github.com/mlx-node/mlx-node) organization, before asking myself a stubborn question: *why not write a direct C Node-API bridge straight to Apple's `mlx-swift` so local inference installs cleanly with zero dependencies?*

That experiment became my own [`mlx-node`](https://github.com/ivoputzer/mlx-node) proof of concept, complete with streaming tool calls and explicit resource teardown (`using`). The PoC itself worked great, and it also taught me a humbling solo-maintainer lesson: native ML frameworks move fast enough that keeping low-level bindings in sync is easily a full-time team sport.

### 2. Reverse-Engineering My Own Solar Batteries (Protocols and Crypto)
My obsession with wire protocols started years ago when I ended up [handing over `coinbase-pro` on npm and building a slimmer exchange client](../2018/handing-over-coinbase-pro-and-building-a-slimmer-exchange-client.md) alongside lightweight WebSocket servers. Even after shifting regulations eventually turned active crypto trading itself into more of an accountant's chore than an engineering puzzle, that curiosity about what moves over the wire never faded, and it spilled straight into my house. After installing solar panels and EcoFlow battery units at home, I hated having my own energy telemetry locked behind a third-party cloud.

So I built a transparent proxy to intercept and speak the devices' internal wire protocols directly into my local Home Assistant dashboards: raw TCP on older Delta Pro units, MQTT over Protobuf on Delta Pro 3 and PowerStream hardware, and digging down into firmware certificate-pinning quirks on newer STREAM devices just to keep local control alive.

### 3. Rethinking Everyday Primitives (`yieldx`, `quecto`, `testbump`)
Whenever 500MB `node_modules` trees annoyed me enough, I went back to rebuilding daily developer tools on raw runtime primitives:
* **[yieldx](https://github.com/ivoputzer/yieldx-node):** A zero-dependency test runner built on native V8 Asynchronous Generators (`async function*`). Pull-based execution keeps memory at `O(1)`, plain `try / finally` blocks replace lifecycle hook state machines, and benchmarks run roughly 35x faster than `node --test`.
* **[testbump](https://github.com/ivoputzer/testbump):** Deterministic CI release tooling that calculates SemVer bumps automatically by running your *old* release's unmodified test suite against your *new* code.
* **[quecto](https://github.com/ivoputzer/quecto-node) (`@quecto/*`):** A return to flat, zero-dependency Node.js primitives with zero global state, which is also where `testbump` will eventually live once its contract mechanics settle.

## What I Want to Build Next in Malta

Initially, Malta caught my eye because of its concentration of crypto exchanges and Web3 infrastructure teams. I still love that domain and would happily jump back into crypto engineering, though spending time on the island broadened my view considerably. Between payments, FinTech, high-concurrency real-time platforms, and pragmatic production AI, there is no shortage of serious technical problems here.

I do not care much about chasing specific job titles. What I care about is working on an interesting challenge where technical depth actually matters, alongside people who take pride in what they ship.

I also refuse the old cliché that you must choose between leading people and touching technology. I genuinely enjoy mentoring engineers, untangling team bottlenecks, and managing delivery, and I enjoy designing architectures and building software hands-on. One does not exclude the other, especially in 2026 when AI writes most of the mechanical code anyway. The hard part left is system judgment, clean boundaries, deterministic verification, and helping a team move without fear.

If you are building something ambitious in Malta and have a gnarly engineering or team challenge on your roadmap for 2027, reach out. I am on the island through December 23, and I would love to grab a coffee by the water and talk.
