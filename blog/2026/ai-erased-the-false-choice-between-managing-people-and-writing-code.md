---
date: 2026-09-10
slug: ai-erased-the-false-choice-between-managing-people-and-writing-code
tags: leadership,management,ai,career,mentoring,xp
description: "Calendar physics used to force senior engineers into hands-off management or isolated IC work. With AI handling mechanical typing, those tracks converge."
related:
  - when-writing-code-becomes-cheaper-than-reading-it
  - why-im-moving-to-malta
books:
  - "9780321934116" # Peopleware - Tom DeMarco, Timothy Lister
  - "9780321278654" # Extreme Programming Explained - Kent Beck, Cynthia Andres
---

# AI Erased the False Choice Between Managing People and Writing Code

![Two previously diverging railroad tracks curving gracefully back together into a single unified crimson and teal line leading toward a bright geometric horizon.](ai-erased-the-false-choice-between-managing-people-and-writing-code.webp)

Somewhere around year seven or eight of an engineering career, almost every company hands you the same Ultimatum Fork.

Go left onto the management track: take over 1:1s, hiring, roadmaps, and cross-team bottlenecks, and quietly accept that within eighteen months you will stop touching production code because you cannot be a blocking dependency on sprints. Or go right onto the senior individual contributor track: stay close to the architecture and runtime, and pretend team morale, fuzzy priorities, and junior growth belong strictly to somebody else's calendar.

Having lived on both sides of that fence, mentoring squads and co-managing unit operations as a Technical Principal before stepping out to build systems hands-on again, I always hated being asked to pick one half of the craft and amputate the other. I genuinely enjoy coaching engineers, unblocking delivery friction, and shaping how a team works, and I genuinely enjoy designing clean boundaries and shipping code.

For twenty years, the strongest argument *for* that strict separation was simple calendar physics. Now AI just broke the math underneath it.

## Why the Old Split Existed in the First Place

In *Peopleware*, Tom DeMarco and Timothy Lister famously explained why managers and makers run on incompatible schedules. Writing 400 lines of non-trivial production code by hand, wiring every adapter, plumbing every test fixture, and wrestling compiler or framework boilerplate used to demand uninterrupted four-hour blocks of deep focus.

If an Engineering Manager or Tech Lead only had forty-five-minute gaps between 1:1s, architecture reviews, and stakeholder calls, sitting on the critical path of feature implementation was genuinely irresponsible. Either their reviews stalled the team, or they wrote rushed code at 11 p.m. to compensate.

So the industry compromised, and gave us two familiar dysfunctions instead:

* **Hands-off managers whose technical radar slowly goes stale**, leaving them unable to tell the difference between real architectural debt and gold-plating during estimation debates.
* **Isolated staff ICs who design clever abstractions in a vacuum**, frustrated when teams misunderstand or resist patterns they never took time to pair on and teach.

## When Typing Shrinks, the Two Tracks Converge

Let's be honest about how software actually gets written in 2026: **most mechanical typing is handled by AI.**

Scaffolding test harnesses, wiring DTO transformations, drafting boilerplate CLI flags, or translating a clear interface into forty lines of implementation no longer requires locking yourself in a dark room for four straight hours. When you already know the exact invariant, boundary, and failure mode you want, producing and verifying a clean, zero-dependency patch can comfortably fit inside a focused forty-five-minute window.

Watch what happens to an experienced technical leader's leverage once raw keystroke volume stops dominating the clock. The scarce, high-value work on the engineering side and the scarce, high-value work on the leadership side collapse into the exact same loop:

- **Setting crisp system boundaries** so neither teammates nor coding agents drown the repository in accidental complexity.
- **Pairing and mentoring live**, sitting next to an engineer for forty minutes to work through a gnarly design seam instead of tossing vague advice across a status meeting.
- **Clearing organizational and cognitive bottlenecks**, making sure review queues stay small, CI feedback stays deterministic, and people feel safe simplifying ugly code.

None of this means an engineering leader should hog hero tickets or micromanage every pull request on the team. Good leadership still means multiplying the people around you so the system runs smoothly when you take two weeks off.

It simply means you no longer have to let your hands go cold to care deeply about people, and you do not have to hide from leadership responsibilities just to keep building real software. In an era where machines generate code on command, the best leaders in the room will be the ones who still know what clean primitives feel like under their own fingers.
