---
date: 2018-02-08
slug: fosdem-2018-brussels-notes
tags: fosdem,opensource,javascript,iot,testing,security
description: "Back at FOSDEM in Brussels: Java testing pipelines, Terra Bruciata, Matrix, Inside Monero, IoT.js on JerryScript, and JavaScript rooms across ULB Solbosch."
related:
  - fosdem-2015-brussels-notes
  - fosdem-2020-twenty-years-of-open-source
---

# Notes From FOSDEM 2018 in Brussels

![An editorial geometric composition of lecture hall amphitheater arcs, a glowing decentralized teal mesh network, a tiny microchip, and scattered hexagonal stickers against crisp winter light.](fosdem-2018-brussels-notes.webp)

Three years after my first Brussels trip, I went back up to ULB Solbosch last weekend for [FOSDEM 2018](https://archive.fosdem.org/2018/) with a smaller crew: just me, [Christian Fei](https://github.com/christian-fei), and [Matteo Pierro](https://github.com/MatteoPierro). Moving across campus with three people instead of a big group makes room-hopping much easier when lecture halls fill up ten minutes before every slot.

My bookmarked schedule ended up pulling me across pretty different corners of the stack:

- **Testing & Software Correctness:** Saturday started in the Testing and Automation devroom (`H.2213`) with Vincent Massol's [*Advanced testing in action on a Java project*](https://archive.fosdem.org/2018/schedule/event/advanced_testing/), walking through practical Maven, Docker, and Jenkins verification pipelines, and closed over in `K.1.105` with Riccardo Bernardini's [*Terra Bruciata: where bugs cannot survive*](https://archive.fosdem.org/2018/schedule/event/terra_bruciata/), an unapologetic case for designing systems where whole categories of bugs are ruled out structurally instead of patched after the fact.
- **Decentralized Protocols & Privacy:** Sunday split naturally between Matthew Hodgson's **Matrix** sessions (federated real-time messaging and [*Open communication in WebVR with Matrix!*](https://archive.fosdem.org/2018/schedule/event/matrix_webvr/)) and a packed Janson auditorium for Howard Chu's [*Inside Monero*](https://archive.fosdem.org/2018/schedule/event/inside_monero/), peeling back CryptoNote, ring signatures, and what fungibility actually requires below the application layer.
- **JavaScript on Constrained Hardware (and Everywhere Else):** Because there was no standalone JavaScript devroom on the track list this year, catching JS sessions meant hunting across the Mozilla and [Internet of Things](https://archive.fosdem.org/2018/schedule/track/internet_of_things/) rooms. In `AW1.125`, Ziran Sun's *IoT.js: A JavaScript platform for the Internet of Things* dug into running an evented Node-like runtime in kilobytes of RAM on top of **JerryScript**. We had stayed in that room waiting for *The dark side of Internet of Things* right after, only to find out the slot was cancelled, which gave us an excuse to duck back out into the corridors and catch Linux kernel maintainer perspectives on what a year of upstream patch review and subsystem maintenance actually looks like from the inside.

Same freezing Brussels drizzle, another fresh layer of stickers on the laptop lid, and plenty of low-level rabbit holes to poke at on the flight home.
