---
date: 2026-12-12
slug: why-browser-chat-inputs-corrupt-git-diff-and-yaml-indentation
tags: til,git,markdown,llm,cli
description: "Why unified git diffs and unfenced YAML corrupt when pasted into browser LLM chat inputs, and how an outer 4-tilde text fence preserves whitespace."
related:
  - nonce-framed-repo-snapshots-for-browser-llm-workflows
  - i-lost-my-domain-reclaimed-my-archive-and-moved-back-to-gh-pages
urls:
  - https://github.com/codin-gg/ctx
---

# TIL: Why Browser Chat Inputs Corrupt `git diff` and YAML Indentation

![A neat stepped staircase of charcoal horizontal bars getting crushed flat against a left vertical wall by a heavy roller, while a parallel stepped set enclosed inside crisp wavy crimson protective rails stays perfectly aligned.](why-browser-chat-inputs-corrupt-git-diff-and-yaml-indentation.webp)

Pasting raw unified `git diff` output or unfenced repository snapshots into a browser LLM chat UI silently corrupts indentation before you even hit send.

Rich-text chat boxes (ProseMirror and similar editors) auto-format lines matching `spaces + hyphen + space` into Markdown bullet lists at column 0. An indented GitHub Actions step like `      - uses: actions/checkout@v4` gets flattened into `- uses: actions/checkout@v4`, which breaks YAML structure and turns an unchanged `git diff` context line into a `-` deletion. On the return trip, browser "Copy" buttons routinely trim trailing spaces, turning `" "` (a valid empty context line in a unified diff) into `""`, which causes `git apply` to abort with `error: corrupt patch`.

Wrapping the paste in a single outer 4-tilde fence (`~~~~text` ... `~~~~`) stops both failures:

```text
~~~~text
@@CTX_cafef0@@ FILE .github/workflows/ci.yml
jobs:
  test:
    steps:
      - uses: actions/checkout@v4
@@CTX_cafef0@@ END
~~~~
```

Unlike triple backticks, `~~~~text` does not split open when a packed `README.md` or JavaScript template literal contains ```` ``` ````, and chat renderers preserve every leading and trailing space verbatim. If a file inside the block already contains `~~~~` at column 0, just add one more tilde to the outer fence (CommonMark lets any length match any longer length).
