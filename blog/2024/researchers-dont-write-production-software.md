---
date: 2024-03-14
slug: researchers-dont-write-production-software
tags: ai,nodejs,python,architecture
description: "Trying to run local models from Node.js exposes ML's packaging gap: fragile Python environments, mlx-lm flag hunting, and spawning child processes over stdout."
related:
  - fine-tuning-a-small-local-model-beats-stuffing-ten-thousand-tokens-into-every-prompt
  - an-openai-compatible-endpoint-doesnt-make-llm-weights-drop-in-swappable
  - what-happens-when-ai-tokens-stop-being-subsidized
---

# Researchers Don't Write Production Software

![A wild tangle of laboratory glassware and dangling cables on the left contrasted with a sleek, sealed matte charcoal and teal machined aluminum cube on the right.](researchers-dont-write-production-software.webp)

When I first started experimenting with language models, I built a small harness around the GPT-3 API like everyone else. It was fun right up until I wanted to use models for tiny, everyday developer tasks. Paying per token, waiting on remote API round-trips, and watching hosted models grow noticeably more verbose made one thing clear: for quick local utilities, running models on my own machine made far more sense.

Then I actually tried wiring local models into Node.js, and hit a wall.

Half of my frustration is on me. I spend my days in Node.js, Java, and Unix tooling, and I am simply not a Python developer. Even allowing for that, stepping into the local AI ecosystem right now feels like wandering into an academic lab where nobody expects the code to survive outside the researcher's own laptop.

You clone a promising repository from a paper or a weekend demo, and almost nothing behaves like normal software. There is rarely a clean binary, a stable release contract, or a reproducible build. Instead, you immediately lose an afternoon untangling `pip` conflicts, choosing between `conda`, `venv`, and system Python, fighting PyTorch or `mlx-lm` dependencies that clash with half your machine, wading through LangChain wrappers, or tracing undocumented flags hardcoded inside a `main.py` script. Even when the underlying math is brilliant, the packaging is an afterthought. Researchers are rewarded for publishing results by Friday, not for maintaining clean APIs or predictable dependencies six months later.

The real friction starts when you try to build actual software on top of those models. Because almost everything in ML land lives in Python while my CLI tools and services live in Node.js, you end up stuck between two ugly compromises: run a separate Python HTTP server in the background just to answer one local query, or shell out from Node to trigger a Python script.

**And calling `spawn` in Node.js just to run Python feels wrong. Every. Single. Time.**

You throw away clean type and module boundaries, eat Python's cold-start penalty on every call unless you manage a daemon, stream raw `stdout` chunks like it is 1998, and staple two completely different runtimes together with duct tape just to classify a string or transform some JSON. Everything in me that believes in small, clean, composable primitives recoils at shipping tools built that way.

I do not blame ML researchers for not writing library-grade software. Their job is pushing capability forward, not maintaining npm packages or worrying about zero-dependency ergonomics. The gap sits on our side as software engineers. A working notebook or a `requirements.txt` file is not an engineering primitive yet. Until we bury that messy stack far out of sight behind clean C bindings, native libraries, or strict process boundaries, local AI stays stuck in hobbyist demo territory instead of feeling like software you can actually build on.


---

**Edit (2026-05-08):** That exact frustration eventually sent me down the native-bindings rabbit hole, first contributing upstream to the Rust-based [`mlx-node/mlx-node`](https://github.com/mlx-node/mlx-node) project and then building my own zero-dependency C Node-API bridge straight to Apple's `mlx-swift` in [`ivoputzer/mlx-node`](https://github.com/ivoputzer/mlx-node), with not a single Python `spawn` left in sight.
