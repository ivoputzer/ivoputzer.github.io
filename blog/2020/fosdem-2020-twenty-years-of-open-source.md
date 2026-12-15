---
date: 2020-02-10
slug: fosdem-2020-twenty-years-of-open-source
tags: fosdem,opensource,javascript,nodejs,networking,community
description: "FOSDEM's 20th anniversary in Brussels: HTTP/3, Tor, WebThings, and the JavaScript devroom before getting knocked out sick, plus the annual sticker heist."
related:
  - fosdem-2018-brussels-notes
  - fosdem-2015-brussels-notes
---

# Notes From FOSDEM 2020: Twenty Years of Open Source in Brussels

![High-contrast linocut scene of a snow-dusted modernist Brussels university lecture hall silhouetted on the left behind crisp parallel teal packet arcs sweeping across the winter sky and a subtle layered teal onion emblem, leading to a half-unzipped charcoal canvas backpack in the right foreground overflowing with bold crimson and teal hexagonal and triangular laptop stickers.](fosdem-2020-twenty-years-of-open-source.webp)

After trips in 2015 and 2018, going back to ULB Solbosch for [FOSDEM's 20th-anniversary edition](https://archive.fosdem.org/2020/) felt noticeably different. On paper the conference had ballooned to 841 speakers across 71 tracks, while for us it felt much closer to a friends' reunion than a company outing. Our original team had scattered across different companies and cities over the years, so meeting up in Brussels with [Davide Bontempelli](https://github.com/ilbonte), [Christian Fei](https://github.com/christian-fei), [Alessio Coser](https://github.com/AlessioCoser), [Marco Dallagiacoma](https://github.com/dallagi), and [Matteo Pierro](https://github.com/MatteoPierro) (who was already up there) meant skipping the usual Delirium Café crush for another bar where we could actually hear each other talk.

I ended up coming down sick mid-event and had to skip a day and head back to the hotel early, which cut my schedule in half. Between the rooms I did manage to squeeze into, a few clear threads stuck with me:

- **Main Track in Janson (`HTTP/3` and Tor):** Daniel Stenberg's [*HTTP/3 for everyone*](https://archive.fosdem.org/2020/schedule/event/http3/) gave a sharp breakdown of why moving HTTP off TCP onto QUIC over UDP finally kills transport-level head-of-line blocking, along with all the middlebox and enterprise UDP firewall headaches standing in the way. Right after him, Pili Guerra's [*State of the Onion*](https://archive.fosdem.org/2020/schedule/event/state_of_the_onion/) walked through where the Tor network is heading on censorship circumvention and onion services.
- **Local-First IoT (`UD2.218A`):** [*How to build Webthings?*](https://archive.fosdem.org/2020/schedule/event/how_to_build_webthings/) showed Mozilla's WebThings gateway exposing smart-home devices over standard web protocols locally instead of routing every sensor reading through a vendor's cloud.
- **JavaScript Devroom (`H.1302`):** Most of my remaining energy went into the [JavaScript track](https://archive.fosdem.org/2020/schedule/track/javascript/). The lightning talks bounced quickly across Flutter and React Native, Dexter, and Svelte (compiling the framework away at build time instead of shipping a heavy runtime virtual-DOM differ still looks like the cleanest bet in frontend right now). Staying in `H.1302` through the afternoon covered Geertjan Wielenga's *2nd Generation JavaScript Frameworks & Libraries: Beyond Angular, React, and Vue!*, WebAssembly and AssemblyScript sessions pushing near-native modules into JS workflows, Ludovic Gasc's *State of Node.js Core*, and Kirill Kolyaskin's *Serverless.com framework: Doing serverless in the open source way*.

Losing half the weekend to a hotel bed was frustrating, though I clearly recovered just enough hallway time to fly home with the obligatory FOSDEM sticker heist stuffed into my backpack.
