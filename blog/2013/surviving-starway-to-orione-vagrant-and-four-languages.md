---
date: 2013-08-28
slug: surviving-starway-to-orione-vagrant-and-four-languages
tags: apprenticeship,learning,vagrant,xp
description: "Wrapping up the summer study stretch across Java, Ruby, JavaScript, and PHP before rolling onto my first real client project in September."
related:
  - hello-world-and-why-i-started-a-blog
  - three-laws-of-tdd-and-feeling-slow-on-the-sales-kata
  - goodbye-works-on-my-machine-vagrant-and-magento
books:
  - "9780321278654" # Extreme Programming Explained - Kent Beck, Cynthia Andres
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
---

# Surviving Starway to Orione: Vagrant, Git, and Four Languages at Once

![Four distinct geometric origami polyhedra in charcoal, teal, crimson, and off-white ascending a clean diagonal staircase toward a minimalist constellation of stars.](surviving-starway-to-orione-vagrant-and-four-languages.webp)

When I started commuting down to Trento back in June, I secretly hoped my previous year of freelance PHP work would give me a comfortable head start. Instead, spending the summer working through [`starway-to-orione`](https://web.archive.org/web/20130828/https://github.com/xpeppers/starway-to-orione) and its [languages](https://web.archive.org/web/20130828/https://github.com/xpeppers/starway-to-orione/blob/master/study-path/languages) and [tools](https://web.archive.org/web/20130828/https://github.com/xpeppers/starway-to-orione/blob/master/study-path/tools) paths felt like having the rug pulled out from under me every Monday morning.

It wasn't just writing tests before code. It was having almost every tool I used to lean on swapped out at the exact same time.

One week I was fighting Maven `pom.xml` files and JUnit in Java. The next week I was running RSpec and Sinatra in Ruby, wiring Jasmine specs and Express in Node.js, or checking Symfony and PHPUnit conventions in PHP. On top of that, instead of installing MAMP directly on my laptop the way I always used to, everything ran inside disposable virtual machines spun up with Vagrant and tracked cleanly in Git.

For the first month I felt ridiculously slow. Watching senior developers in the Trento office pair through a refactoring kata while calmly talking about domain names hits your ego hard when you are twenty-two and still googling why an SSH key or port forward failed inside your `Vagrantfile`. More than once on the train back to Bolzano, I wondered if it wouldn't make way more sense to just pick *one* language and get fast at it before touching three others.

Now that August is ending, though, I finally see why they push trainees across multiple stacks right away.

When you only know PHP, you mix up "how PHP does things" with "how programming works." Once you solve the exact same small kata in Java, Ruby, and JavaScript within three weeks, syntax stops feeling precious. You notice that small methods, honest naming, passing dependencies through constructors, and keeping a fast red-green loop feel almost identical underneath, whether you have static types or not.

Next week is September, which means rolling off pure onboarding exercises and joining real client delivery teams for the first time. Time to find out how much of this actually sticks when there is a real production codebase on the screen.
