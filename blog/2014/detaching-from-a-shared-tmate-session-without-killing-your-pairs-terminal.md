---
date: 2014-05-14
slug: detaching-from-a-shared-tmate-session-without-killing-your-pairs-terminal
tags: til,tmate,tmux,pairing
description: "Typing exit inside a shared tmate pane kills the shell for both developers. Detach with Ctrl-b d and share the read-only SSH token via tmate show-messages."
related:
  - remote-pair-programming-over-tmate
  - git-add-p-saved-me-from-committing-my-debug-junk
  - trying-to-estimate-reading-one-chapter-with-pomodoro
---

# TIL: Detaching From a Shared `tmate` Session Without Killing Your Pair's Terminal

![Two parallel glowing terminal frames connected by a crisp teal tether, where one cleanly unclips a quick-release brass buckle while the other window stays brightly lit and undisturbed.](detaching-from-a-shared-tmate-session-without-killing-your-pairs-terminal.webp)

Typing `exit` (or hitting `Ctrl-d`) out of muscle memory at the end of a remote pairing session in `tmate` does not just disconnect your SSH client: it closes the shared shell pane for both of you, killing Vim or `rails server` right under [Giuseppe's](https://github.com/gcapizzi) fingers.

Because `tmate` sits on top of `tmux`, detaching cleanly uses the `tmux` prefix key (`Ctrl-b` by default) followed by `d`, leaving every pane and background process running on the host machine:

```bash
# Detach your SSH client without closing any shared panes:
# Press Ctrl-b, release, then press d

# Print both the read-write and read-only SSH connection strings again:
$ tmate show-messages
# [tmate] Remote session (read only): ssh ro-k9x2...@tmate.io
# [tmate] Remote session:             ssh m4p8...@tmate.io
```

Whenever a third teammate only wants to watch a debugging session for a few minutes, hand them the `ro-...` address from `tmate show-messages` so an accidental `Ctrl-d` on their keyboard cannot touch the live terminal.
