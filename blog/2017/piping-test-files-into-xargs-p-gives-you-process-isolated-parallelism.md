---
date: 2017-06-29
slug: piping-test-files-into-xargs-p-gives-you-process-isolated-parallelism
tags: til,unix,nodejs,testing,cli
description: "Skip custom JS worker pools for test suites: find -print0 | xargs -0 -n 1 -P 4 node runs files across isolated OS processes and fails CI on non-zero exits."
related:
  - how-do-you-tdd-a-test-runner
  - git-bisect-run-hunts-down-regressions-automatically
  - skip-the-string-calculator-kata-practice-on-real-primitives
---

# TIL: Piping Test Files Into `xargs -P` Gives You Process-Isolated Parallelism for Free

![A clean geometric manifold splitting a stream of small charcoal documents into four parallel isolated teal pipes running side by side at full speed.](piping-test-files-into-xargs-p-gives-you-process-isolated-parallelism.webp)

Before writing a file globber and a `child_process.fork()` worker pool in JavaScript to run test files concurrently, pipe `find` straight into `xargs`:

```sh
find test -name '*.test.js' -print0 | xargs -0 -n 1 -P 4 node
```

`-n 1` hands exactly one test file to each `node` invocation, `-P 4` keeps up to four separate OS processes running at once, and `-print0` paired with `-0` prevents spaces in paths from splitting arguments. Because every file runs inside a fresh V8 heap, mutated globals, monkey-patched timers, and `process.env` tweaks in one suite can never leak into the next.

CI exit codes come built in too: if any `node` child exits between `1` and `125`, `xargs` finishes the remaining suites and exits with `123` so the build fails cleanly (while a child exiting `255` tells `xargs` to abort the whole batch immediately).

### Caveat: macOS (BSD) vs. Linux (GNU) on Travis CI

`xargs` and `find` on macOS are the BSD binaries, whereas Travis CI's Ubuntu containers run GNU `findutils`, and mixing up their flags is an easy way to break a build:

- **Empty input hangs Travis CI:** When `find` matches zero files, BSD `xargs` on macOS does nothing and exits `0`. GNU `xargs` on Linux still runs `node` once with no arguments, opening an interactive REPL until Travis kills the job after ten minutes without output. Passing GNU's `-r` (`--no-run-if-empty`) fixes Linux and immediately breaks macOS with `xargs: illegal option -- r`.
- **Stick to the shared flag subset:** Avoid GNU long flags (`--max-procs`, `--max-args`, `-d`), and always pass the directory path explicitly to `find test ...` (GNU `find` defaults to `.` when you omit it; BSD `find` throws `illegal option`).
