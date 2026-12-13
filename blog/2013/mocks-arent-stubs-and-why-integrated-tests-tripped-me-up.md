---
date: 2013-09-24
slug: mocks-arent-stubs-and-why-integrated-tests-tripped-me-up
tags: testing,tdd,apprenticeship
description: "Getting pulled in two opposite directions between J.B. Rainsberger's Integration Tests Are a Scam and Ian Cooper's warning against over-mocking."
related:
  - what-puzzled-me-about-dont-look-for-things-and-singletons
  - walking-into-nested-ifs-in-gilded-rose-without-breaking-anything
  - jerseytest-reboots-your-server-before-every-single-test
---

# Mocks, Stubs, and Getting Pulled in Two Directions at Once

![Two contrasting mechanical balance scales facing each other: one holding tightly chained interlocking gears in crimson, the other holding cleanly isolated teal puzzle pieces suspended on fine geometric lines.](mocks-arent-stubs-and-why-integrated-tests-tripped-me-up.webp)

My head is officially spinning after Section 5 of [`starway-to-orione`](https://web.archive.org/web/20130924/https://github.com/xpeppers/starway-to-orione).

First I read Martin Fowler's [*Mocks Aren't Stubs*](https://web.archive.org/web/20130924/http://martinfowler.com/articles/mocksArentStubs.html), which cleared up a vocabulary mess I have been making all summer. I kept calling every fake test object a "mock." Turns out a **stub** just returns canned answers so you can check state at the end, while a **mock** checks behavior, verifying that object A actually sent the expected message to object B.

Then I watched J.B. Rainsberger's [*Integration Tests Are a Scam*](https://web.archive.org/web/20130924/http://www.infoq.com/presentations/integration-tests-scam), and his math hit hard. As a beginner, wiring four real classes and a database together in one test always felt "more realistic" to me. Rainsberger calls those *integrated tests* and points out that if five classes each have ten branches, testing them wired together explodes into thousands of combinations, and when one fails you still don't know who broke the contract. So I thought: *okay, mock every collaborator boundary!*

Then two days later I watched Ian Cooper's [*TDD, where did it all go wrong*](https://web.archive.org/web/20130924/http://vimeo.com/68375232), where he warns that mocking internal classes left and right couples your tests straight to implementation details, so every tiny refactoring breaks ten mock expectations even though the feature still works!

Both arguments make total sense while I am watching them, and right now they feel like they are telling me opposite things. Going to bring this up in our next pairing session, because at the moment I feel like whichever way I write a test, one of those two talks would yell at me.
