---
date: 2013-06-21
slug: i-just-need-to-understand-what-to-do-and-code-it
tags: design,methodology,apprenticeship
description: "Quick study notes from Chapter 1 of Applying UML and Patterns on analysis versus design, and why 'just coding' only produces accidental design."
related:
  - trying-to-estimate-reading-one-chapter-with-pomodoro
  - what-puzzled-me-about-dont-look-for-things-and-singletons
---

# Study Notes: Analysis vs. Design ("Just Tell Me What to Code!")

![A split architectural blueprint transitioning smoothly from rough charcoal pencil sketches on the left into a crisp, balanced teal and crimson structural truss on the right.](i-just-need-to-understand-what-to-do-and-code-it.webp)

Quick notes answering the four onboarding questions after finishing Chapter 1 of *Applying UML and Patterns*:

* **What is analysis?** Figuring out *what* the problem actually is. What the domain looks like, what rules exist in the real world, and what the system needs to do without worrying about classes or databases yet.
* **What is design?** Deciding *how* our software will solve it: splitting responsibilities across objects and methods so they fit together cleanly.
* **What is the difference?** Investigation of requirements versus inventing a technical solution.

The last prompt asks how to reply to someone who says:

> *"I just need to understand what to do (analysis) and then do it (coding). Everything else does not matter!"*

Up until last month, that was pretty much my exact freelance PHP workflow: talk to the client, create two MySQL tables, and start typing inside whatever `.php` file was open until the page worked.

What clicked reading Larman is that you never actually skip design by "just coding." You still make design decisions on every line; you just make bad, accidental ones in a rush and dump everything into one giant file. On a tiny three-page website nobody touches again, you get away with it. As soon as requirements change or a second developer opens your code, you pay for every shortcut you didn't think through.
