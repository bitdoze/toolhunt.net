---
title: "SubQ Savant: 4M-token reasoning model API"
publishedDate: 2026-12-25
logo: "/images/tools/savant-logo.png"
uiImage: "/images/tools/savant-ui.png"
description: "Hosted reasoning model from Subquadratic with a 4 million-token context window and an OpenAI-compatible API. Sparse attention keeps compute per token flat at long context, with input at $0.10 and output at $0.50 per million tokens."
keyFeatures: [
  "4 million-token context window with 92.6% RULER retrieval at 4M tokens",
  "Subquadratic Sparse Attention scales linearly in both directions at long context",
  "575 times fewer FLOPs per attention layer at 4M tokens than dense attention",
  "OpenAI-compatible API at $0.10 input and $0.50 output per million tokens",
  "Time to first token of 10.28 seconds at 1M tokens, 386 output tokens per second",
  "84.5 on AA-LCR and 66.4 on DeepSWE in launch evaluations"
]
category: "Utilities"
checkItUrl: "https://subq.ai"
---

[SubQ Savant](https://subq.ai) (Subquadratic, launched December 2, 2026) is a hosted reasoning model with a 4 million-token context window and an OpenAI-compatible API. Input costs $0.10 per million tokens. Output costs $0.50 per million tokens.

## How does Savant compare to Sonnet-class models at long context?

Savant scores 84.5 on AA-LCR against Sonnet 5.5 at 82.2, and 66.4 on DeepSWE against 71.0. It trades a small coding gap for a 4 million-token window, 386 output tokens per second, and input pricing at $0.10 per million tokens.

## What sparse attention changes at 4M tokens

- **Linear scaling in both directions.** Subquadratic Sparse Attention (SSA) picks attended positions by content, then scales selection and attention linearly with sequence length. Compute per token stays flat as context grows. Dense grouped-query attention pays quadratic prefill cost instead.
- **The FLOP gap widens with context.** Project figures put SSA at 575 times fewer FLOPs per attention layer during prefill at 4M tokens. The gap is 23 times at 128K tokens. SSA also trains natively at multi-million-token lengths, where DSA starts from a model trained dense.
- **First-token latency stays bounded, not instant.** Time to first token runs 10.28 seconds at 1M tokens and 45.00 seconds at 4M tokens. Output runs 386 tokens per second in project measurements, ahead of Haiku 5.5 at 248.

## Where a 4M-token window pays off

- **Repository-scale coding.** Coding agents read whole repos, trace dependencies across files, tests, and configuration, and change code with the full artifact in context. Savant scores 66.4 on DeepSWE.
- **Long-running agents.** Agents keep their full history of decisions, tool calls, and execution results in one request. No retrieve-and-rank pipeline, no summarization pass, no eviction policy to maintain.
- **Multi-document reasoning.** Savant aggregates evidence across collections instead of locating one passage. Launch scores run 92.6% on RULER at 4M tokens (98.0% at 128K), 84.5 on AA-LCR, and 68 on LongBench V2.

## What it costs and where it falls short

Savant runs pay-as-you-go through a self-serve API key from [console.subq.ai](https://console.subq.ai/). Cached input costs $0.01 per million tokens. Existing OpenAI client code points at the endpoint unchanged, per the [quickstart guide](https://docs.subq.ai/). The launch post describes a hosted model only, with no weights or self-host path, and enterprise terms sit behind Contact Sales. Financial workflows lag: Savant scores 52.2 on Fin-RATE against Sonnet 5.5 at 64.8. A 45-second first token at 4M tokens also makes full-context calls batch-shaped work, not chat-shaped work.

## Who should route work to Savant

Route a repo, a document set, or a long agent history to Savant when retrieval pipelines and context summaries already cost you more engineering than the tokens do. Start at [docs.subq.ai](https://docs.subq.ai/) and price a run with the [cost calculator](https://subq.ai/calculator).
