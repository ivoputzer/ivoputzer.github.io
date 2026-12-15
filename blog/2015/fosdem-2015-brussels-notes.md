---
date: 2015-02-09
slug: fosdem-2015-brussels-notes
tags: fosdem,opensource,community,php,webrtc
description: "My first FOSDEM at ULB Solbosch in Brussels: a 51KB C web server, Python WebRTC signaling, the ElePHPant in the room, Delirium Café, and laptop stickers."
related:
  - fosdem-2018-brussels-notes
  - fosdem-2020-twenty-years-of-open-source
---

# Notes From FOSDEM 2015 in Brussels

![A minimalist geometric collage of a snowy Brussels university courtyard silhouette, a tiny compact teal C-engine cube, a stylized elephant outline, and scattered colorful hexagonal laptop stickers.](fosdem-2015-brussels-notes.webp)

Last weekend I flew up to Brussels with [Paolo D'Incau](https://github.com/pdincau), [Joe Bew](https://github.com/joebew42), and [Christian Fei](https://github.com/christian-fei) for my first [FOSDEM](https://archive.fosdem.org/2015/) at the ULB Solbosch campus. Nothing really prepares you for what an unconference of that size looks like in January: 531 speakers across 46 tracks, zero registration desks or corporate badge scanners, muddy paths between lecture buildings, and thousands of developers queueing in the cold outside full devrooms.

On Saturday afternoon I camped in room H.2215 (Ferrer) for a rapid-fire block of [Lightning Talks](https://archive.fosdem.org/2015/schedule/track/lightning_talks/) that jumped across four completely different worlds in an hour:

- **Steven Goodwin**, [*Ultra: Smallest. Web server. Evar.*](https://archive.fosdem.org/2015/schedule/event/ultra_web_server/): squeezing a working, all-in-memory C web server down into a 51KB binary just to prove how little machinery HTTP actually needs.
- **Sebastian Noack**, [*How adblockers work*](https://archive.fosdem.org/2015/schedule/event/how_adblockers_work/): a clean look under the hood at how browser extensions intercept network requests and hide DOM nodes without grinding page rendering to a halt.
- **DJ Adams**, [*A Whirlwind Introduction to OpenUI5*](https://archive.fosdem.org/2015/schedule/event/openui5/).
- **Tobias Nyholm**, [*All about Hack in 15 minutes*](https://archive.fosdem.org/2015/schedule/event/hack_php/): pitching gradual typing on HHVM to anyone writing PHP day to day.

Right after the Hack talk, I walked downstairs in Building H to Cornil (`H.1301`) for the Python devroom, catching Saúl Ibarra Corretgé's *Python, WebRTC and you* (wiring up peer-to-peer browser calls with Python 3 and `asyncio` signaling) back to back with Marc-André Lemburg's [*When performance matters...*](https://archive.fosdem.org/2015/schedule/event/when_performance_matters_/), before wrapping up Saturday in the [Open Media devroom](https://archive.fosdem.org/2015/schedule/track/open_media/) with Jess Portnoy and Zohar Babin's [*Harnessing FOSS in an End to End Online Video Platform*](https://archive.fosdem.org/2015/schedule/event/end_to_end_video_platform/).

Sunday pulled us back into `H.1301` for the PHP and Friends devroom, complete with the literal ElePHPant in the room. Sitting through those sessions right after Saturday's HHVM/Hack pitch made one thing clear: between Composer maturing and PHP 7 finally cleaning up engine performance, nobody in that room looks ready to abandon standard PHP anytime soon.

As good as the sessions were, the best part of the trip happened nowhere near a projector. Packing into Delirium Café in the evening, swapping war stories over Belgian beers with total strangers maintaining tools you actually require at work, and flying home with a backpack stuffed with free merch and enough stickers to tile three laptop lids left me weirdly energized for Monday morning.
