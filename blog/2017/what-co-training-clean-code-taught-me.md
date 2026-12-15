---
date: 2017-01-19
slug: what-co-training-clean-code-taught-me
tags: clean-code,refactoring,javascript,tdd,training
description: "Co-training a two-day JavaScript Clean Code workshop with Pietro Di Bello taught me how TDD frees you from upfront design stress and only sticks by practice."
related:
  - three-laws-of-tdd-and-feeling-slow-on-the-sales-kata
  - walking-into-nested-ifs-in-gilded-rose-without-breaking-anything
  - skip-the-string-calculator-kata-practice-on-real-primitives
books:
  - "9780132350884" # Clean Code - Robert C. Martin
  - "9780321146533" # Test-Driven Development: By Example - Kent Beck
---

# What Co-Training Clean Code Taught Me

![Two minimalist overlapping spotlight beams illuminating a shared whiteboard grid where tangled crimson lines untangle into clean, symmetrical teal modules.](what-co-training-clean-code-taught-me.webp)

Last month in Trento, I helped co-train a two-day *Clean Code That Works* workshop in JavaScript for an external product team alongside [Pietro Di Bello](https://github.com/xpepper). Pietro led the frontal sessions while I mostly apprenticed and worked the room during the live coding exercises. I walked away learning just as much from those two days as the participants did.

We ran the coding sessions as a ping-pong mob around one laptop plugged into the room projector, starting with the String Calculator kata using Node's `assert` and `mocha`. One person at the keyboard wrote a failing test, the next person rotated in to make it pass, and every turn ran inside a short Pomodoro timebox with one unforgiving rule: if the timer went off before we reached a green, stable commit, we had to revert back to the last good state.

For the first few rounds, almost nobody wanted to touch the keyboard. Typing JavaScript live on a wall-sized screen while your whole team watches every typo and syntax error feels awkward when you are not used to pairing. Once a few volunteers survived their turns and realized nobody was keeping score, the room opened up fast.

That revert timer exposed the exact same TDD trap that tripped me up three years ago. Left to their habits, every driver tried to do too much at once: writing too many assertions or jumping into thirty lines of code to solve half the kata in one go. When the Pomodoro rang mid-thought and wiped their uncommitted work clean, the point of Kent Beck's tiny red-green-refactor steps clicked on its own. Park extra ideas on a scratchpad to-do list, test the empty string `''` returning `0` first, get to green in two minutes, and lock in the commit before the clock catches you.

For me, the biggest lesson was simply watching Pietro run the room. Pietro is the most experienced developer I know, and every pairing session with him is a lesson in and of itself. At XPeppers I had studied these practices mostly on my own through our onboarding path and absorbed the rest by working side by side with experienced teammates, so I had never actually seen how you *teach* them to outsiders from scratch.

Pietro led with his usual calm, speaking purely from lived experience rather than reading off a deck of slides. During the mob sessions, I loved watching how he balanced letting people fail with helping them stay on track. He never rushed in to rescue someone from the revert timer, because TDD is something you learn through practice and mistakes at the keyboard, never from books and labels.

Hearing him frame TDD for beginners also unlocked something that had never fully clicked for me. Up to now, I had mostly experienced TDD at scale on payment systems, where the motivation felt obvious: when money is moving, you want your code to be safe, stable, and hard to break. Watching those smaller exercises showed me the other half of the habit. TDD is also about *not stressing over the architecture upfront*, even on small projects. You do not have to guess the right design in your head before writing line one when small, verified steps let the design emerge without fear.

At the same time, working engineers do not let you hide behind textbook slogans from *Clean Code*. When someone turns to you mid-exercise and asks how you are supposed to extract clean functions when everything mutates shared global state, or points out that product wants the feature shipped on Friday, treating clean code like interior decorating falls flat. Chopping a tangled 400-line file into twenty tiny helpers changes nothing if the hidden side effects and bad boundaries are still sitting underneath.

Apprenticing in that room opened my mind to how much gap sits between practicing a craft every day and helping someone else feel why it works. You cannot lecture someone into writing cleaner software; you just give them a safe loop, let them hit the timer a few times, and let the short feedback cycle speak for itself.
