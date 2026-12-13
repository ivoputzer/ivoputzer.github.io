---
date: 2013-10-22
slug: hexagonal-architecture-keeping-the-framework-out-of-the-middle
tags: architecture,clean-code,hexagonal
description: "Reading Alistair Cockburn's Hexagonal Architecture while working inside real web frameworks, and realizing the database belongs on the outside edge too."
related:
  - wait-why-put-a-nodejs-proxy-in-front-of-a-java-api
  - what-puzzled-me-about-dont-look-for-things-and-singletons
books:
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
---

# Hexagonal Architecture: Pushing the Database to the Edge

![A bold luminous crimson hexagon floating cleanly at the center, surrounded by detached modular teal plugs and cylindrical database icons orbiting on the outer perimeter with crisp geometric connector ports.](hexagonal-architecture-keeping-the-framework-out-of-the-middle.webp)

Moving from my older freelance WordPress and Joomla projects into a Java REST backend, a Node.js web app, and Magento over the past few weeks showed me how fast frameworks and CMSs try to eat your entire codebase.

In almost every PHP or Java tutorial online, the framework sits right in the middle of everything. Controllers talk straight to ORM models or global helpers, framework hooks sit inside business calculations, and half your logic cannot run without booting a full web server and a MySQL instance.

Reading Alistair Cockburn's [*Hexagonal Architecture*](https://web.archive.org/web/20131022/http://alistair.cockburn.us/Hexagonal+architecture) (Ports and Adapters) alongside Matteo Vaccari's [notes on it](https://web.archive.org/web/20131022/http://matteo.vaccari.name/blog/the-hexagonal-architecture) in Section 6 of [`starway-to-orione`](https://web.archive.org/web/20131022/https://github.com/xpeppers/starway-to-orione) completely flipped the diagram I usually carry in my head.

Instead of stacking layers on top of a database at the bottom (Database -> Model -> Controller -> View), Cockburn draws your actual domain logic in the center and pushes *everything* technical out to the edges behind interfaces: HTTP routes, HTML templates, payment gateways, cron scripts, unit tests, and even MySQL itself.

Realizing that **the database belongs on the outside just like the web UI** caught me off guard. Ever since I started building websites, step one of every project was opening phpMyAdmin or writing `CREATE TABLE` statements and building upward from the schema. Treating storage as just another adapter plugging into a repository port means your business rules can run against a plain in-memory list in milliseconds during a unit test, with zero SQL setup.

Inside an existing PHP CMS like WordPress, Joomla, or Magento, obviously nothing looks like a clean hexagon. Framework globals and hooks are already tangled deep inside everything. Even there, keeping Cockburn's picture in mind helps: parse the ugly CMS objects at the boundary, pass plain values into your own small classes to make the actual decision, and keep the business rules testable without booting the whole shop.
