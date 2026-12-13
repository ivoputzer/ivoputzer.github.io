---
date: 2013-07-17
slug: three-laws-of-tdd-and-feeling-slow-on-the-sales-kata
tags: tdd,ruby,kata,apprenticeship
description: "Trying Uncle Bob's Three Laws of TDD for real on the Sales Taxes kata in Ruby, and fighting every urge in my body not to write the whole tax loop upfront."
related:
  - what-puzzled-me-about-dont-look-for-things-and-singletons
  - tell-dont-ask-and-my-data-bag-objects
books:
  - "9780132350884" # Clean Code - Robert C. Martin
  - "9780321146533" # Test-Driven Development: By Example - Kent Beck
---

# The Three Laws of TDD and Feeling Painfully Slow on the Sales Kata

![Three interlocking circular geometric gears in crimson, teal, and charcoal turning in a calm rhythmic loop beside a miniature mechanical receipt roll.](three-laws-of-tdd-and-feeling-slow-on-the-sales-kata.webp)

Reading Chapter 9 of *Clean Code* ("The Three Laws of TDD") alongside Kent Beck's *Test-Driven Development: By Example* sounds super disciplined on paper:

1. You may not write production code until you have written a failing unit test.
2. You may not write more of a unit test than is sufficient to fail (and not compiling counts as failing).
3. You may not write more production code than is sufficient to pass the current failing test.

Then I sat down to do the [Sales Taxes Kata](https://web.archive.org/web/20130717/https://github.com/xpeppers/sales-taxes-problem) in Ruby, and for the first half hour I wanted to throw my keyboard out the window.

Every instinct I had wanted to write the line parser, the basic 10% tax rule, the exempt items check, and the `0.05` rounding math in one go, run the script once, and maybe write two tests at the end. Instead, the rules forced me to start with something so dumb it felt embarrassing to type in front of another developer:

```ruby
describe Receipt do
  it "prints a single tax-exempt book without tax" do
    receipt = Receipt.new(["1 book at 12.49"])
    expect(receipt.render).to eq(
      "1 book: 12.49\nSales Taxes: 0.00\nTotal: 12.49"
    )
  end
end

class Receipt
  def initialize(lines); end

  def render
    "1 book: 12.49\nSales Taxes: 0.00\nTotal: 12.49"
  end
end
```

Returning a hardcoded string just to get a green RSpec bar felt like cheating. My brain kept yelling: *why am I typing a fake string when I already know I need a loop and a regex two minutes from now?!*

The weird part happened forty minutes later when I got to imported items ("1 imported bottle of perfume at 47.50", where 10% basic tax plus 5% import duty has to round *up* to the nearest `0.05`). Normally that is the exact point where I hold four things in my head at once, mess up a float rounding edge case, and waste twenty minutes printing variables to figure out which line broke what.

Because I only changed four lines since the last green run, the second my rounding math was off by two cents, RSpec caught it immediately and I didn't even have to look for where the bug lived. Choosing *which* test to write next still trips me up every five minutes, especially when jumping from fake hardcoded strings to real logic. Going to try repeating the exact same kata from scratch in Java tomorrow to see if the steps feel less awkward the second time around.
