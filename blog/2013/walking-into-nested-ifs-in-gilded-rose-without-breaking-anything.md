---
date: 2013-09-04
slug: walking-into-nested-ifs-in-gilded-rose-without-breaking-anything
tags: refactoring,java,legacy-code,kata,apprenticeship
description: "Fighting the urge to delete Gilded Rose and rewrite it from scratch, using coverage and ugly characterization tests to untangle nested conditionals safely."
related:
  - spotting-solid-violations-in-thirty-lines-racing-car-katas
  - mocks-arent-stubs-and-why-integrated-tests-tripped-me-up
  - git-bisect-run-hunts-down-regressions-automatically
books:
  - "9780132350884" # Clean Code - Robert C. Martin
---

# Walking Into Ugly Nested `if`s Without Breaking Anything (Gilded Rose)

![A delicate gilded geometric rose encased inside a dense labyrinth of nested concentric charcoal brackets, gently illuminated by a protective teal safety net woven around the outside.](walking-into-nested-ifs-in-gilded-rose-without-breaking-anything.webp)

If the earlier katas felt neat and small, Section 4 of [`starway-to-orione`](https://web.archive.org/web/20130904/https://github.com/xpeppers/starway-to-orione) throws you straight into the mud. After reading the first three chapters of Martin Fowler's *Refactoring* and watching Sandro Mancuso walk through the [Trip Service Kata](https://web.archive.org/web/20130904/https://github.com/sandromancuso/trip-service-kata), you open [`GildedRose`](https://web.archive.org/web/20130904/https://github.com/joebew42/GildedRose) and stare at a wall of nested `if` statements that looks like this:

```java
if (!items[i].name.equals("Aged Brie")
        && !items[i].name.equals("Backstage passes to a TAFKAL80ETC concert")) {
    if (items[i].quality > 0) {
        if (!items[i].name.equals("Sulfuras, Hand of Ragnaros")) {
            items[i].quality = items[i].quality - 1;
        }
    }
} else {
    if (items[i].quality < 50) {
        items[i].quality = items[i].quality + 1;
        if (items[i].name.equals("Backstage passes to a TAFKAL80ETC concert")) {
            if (items[i].sellIn < 11) {
                if (items[i].quality < 50) {
                    items[i].quality = items[i].quality + 1;
                }
            }
        }
    }
}
```

And it keeps going like that for another forty lines, repeating almost the exact same string checks again *after* decrementing `sellIn`!

My first instinct was wanting to select the whole `updateQuality()` method, hit Delete, and rewrite it from the requirements text. The rules for Aged Brie, Sulfuras, and Backstage passes look simple enough on paper. Why waste an hour untangling spaghetti when rewriting takes twenty minutes?

Because without tests, rewriting tangled conditionals is just guessing. One off-by-one mistake between `sellIn < 11`, `sellIn < 6`, and `sellIn < 0` when `quality` sits at `49`, and you quietly break behavior that existing callers depend on.

Instead of touching `GildedRose.java` right away, I spent the whole first Pomodoro writing characterization tests in JUnit until line and branch coverage hit 100%. Every weird boundary (`quality` capped at `50`, `Sulfuras` sitting at `80`, Backstage passes dropping straight to `0` after the concert) got pinned down in assertions first.

Once that safety net was green, the refactoring part actually felt addictive. Invert one negated `if`, run JUnit. Extract one tiny helper for `Aged Brie`, run JUnit. Within forty minutes, the giant arrow-shaped conditional collapsed into small item-specific methods without the test bar staying red for more than thirty seconds at a time.

Adding the new `"Conjured"` item requirement at the end took five lines of code. Doing the [Tennis Refactoring Kata](https://web.archive.org/web/20130904/https://github.com/emilybache/Tennis-Refactoring-Kata) right after drove the exact same point home: when code looks scary, lock down what it actually does *today* before you try to make it pretty.
