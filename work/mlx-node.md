---
date: 2026-05-17
slug: mlx-node
title: "mlx-node"
kind: oss
org: "Open Source (@ivoputzer)"
period: "2026-04 to 2026-05"
tags: nodejs,c,swift,mlx,local-ai
description: "Direct C Node-API bridge to Apple's mlx-swift for native local LLM inference in Node.js with streaming tool calls, explicit using teardown, and zero Python."
urls:
  - https://github.com/ivoputzer/mlx-node
related:
  - explicit-resource-management-using-makes-native-c-memory-teardown-leak-proof
  - fine-tuning-a-small-local-model-beats-stuffing-ten-thousand-tokens-into-every-prompt
  - why-im-moving-to-malta
---

# mlx-node

A native Node.js proof of concept bridging Apple's `mlx-swift` directly into V8 through clean C Node-API bindings and a single static library, eliminating Python runtimes, `child_process` wrappers, and external HTTP inference servers on Apple Silicon.

Built after contributing upstream to the Rust-based `mlx-node` organization, the package explores running local models as ordinary application code with streaming tool calls and deterministic Metal GPU memory cleanup backed by ES2025 explicit resource management (`using` and `[Symbol.dispose]`).

The prototype proved that zero-dependency native inference from Node.js is viable and fast, while also highlighting the maintenance cost of tracking fast-moving upstream ML framework internals as a solo author.
