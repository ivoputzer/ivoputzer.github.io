---
date: 2026-11-05
slug: why-move-fast-and-break-things-fails-in-enterprise-systems
tags: enterprise,payments,tdd,ci-cd,legacy-code,xp
description: "Cheap AI prototypes don't shrink the blast radius of corrupted ledgers or duplicate refunds. In payment and booking systems, speed comes from contract tests."
related:
  - goodbye-works-on-my-machine-vagrant-and-magento
  - ai-pulls-your-codebase-toward-the-average
  - when-writing-code-becomes-cheaper-than-reading-it
books:
  - "9781942788331" # Accelerate - Nicole Forsgren, Jez Humble, Gene Kim
  - "9780321278654" # Extreme Programming Explained - Kent Beck, Cynthia Andres
---

# Why "Move Fast and Break Things" Fails in Enterprise Systems

![A sleek speeding crimson race car skidding to a halt against a solid teal steel guardrail just inches in front of a massive open charcoal bank vault filled with neatly stacked accounting ledgers and balanced brass scales, symbolizing reckless speed meeting real financial systems protected by strong safeguards.](why-move-fast-and-break-things-fails-in-enterprise-systems.webp)

*"Move fast and break things"* made rough economic sense for early consumer social feeds. If a photo carousel glitched for twenty minutes on a Tuesday afternoon, nobody lost money, no regulator called, and an engineer pushed a hotfix.

Spend a few years working on payment gateways, partner reservation engines, or enterprise backoffice ledgers, and that slogan stops sounding scrappy immediately.

On my very first payment gateway integrations over a decade ago, and years later building chunked PayPal and Adyen refund flows across high-traffic travel bookings, I learned what "breaking things" actually looks like when real state and customer money sit behind an endpoint. When a webhook handler processes duplicate notifications out of order, or a partial refund silently double-credits a cancelled voucher, you do not just deploy a two-line patch and move on. You corrupt accounting records across company boundaries, trigger compliance headaches, and pull senior engineers off product work for days to reconcile broken database rows by hand.

Now that coding agents can turn a vague prompt into an impressive prototype in an afternoon, executives are tempted by demo-speed delivery all over again. Yet cheap code generation did not shrink the blast radius of corrupted production state by a single inch.

## Why Fear Is the Real Brake on Legacy Systems

Whenever I have stepped into an established enterprise or aging webadmin codebase where delivery slowed to a crawl, typing speed was never the problem. The brake was always **fear**.

Every under-verified business system eventually grows haunted modules: a tangled refund state machine, a multi-tenant permission check, or an undocumented billing batch job whose original authors left four years ago. When an engineer gets assigned a ticket near one of those files, self-preservation takes over: *do not simplify the existing branches, do not touch the shared helper, just bolt one extra `if` condition onto the outer edge and pray nothing else shifts.*

Over two years, defensive fear turns straightforward business rules into impenetrable sediment. Martin Fowler called this the **Design Stamina Hypothesis**: cutting verification corners wins for the first few weeks while the whole app fits inside one person's head, then crosses a payoff line where every unverified shortcut taxes every future feature. Coding assistants simply compress that timeline, letting an undisciplined team hit six months of structural paralysis in three weeks.

## Why Bureaucracy and Post-Hoc Mocks Both Miss the Point

Organizations burned by a bad production incident usually overcorrect into slow human gates: manual QA checklists, change advisory boards, staging freezes, and bi-weekly release trains. None of those rituals make code safer; they just stretch the feedback loop until a broken assumption introduced on Monday isn't discovered until three weeks later, bundled together with forty unrelated commits.

Swinging to the other extreme and asking an AI assistant to "generate unit tests" *after* writing a feature creates a subtler trap. Post-hoc generated tests almost always mock the exact database constraints, HTTP timeouts, and concurrency races where real enterprise bugs live, asserting whatever accident the implementation already performs. High line coverage paired with fake boundaries gives you zero courage on Friday afternoon.

## Replacing Fear With Executable Invariants

In *Extreme Programming Explained*, Kent Beck pairs **Courage** (the willingness to simplify ugly core modules immediately) directly with **Feedback**. Without fast, deterministic verification, refactoring critical money paths isn't courage; it's gambling.

Across payment gateways, booking platforms, and legacy rescues, three habits consistently turn haunted systems back into software teams can change calmly:

1. **Pin state invariants before touching implementation:** Before refactoring a fragile flow or letting an agent draft an adapter, write an explicit contract test around the exact business invariant that must never break, such as idempotency under duplicate webhook retries:

```js
import assert from 'node:assert/strict'
import test from 'node:test'
import { handleRefundWebhook } from '../src/refunds.js'
import { createTestLedger } from './helpers/ledger.js'

test('duplicate provider refund webhooks never double-credit a booking', async () => {
  const ledger = await createTestLedger({ bookingTotalCents: 10_000 })
  const payload = { eventId: 'evt_94a', bookingId: ledger.bookingId, refundCents: 4_000 }

  const first = await handleRefundWebhook(payload, { ledger })
  const duplicate = await handleRefundWebhook(payload, { ledger })

  assert.equal(first.applied, true)
  assert.equal(duplicate.applied, false)
  assert.equal(await ledger.totalRefundedCents(), 4_000)
})
```

2. **Test real boundaries in Continuous Integration:** As *Accelerate* proved empirically, high delivery speed and low change-failure rates reinforce each other rather than trading off. Run fast CI suites against real containerized databases, real schema migrations, and real serialization contracts so broken assumptions fail in two minutes instead of production.
3. **Ship small, reversible steps:** Whether a diff was typed by hand or accelerated with AI, keeping changes narrow and state transitions idempotent means any surprise in production points straight to one 60-line commit you can roll back cleanly.

Reckless speed only works on disposable software. Inside systems that carry real business state, **sustainable speed is just confidence earned through deterministic feedback.**
