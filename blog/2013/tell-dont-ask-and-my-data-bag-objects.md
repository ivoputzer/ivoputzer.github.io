---
date: 2013-07-31
slug: tell-dont-ask-and-my-data-bag-objects
tags: clean-code,javascript,oop,apprenticeship
description: "Realizing from Tell, Don't Ask that almost every 'object' I wrote last year was just a passive bag of getters bossed around by a Manager or Helper script."
related:
  - three-laws-of-tdd-and-feeling-slow-on-the-sales-kata
  - spotting-solid-violations-in-thirty-lines-racing-car-katas
books:
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
  - "9780132350884" # Clean Code - Robert C. Martin
---

# Tell, Don't Ask (And Realizing My Objects Were Just Data Bags)

![A passive open canvas drawstring bag spilling tiny geometric tokens on the left contrasted with a self-contained sleek mechanical clockwork sphere acting autonomously on the right.](tell-dont-ask-and-my-data-bag-objects.webp)

Section 3 of the study path pairs three short Pragmatic Bookshelf articles: [*Keep It DRY, Shy, and Tell the Other Guy*](https://web.archive.org/web/20130731/http://media.pragprog.com/articles/may_04_oo1.pdf), [*Tell, Don't Ask*](https://web.archive.org/web/20130731/http://pragprog.com/articles/tell-dont-ask), and [*The Art of Enbugging*](https://web.archive.org/web/20130731/http://media.pragprog.com/articles/jan_03_enbug.pdf), right before the [String Calculator Kata](https://web.archive.org/web/20130731/https://github.com/xpeppers/string-calculator-kata).

Reading them made me realize I haven't actually been writing object-oriented code at all. I have just been writing procedural scripts and wrapping `class` or constructor functions around them.

Almost everything I built over the past year fell into two buckets: dumb objects full of `getX()` and `setX()` methods that do zero work, and huge `SomethingManager` or `SomethingHelper` files that pull values out of those objects, run `if` checks on them, and shove new values back in.

Even in JavaScript while practicing with Jasmine this week, my first instinct looked like this:

```js
// Asking the object for its guts and making decisions outside
function CheckoutHelper() {}
CheckoutHelper.prototype.applyCoupon = function (cart, discount) {
  if (cart.getTotal() >= 50 && !cart.isDiscountApplied()) {
    cart.setTotal(cart.getTotal() - discount);
    cart.setDiscountApplied(true);
  }
};

// Telling the object what you want instead
Cart.prototype.applyCoupon = function (discount) {
  if (this.total < 50 || this.discountApplied) return;
  this.total -= discount;
  this.discountApplied = true;
};
```

When `CheckoutHelper` reaches inside `cart` like that, every rule about how a cart is allowed to change leaks all over the codebase. The moment three different places call `cart.setTotal(...)`, one of them forgets to check `isDiscountApplied()` and you get a bug.

Putting the rule right inside `cart.applyCoupon()` kills the `Helper` completely, and you don't even need `getTotal()` or `setTotal()` anymore. Good rule of thumb for next week: any time I catch myself typing the word `Manager` or `Helper` in a filename, stop and figure out which actual object is missing a method.
