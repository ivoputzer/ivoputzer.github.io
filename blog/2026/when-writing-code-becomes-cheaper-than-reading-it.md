---
date: 2026-07-09
slug: when-writing-code-becomes-cheaper-than-reading-it
tags: ai,code-review,leadership,architecture,flow
description: "Generating a 600-line PR now takes seconds; verifying its failure modes still takes an hour. How zero-cost code generation turns code review into a bottleneck."
related:
  - ai-pulls-your-codebase-toward-the-average
  - why-move-fast-and-break-things-fails-in-enterprise-systems
books:
  - "9780884271956" # The Goal - Eliyahu M. Goldratt, Jeff Cox
  - "9781935401001" # The Principles of Product Development Flow - Donald G. Reinertsen
  - "9780321934116" # Peopleware - Tom DeMarco, Timothy Lister
  - "9780141033570" # Thinking, Fast and Slow - Daniel Kahneman
  - "9781942788331" # Accelerate - Nicole Forsgren, Jez Humble, Gene Kim
---

# When Writing Code Becomes Cheaper Than Reading It

![A high-speed industrial conveyor belt rapidly dumping a huge, jammed pileup of spotless, gleaming off-white wrapped boxes right in front of a single narrow charcoal manual quality-inspection desk lit by one overhead teal magnifying lamp, where close inspection beneath the lens exposes sharp crimson-rose hairline cracks hidden inside an otherwise flawless box.](when-writing-code-becomes-cheaper-than-reading-it.webp)

For most of my career, writing code was the slow part. An engineer spent two days thinking through edge cases, structuring modules, and typing out 300 lines. By the time a pull request opened, the code had already survived hours of human friction. Reviewing it took twenty minutes because the hard thinking had already happened.

AI inverted that ratio overnight.

Today, generating a 600-line pull request takes seconds. Verifying its edge cases, security boundaries, failure modes, and architectural fit still takes an hour of focused senior attention. Writing code dropped close to zero marginal cost; reading and owning it did not.

When generation speeds up by an order of magnitude while human verification capacity stays flat, code review stops acting as a quality gate. It turns into a traffic jam, and under pressure to clear the queue, teams quietly start rubber-stamping diffs into production.

## Why Polished AI Diffs Fool Tired Reviewers

Everyone knows the old engineering joke: send a 10-line pull request and reviewers find 10 issues; send a 500-line pull request and they comment *"Looks good to me."*

AI exploits that human blind spot because **generated code looks deceptively clean at first glance.** Identifiers are spelled out neatly, docstrings read smoothly, `try / catch` blocks sit around every call, and twenty green unit tests arrive bundled in the same commit.

When a human writes rushed code, messy formatting and awkward variable names act like warning flares telling a reviewer where to dig. Polished machine output erases those surface signals while hiding deeper structural bugs:

* Unit tests that mock out the database or network boundary and pass only because the mocks mirror the model's own flawed assumption.
* Authorization or tenant checks placed inside one helper that an adjacent route bypasses.
* Broad exception handlers that swallow a failed state transition and return `200 OK` while leaving data half-written.

In *Thinking, Fast and Slow*, Daniel Kahneman distinguishes fast, intuitive pattern-matching (System 1) from slow, effortful analytical tracing (System 2). Tracing state invariants across a 600-line diff demands pure System 2 focus. After reviewing two or three giant machine-generated PRs in one afternoon, System 2 burns out, System 1 takes the wheel, sees clean indentation and green checks, and clicks Approve.

## Automating the Non-Bottleneck

Back when I spent time hovering across multiple product squads as a mentor and Technical Principal, I watched teams run into this exact queue math even before coding agents existed. Whenever leadership measured "velocity" by tickets moved into *In Review*, open branches piled up, merge conflicts multiplied, and senior engineers burned their mornings context-switching across stale diffs instead of designing systems.

Eliyahu M. Goldratt explained why in *The Goal*: **an hour saved at a non-bottleneck is a mirage.** Speeding up an upstream station without expanding the downstream constraint never increases end-to-end throughput. It just piles up unintegrated work-in-progress right in front of the bottleneck.

In software delivery, typing speed was never the constraint; shared comprehension and safe integration were. Donald G. Reinertsen's *The Principles of Product Development Flow* shows what happens once those queues form: wait times and defect rates do not grow linearly with batch size; they explode exponentially. Worse, when an author uses an agent to generate 600 lines in ten minutes, **the author hasn't built a deep mental model of the code either.** By the time review comments arrive two days later, review threads degrade into one engineer debugging another engineer's prompt output.

Throwing an AI review bot onto the pull request does not fix that bottleneck. Automated bots work fine as extra linters for localized mistakes, yet letting one probabilistic model sign off on another probabilistic model creates verification theater with zero human accountability.

## Designing Around Human Working Memory

As Tom DeMarco and Timothy Lister argued in *Peopleware*, software lives inside limited human working memory. Giant diffs that mix mechanical renames, generated test fixtures, and subtle domain changes destroy reviewer focus.

Teams that stay fast with AI stop trying to force bigger batches through asynchronous review queues and redesign the workflow itself:

* **Shift the burden of proof back onto the author:** A reviewer should never have to reverse-engineer intent from 500 generated lines. Require the author to state in plain words which invariants changed, which failure modes were tested against real boundaries, and which generated abstractions they deleted before opening the PR.
* **Split mechanical churn from behavioral changes:** Never mix a 25-file AI-assisted rename or formatting pass with a three-line change to billing or auth logic. Ship mechanical diffs separately so real behavioral changes stay tiny enough for genuine scrutiny.
* **Replace async PR ping-pong with live pairing on risky boundaries:** Asynchronous pull requests were invented for low-trust open-source patches across time zones, not close teammates sitting on the same Slack workspace. As *Accelerate* documented years ago, high-performing teams win through tiny batches and immediate feedback. On genuinely sensitive code (payments, concurrency, auth, core domain state), two engineers pairing live for 45 minutes while an AI handles the typing builds shared ownership immediately and eliminates three days of review queue delay.

## Typing Was Never the Job

Progress in software was never measured by keystrokes per hour. The real constraint has always been **shared understanding**: knowing how a system behaves when dependencies fail, why its boundaries sit where they do, and how safely a teammate can change it six months from now.

AI made producing code cheap, which exposed how fragile most review habits already were. Teams that measure success by PR volume will drown in unowned code; teams that shrink batch sizes and protect human comprehension will actually keep the speed AI promised.
