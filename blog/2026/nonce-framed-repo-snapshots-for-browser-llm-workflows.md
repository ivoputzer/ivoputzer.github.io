---
date: 2026-12-14
slug: nonce-framed-repo-snapshots-for-browser-llm-workflows
tags: nodejs,cli,llm,git,protocols
description: "Building @codin-gg/ctx: a zero-dependency Node.js CLI using 24-bit hex nonces to move Git trees across browser LLM clipboards without shell execution."
related:
  - why-browser-chat-inputs-corrupt-git-diff-and-yaml-indentation
  - what-100-percent-branch-coverage-missed-until-2340-generator-fuzz-streams
urls:
  - https://github.com/codin-gg/ctx
  - https://www.npmjs.com/package/@codin-gg/ctx
---

# Nonce-framed repo snapshots for browser LLM workflows

![Folded charcoal blueprint sheets gliding smoothly inside a sealed translucent teal capsule capped by two matching notched crimson geometric seals at either end, crossing a wide open void without coming loose.](nonce-framed-repo-snapshots-for-browser-llm-workflows.webp)

In an IDE agent like Antigravity, tokens evaporate. Over in Gemini Web and AI Studio, I never even manage to hit my quota. I wanted to burn through those spare browser tokens on actual repository work, and moving a small Git tree onto my clipboard and back sounded trivial until the browser prompt box started doing its own magic on pasted text. After one afternoon too many of running `tail -n +1` across source files, cherry-picking outputs, and applying changes by hand, I sat down to automate the round-trip properly.

My first instinct was a shell one-liner built around `tree` and `cat << 'EOF'` heredocs, or asking the model to reply with a unified `git diff`. Both fell apart immediately. Piping LLM output into `sh` turns any stray backtick into arbitrary code execution, and the first test file containing `EOF` breaks the heredoc. Asking an autoregressive model for a unified diff is worse: `git apply` checks exact line counts in every `@@ -42,7 +42,9 @@` hunk header, and the model has to emit those two numbers before it finishes writing the lines inside the hunk. Drop one blank line and the patch refuses to apply.

Today I wrote and published [`@codin-gg/ctx`](https://github.com/codin-gg/ctx) (`0BSD`, zero runtime dependencies, five files under 120 lines each across `bin/` and `src/`) to move Git working trees across `pbcopy` and `pbpaste` using whole-file frames and a per-run cryptographic nonce.

## Borrowing multipart boundaries from MIME

Instead of fighting Markdown fences, `ctx pack` mints a 6-character hex nonce (`@@CTX_93d56f@@`) via `node:crypto`, queries `git ls-files -co --exclude-standard -z` (skipping binaries and lockfiles like `package-lock.json` unless `-L` is passed), and scans every file body before finalizing the tag. If a test fixture already contains that token, `pack` rerolls the nonce until no packed file contains it:

```js
let tag
do {
  tag = `@@CTX_${mint()}@@`
} while (entries.some((e) => e.body.includes(tag)))
```

At the bottom of `stdout`, `pack` appends a short `# OUTPUT PROTOCOL (STRICT)` contract using that exact nonce inside an outer `~~~~text` fence. Even a cold model in a fresh chat tab has already seen a dozen consecutive examples of the framing grammar before it reaches the prompt at the bottom, so it mirrors the format without extra prompting.

## Sequential scanning and self-packing immunity

My first rough unpacker sketch used two global regex passes: one `matchAll` for `DELETE` directives and another for `FILE ... END` blocks. That blew up the moment I tried using `ctx` to pack `ctx` itself. When `test/unpack.test.js` contained a literal `@@CTX_aaaaaa@@ DELETE package.json` string inside a test fixture, the naive global regex executed the deletion against my real working tree.

I rewrote `src/unpack.js` to drop regex pass ordering altogether and scan sequentially line by line. Once the parser saw `@@CTX_<nonce>@@ FILE <path>`, it consumed everything up to the matching `@@CTX_<same-nonce>@@ END` as inert file payload. Nested snapshots with different nonces and fake `DELETE` lines inside test files never reached the command parser.

An adversarial review loop between two separate browser sessions still surfaced a subtle bug in how I skipped echoed `<posix/relative/path>` placeholder lines from the prompt footer. If an LLM echoed an unclosed placeholder header at the top of its reply (`@@CTX_223344@@ FILE <posix/relative/path>`) and then emitted a real file (`@@CTX_223344@@ FILE app.js` ... `@@CTX_223344@@ END`) with the same nonce, jumping blindly to the next matching `END` tag swallowed `app.js` whole. Skipping the placeholder header line before scanning for `END` closed that hole.

## Keeping `git diff` where it belongs

I still wanted to inspect a real unified diff before mutating disk, even if I refused to use diffs as the transport format. `ctx unpack --dry-run` stages candidate writes into an ephemeral `mkdtempSync` directory and calls `git diff --no-index` via `spawnSync` with no shell, rewriting the temporary scratch headers back to clean `a/<path>` and `b/<path>` labels on `stderr`.

In `fish`, my whole round-trip sits behind two functions:

```fish
function cpack;   ctx pack $argv | pbcopy; end
function cunpack; pbpaste | ctx unpack $argv; end
```

`cpack src/ -m "tighten validation"`, paste into a browser tab, copy the reply, run `cunpack --dry-run` to read a colorized unified diff, and run `cunpack` to apply. The LLM writes whole files; `git` counts the lines locally.

---

**Edit (2026-12-20):** Gemini Web changed its UI a few days after I published this. There is now a hard character cap on the prompt box that was not there before; they probably fixed `maxlength` on that `<textarea>`.
