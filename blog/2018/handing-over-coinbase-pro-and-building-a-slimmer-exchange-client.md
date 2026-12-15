---
date: 2018-12-18
slug: handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
tags: nodejs,fintech,crypto,api,streams
description: "When Coinbase and npm support asked for the coinbase-pro package name, I handed it over and split my zero-dependency client into REST and stream modules."
related:
  - forty-nine-lines-that-act-like-an-http-server
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - re-serializing-parsed-json-breaks-payment-webhook-hmac-signatures
---

# Handing Over `coinbase-pro` on npm (And Building a Slimmer Exchange Client Anyway)

![A heavy ornamental parcel being handed over cleanly on the left while two featherweight, razor-thin teal and crimson geometric blades glide effortlessly to the right.](handing-over-coinbase-pro-and-building-a-slimmer-exchange-client.webp)

Earlier this year, when GDAX rebranded to Coinbase Pro, there was still no official `coinbase-pro` package published on npm. Having run into performance headaches with the older official `gdax` SDK in real trading workflows, I registered `coinbase-pro` and started building a much leaner Node.js alternative in my spare time.

In mid-October, Felix Böhm (`@feedic`) from Coinbase reached out over email:

> Hi Ivo,
>
> just saw that you published a `coinbase-pro` npm package. Thanks a lot for stepping in and helping our users while there was no official release from our team!
>
> We would like to take over and issue official releases for this package. Would you be able to add my npm account `feedic` as an owner of the package?

I was buried in intense weeks at work and missed the initial thread, so three weeks later Felix looped in `support@npmjs.com` under npm's [dispute policy](https://www.npmjs.com/policies/disputes). Elizabeth from npm support jumped in politely to check on me and set a December 4 deadline for the transfer.

When I finally caught up on November 27, I had no problem handing the name over, though I did suggest that an official corporate SDK belonged under an npm organization scope (`@coinbase/...`) rather than claiming unscoped root names:

> Generally speaking, I think it would be more appropriate to create and use npm's organization feature to push official modules towards users. However, if that's not an option, I will give Felix access.

Felix replied the next evening:

> A npm org would be great to have, but has to be a concentrated effort to set up, which doesn't look like it can happen soon. As a result, we would like to claim the package name.
>
> Great to hear you're working on your own client. Feel free to ping me once it is in a good state, and we can chat about adding it to the client libraries section of our docs page.

I could not resist one dry 4:39 a.m. reply before wrapping up the handover:

> It doesn't look much of an effort to me (https://docs.npmjs.com/creating-an-org) given you already have to update some documentation, though I'm sure that statement has some deeper reasoning.

After that, I transferred `coinbase-pro` over and split my own client cleanly into [`coinbase-pro-api`](https://www.npmjs.com/package/coinbase-pro-api) for REST and [`coinbase-pro-feed`](https://www.npmjs.com/package/coinbase-pro-feed) for WebSockets.

Losing the unscoped name turned out to be the least interesting part of the project. Building a financial exchange client from scratch forced me to look at why so many official SDKs feel sluggish and fragile in production.

Most exchange wrappers ship as heavy stateful classes dragging in third-party HTTP libraries, custom promise wrappers, logging utilities, and giant in-memory abstractions. Splitting mine into two tiny packages let each one do one job and get out of the way: [`coinbase-pro-api`](https://github.com/ivoputzer/coinbase-pro-api) handles signed REST calls directly on top of Node's built-in modules with zero external runtime dependencies, while [`coinbase-pro-feed`](https://github.com/ivoputzer/coinbase-pro-feed) wraps the live WebSocket market feed in a standard Node `Readable` stream instead of holding a massive order-book state in memory whether you need it or not.

Giving up a clean npm package name stings slightly for five minutes, yet good engineering is never about owning a namespace. It is about building small, composable tools that stay transparent and reliable when real money and live order books are on the line.


---

**Edit (2020-05-20):** On May 20, 2020, I noticed Coinbase had officially deprecated [`coinbase/coinbase-pro-node`](https://github.com/coinbase/coinbase-pro-node). Taking Felix up on his old offer, I replied to our 2018 thread offering to help maintain JavaScript tooling or add `coinbase-pro-api` and `coinbase-pro-feed` to their docs:

> I saw that https://github.com/coinbase/coinbase-pro-node has been deprecated recently and I was wondering if you're looking out for someone to help you out on that. Since we last got in touch I published two lightweight nodejs client libraries to interact with both your rest API and Websocket...

Thirty seconds later, `mailer-daemon` replied instead:

```text
** Address not found **
550 5.2.1 The email account that you tried to reach is disabled.
```

People move on, and official SDKs come and go, yet lightweight stream-based primitives keep humming quietly in production.
