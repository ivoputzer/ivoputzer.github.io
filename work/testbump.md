---
date: 2026-12-09
slug: testbump
title: "testbump"
kind: oss
org: "Open Source (@ivoputzer)"
period: "2026-05 to present"
tags: nodejs,semver,testing,ci-cd,automation
description: "Contract-driven CI versioning tool that computes honest SemVer bumps automatically by running the previous release's unmodified test suite against new code."
urls:
  - https://github.com/ivoputzer/testbump
  - https://www.npmjs.com/package/testbump
related:
  - ai-pulls-your-codebase-toward-the-average
  - npm-pack-dry-run-shows-what-you-are-actually-about-to-ship-to-npm
  - why-im-moving-to-malta
---

# testbump

A deterministic release-automation tool for Node.js that replaces commit-message guesswork with executable behavioral proof. Instead of trusting conventional-commit prefixes to decide whether a change is breaking, `testbump` runs the previous release's unmodified test suite directly against the new codebase.

If existing contract tests fail against the new implementation, CI flags a breaking `major` change automatically before anything reaches npm. Paired with tarball payload verification and OIDC provenance publishing across `@ivoputzer` and `@quecto` packages, it turns SemVer enforcement into a machine-checked pipeline gate.
