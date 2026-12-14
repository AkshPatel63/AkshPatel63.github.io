---
title: 'KernelForge'
description: 'LLMs write Triton GPU kernels and Modal GPUs test them. On long-tail ops it beat expert-written CUDA kernels by 3–5×.'
date: 2026-12-05
tech: ['Python', 'Triton', 'PyTorch', 'Modal']
repo: 'https://github.com/AkshPatel63/kernelforge'
featured: true
---

KernelForge is an "autoresearch" loop for GPU kernels, built with [nmichels22](https://github.com/nmichels22). LLMs from Modal's Model APIs write Triton kernels. Modal GPUs (H100, B200) run every candidate in its own container through a strict referee, and the measured results go back into the next prompt. A kernel only counts if it is re-verified on a fresh GPU and holds up inside the real model.

## Results

| Op (model)                                                  | Baseline beaten                   | Op speedup                | End to end                                                    |
| ----------------------------------------------------------- | --------------------------------- | ------------------------- | ------------------------------------------------------------- |
| BigVGAN v2 SnakeBeta activation (vocoder)                   | NVIDIA's hand-written CUDA kernel | 5.18× on H100             | 10 s of speech in 18.8 ms, vs 30.5 ms with NVIDIA's kernel    |
| Multi-scale deformable attention (Grounding DINO, Mask2Former) | The original 2020 CUDA kernel   | 3.39× on H100             | Grounding DINO 1.32×, Mask2Former 1.38× vs HF + torch.compile |
| Fused residual-add + RMSNorm (Qwen3-0.6B)                   | torch.compile, Liger              | 1.06–1.08× vs torch.compile | Qwen3-0.6B prefill 6.5% faster vs HF eager                  |

On ops that compilers already fuse well, like RMSNorm, AI search ties or slightly beats `torch.compile`. The big wins are in the long tail: ops that `torch.compile` handles poorly and that only have an old hand-written CUDA kernel. There, the loop beat the expert kernels by 3–5× in about an hour each.

## Keeping it honest

- **Correctness first.** Wrong kernels are never timed. Candidates are checked on held-out shapes the LLM never sees and on several value distributions. A profiler-based anti-cheat rejects kernels that just call PyTorch.
- **Same-GPU baselines.** Eager PyTorch, `torch.compile` and the expert kernel are timed in the same container.
- **Re-verification.** Finalists are re-timed on fresh GPUs, then dropped into the real models (Qwen3-0.6B, BigVGAN v2, Grounding DINO, Mask2Former) to compare outputs.

The long-tail loop evaluated 531 candidates in 3.1 GPU-hours.
