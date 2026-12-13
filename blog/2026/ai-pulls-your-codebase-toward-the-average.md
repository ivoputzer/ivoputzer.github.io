---
date: 2026-09-03
slug: ai-pulls-your-codebase-toward-the-average
tags: ai,architecture,clean-code,tdd,craft
description: "AI coding assistants let one engineer recreate a 15-person mess at 10x speed. Why models default to heavy boilerplate, and how strict invariants keep control."
related:
  - when-writing-code-becomes-cheaper-than-reading-it
  - why-move-fast-and-break-things-fails-in-enterprise-systems
books:
  - "9780321278654" # Extreme Programming Explained - Kent Beck, Cynthia Andres
  - "9780321146533" # Test-Driven Development: By Example - Kent Beck
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
---

# AI Pulls Your Codebase Toward the Average

![A swirling beige vortex pulling identical grey geometric blocks toward the center, while a sharp crimson plumb line and teal structural grid hold a crisp minimalist form steady.](ai-pulls-your-codebase-toward-the-average.webp)

I use AI coding assistants and autonomous agents almost every day now. Every session feels fast in the moment: describe what you want, watch fifty lines appear in three seconds, see the tests turn green, and move on. Yet whenever I let my guard down for even a week on one of my own repositories, I start feeling a very familiar drag. Nothing is obviously broken, yet files feel heavier than they need to be. Helpers duplicate logic, defensive wrappers check conditions that cannot happen, and simple flows pass through extra layers I never would have written by hand.

During my consulting years, I used to see that exact same decay when fifteen developers worked on one codebase without pair programming, shared ownership, or continuous refactoring. **AI didn't invent this problem; it just lets a single engineer recreate a 15-person mess at 10x the speed.**

When you let a model write code without strict constraints, you don't just type faster. You steadily pull your codebase toward the statistical average of public repositories.

## Why Default AI Output Gravitates Toward Boilerplate

Language models do not reason from first principles about your domain invariants or how your system needs to evolve next year. They predict plausible tokens conditioned on millions of public files.

Most public code is mediocre. It is full of defensive clutter, framework boilerplate, and generic abstractions copied from tutorials. Recently I asked an assistant to write a small helper verifying an HMAC webhook signature against a raw request buffer in Node.js. Left to its own instincts, it handed back a class, custom options objects, and silent catches:

```js
// Typical first-pass model output: defensive boilerplate hiding 4 lines of work
import crypto from 'node:crypto'

export class WebhookSignatureVerifier {
  constructor(secret, options = {}) {
    if (!secret || typeof secret !== 'string') {
      throw new Error('Invalid webhook secret provided')
    }
    this.secret = secret
    this.algorithm = options.algorithm ?? 'sha256'
  }

  verify(rawBody, signatureHeader) {
    try {
      if (!rawBody || !signatureHeader) return false
      const digest = crypto.createHmac(this.algorithm, this.secret).update(rawBody).digest('hex')
      return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signatureHeader))
    } catch {
      return false
    }
  }
}
```

Notice the subtle bug tucked inside all that polish: if `signatureHeader` has a different byte length than `digest`, `timingSafeEqual` throws a `RangeError`, which the broad `catch` swallows, masking whether you were passed malformed hex or hit an encoding bug. Worse, thirty lines of class boilerplate obscure a five-line pure function:

```js
// What actually belongs in the codebase
import { createHmac, timingSafeEqual } from 'node:crypto'

export function verifySignature(rawBody, signatureHex, secret) {
  if (typeof signatureHex !== 'string') return false
  const expected = createHmac('sha256', secret).update(rawBody).digest()
  const actual = Buffer.from(signatureHex, 'hex')
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}
```

Good software engineering, the kind that stays **simple, durable, and reliable**, removes moving parts until domain intent stands out clearly. Because lean, minimal primitives are much rarer in training data than verbose enterprise patterns, default AI output always leans toward the heavy middle. Every unedited suggestion adds a little more overhead.

## Why Prompting Harder and Rolling the Dice Both Fail

The standard reply is: *"Just write better prompts."*

In practice, writing a one-off prompt specific enough to dictate module boundaries, buffer encodings, naming, and error semantics is just writing a specification in ambiguous English. For a five-line function or a core domain rule, spending ten minutes tuning prose takes longer and leaves more room for error than writing the code directly. Detailed instructions only pay back their cost when you amortize them across dozens of runs inside reusable project rules.

The other common habit is rolling the dice: generating five variations, or letting an agent loop until tests turn green, and picking whichever diff looks least offensive.

Beyond burning the exact mental energy you should be spending on architecture just reading mediocre diffs, rolling the dice ten times is not engineering. Good structure comes from deliberate constraints, not picking a survivor out of a probabilistic batch.

## Six Rules I Use to Keep Control

Using AI effectively does not mean rejecting it; it means caging where and how it writes code:

1. **Separate Design From Typing (Human First, AI Second):** Choose the module boundaries, function signatures, data structures, and dependency rules *before* opening a prompt. Never ask an agent to "design and implement" a feature end to end. Let it fill in small, bounded functions inside a skeleton you already own.
2. **Amortize Instructions Only on Repeatable Work:** Write core one-off domain logic directly or in tight step-by-step loops. Save heavy prompt engineering and living rule files (`AGENTS.md`, `SKILL.md`) for repeatable patterns like test scaffolding, data transformations, or adapter plumbing where setup effort pays off repeatedly.
3. **Write the Target Tests Upfront, Skip Agent TDD Theater:** Kent Beck's tiny Red-Green-Refactor steps in *Test-Driven Development* exist to help humans think incrementally without losing the thread. Making an autonomous model act out baby steps line by line is mostly wasted tokens (see [*TDD inside the agent loop*](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html)). Lock down the target test cases and edge conditions for a small feature yourself first, let the agent make them pass in one bounded run, and revert diffs that sprawl past ~150 lines.
4. **Run a Mandatory "Delete and Simplify" Pass:** As Andrew Hunt and David Thomas remind us in *The Pragmatic Programmer*, codebases rot one small compromise at a time. Treat every generated block as a rough draft. Strip redundant checks, flatten wrapper classes into plain functions, and delete dead branches before committing.
5. **Ban Unexplained Code:** Michael Feathers' *Working Effectively with Legacy Code* defines legacy code as code without tests. AI introduced a worse variant: **code with passing tests that nobody on the team actually understands.** Hold a hard line: if you cannot explain why every line in a generated diff exists, do not commit it.
6. **Put Deterministic Gates in CI:** Willpower fades late in the afternoon. Across my `@ivoputzer` and `@quecto` packages, CI enforces zero-dependency boundaries, tarball payload checks, strict formatting, and contract-driven SemVer verification (running the *previous* release's unmodified test suite against *new* code via `testbump`) so accidental breakage gets caught by machines before it ships.

## Software Is Still a Craft

Whether code is typed by hand or produced by an agent loop, every line committed becomes a liability someone has to read, debug, and change later.

AI accelerates mechanical typing and explores unfamiliar APIs fast. What it cannot do is care whether your codebase stays legible two years from now. That job still belongs to the engineer at the keyboard, and knowing what to delete is now more than half the work.
