---
date: 2013-07-03
slug: what-puzzled-me-about-dont-look-for-things-and-singletons
tags: php,testing,tdd,design,apprenticeship
description: "Notes on Misko Hevery's Dependency Injection and Singleton talks: why PHP Database::getInstance() breaks unit tests, plus one wiring question left open."
related:
  - i-just-need-to-understand-what-to-do-and-code-it
  - three-laws-of-tdd-and-feeling-slow-on-the-sales-kata
  - default-function-parameters-zero-boilerplate-dependency-injection-in-js
---

# Notes on Miško Hevery's Talks: Singletons and "Don't Look For Things!"

![A tangled web of charcoal strings all pulling blindly toward a single oversized crimson monolith at the center, contrasted with clean parallel teal conduits passing tools directly hand to hand.](what-puzzled-me-about-dont-look-for-things-and-singletons.webp)

Section 2 of [`starway-to-orione`](https://web.archive.org/web/20130703/https://github.com/xpeppers/starway-to-orione) has four Google Tech Talks by Miško Hevery. Today I watched [*Don't Look For Things!*](https://web.archive.org/web/20130703/http://misko.hevery.com/2008/11/11/clean-code-talks-dependency-injection/) and [*Global State and Singletons*](https://web.archive.org/web/20130703/http://misko.hevery.com/2008/11/21/clean-code-talks-global-state-and-singletons/), and they basically attacked every line of PHP I wrote in 2012.

## What I learned

In my freelance projects, using a Singleton or calling `new` inside a method felt like clean OOP. If an `OrderRepository` or `User` class needed MySQL, grabbing `Database::getInstance()` meant I didn't have to pass `$db` through five function arguments:

```php
<?php
// How I used to write almost every PHP class
class UserRegistration {
    public function register($email, $password) {
        $db = Database::getInstance(); // hidden global dependency!
        $mailer = new SmtpMailer('smtp.example.com');

        $db->query("INSERT INTO users ...");
        $mailer->sendWelcome($email);
    }
}
```

Hevery's point is brutal once you see it: **that constructor is lying.** Looking at `new UserRegistration()`, it looks like it needs nothing at all. Then you try to run a unit test on `register()`, and boom: it tries to connect to a real MySQL database and send a real SMTP email! Because the class reaches out and grabs its own dependencies, you have no seam to pass in a fake mailer or an in-memory object during a test.

Passing collaborators straight into `__construct(Database $db, Mailer $mailer)` (Dependency Injection) makes every dependency obvious from the outside and trivial to swap in PHPUnit.

## What puzzled me most

Okay, passing `$db` and `$mailer` into *one* class makes total sense on a slide.

What I still do not understand is: **if we are not supposed to call `new` inside our business classes and Singletons are banned, where do all the objects actually get created?**

Does `index.php` at the very top of the app just turn into one massive, ugly 200-line block of `new Controller(new Service(new Repository(new Mysqli(...))))` wiring the entire universe together on every HTTP request? Or is that what Dependency Injection containers do behind the scenes? Going to ask one of the guys in the office tomorrow during our break, because right now the small classes look super clean in isolation, and I cannot picture what the entry point of a real app looks like.
