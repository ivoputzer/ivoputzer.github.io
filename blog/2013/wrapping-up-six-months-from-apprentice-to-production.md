---
date: 2013-12-03
slug: wrapping-up-six-months-from-apprentice-to-production
tags: apprenticeship,xp,systems,career
description: "Six months at XPeppers: signing a full-time contract, renting an apartment in Trento, and reading Release It! right as real production traffic hits."
related:
  - hello-world-and-why-i-started-a-blog
  - goodbye-works-on-my-machine-vagrant-and-magento
books:
  - "9780321278654" # Extreme Programming Explained - Kent Beck, Cynthia Andres
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
---

# Six Months In: A Contract, an Apartment in Trento, and *Release It!*

![A brass apartment key resting beside a minimalist Alpine mountain silhouette and a glowing teal server lighthouse beacon standing steady against incoming waves.](wrapping-up-six-months-from-apprentice-to-production.webp)

Six months ago this week, I rode the morning train down from Bolzano for my very first day as an XPeppers intern, thinking I already knew how to build web apps because I could ship solo PHP sites.

A lot changed since June. In October my full-time contract got finalized, which meant I finally stopped spending two hours every single day sitting on regional trains and rented an apartment right here in Trento with [Marino](https://www.linkedin.com/in/marinomeneghel/), a classmate from our Bolzano ESF course who also landed a dev job in town. Getting those two hours of my evenings back (and living on my own schedule in a new city) feels like a massive jump in autonomy.

Work feels different now too. Back in summer, writing a failing test before touching code felt backwards, Dependency Injection looked verbose, and pairing at one desk made me sweat every time I forgot a shortcut. Now, editing untested code feels sketchy, and sitting stuck alone on a weird bug for two hours without asking a teammate to pair feels like a waste of an afternoon.

Timing-wise, reaching the final section of [`starway-to-orione`](https://web.archive.org/web/20131203/https://github.com/xpeppers/starway-to-orione) right while shipping live payment and backoffice features worked out great. Section 7 moves away from object design and points you at the stability and capacity chapters of Michael Nygard's [*Release It!*](https://web.archive.org/web/20131203/https://pragprog.com/book/mnee/release-it).

As a beginner, "done" always meant *"the page works on localhost and the tests are green."* Nygard's stories are a wake-up call: clean classes inside your IDE can still take down an entire production server the second an external HTTP gateway hangs without a socket timeout and exhausts your worker pool.

Plenty of stuff in Fowler's *Patterns of Enterprise Application Architecture* and Feathers' *Working Effectively with Legacy Code* still goes over my head on the first read, and production codebases are way messier than katas. Having two extra hours every evening off the train is definitely going to come in handy next year.
