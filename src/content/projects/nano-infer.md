---
title: 'nano-infer'
description: 'An LLM inference engine built from scratch in PyTorch, focused on speed and correctness.'
date: 2026-11-10
tech: ['Python', 'PyTorch', 'Hugging Face']
repo: 'https://github.com/AkshPatel63/nano-infer'
featured: true
---

nano-infer is an LLM inference engine I'm writing from scratch in PyTorch. Every step is verified against Hugging Face `transformers`, so speedups never come at the cost of wrong answers.

## Where it is now

GPT-2 (124M) runs end to end with OpenAI's weights and matches Hugging Face on five kinds of text (CPU, float32):

| Check                        | Result                                      |
| ---------------------------- | ------------------------------------------- |
| Max logit difference         | ≤ 2.5e-4 (about one part in a million)      |
| Greedy generation, 50 tokens | Identical, token for token, on all 5 prompts |

It also supports sampling (temperature, top-k, top-p) with seeds, has a command-line interface, and picks the device automatically. Fast tests run in CI on every push.

## What's next

- A KV cache and benchmarks: time to first token, per-token latency, tokens/sec and memory
- Qwen3 0.6B support: RoPE, RMSNorm, grouped-query attention, SwiGLU
- bf16, `torch.compile` and GPU benchmarks
- Continuous batching, a paged KV cache with prefix caching, and an OpenAI-compatible server
- Custom Triton kernels

## Try it

```sh
git clone https://github.com/AkshPatel63/nano-infer.git
cd nano-infer
uv sync
uv run nano-infer "The cat sat on the"
```

The project started from Sebastian Raschka's [Build a Large Language Model (From Scratch)](https://github.com/rasbt/LLMs-from-scratch) and is also inspired by Andrej Karpathy's [nanoGPT](https://github.com/karpathy/nanoGPT).
