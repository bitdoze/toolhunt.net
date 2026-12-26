---
title: "HarnessRouter: one API for every coding agent harness"
publishedDate: 2026-12-26
logo: "/images/sh/harnessrouter-logo.png"
uiImage: "/images/sh/harnessrouter-ui.png"
description: "Self-hosted Apache-2.0 gateway that puts Claude Code, Codex, OpenCode, and Hermes behind one OpenAI Responses compatible API. Docker on loopback port 3000, persistent sessions, streaming, and harness switching."
keyFeatures: [
  "Apache-2.0 Community Edition, self-hosted with Docker on loopback port 3000",
  "Unified Harness Protocol (UHP) at full conformance in the repo badges",
  "One API for Codex, Claude Code, Hermes, Pi, Agy, and 34 listed harness CLIs",
  "Persistent sessions, streaming progress, files, artifacts, and cancellation",
  "Named volume keeps the database, harness CLIs, and workspaces across restarts",
  "First launch installs enabled harness CLIs, near 12 minutes on a 4 vCPU VM"
]
category: "AI Infrastructure"
alternativeTo: "LiteLLM"
checkItUrl: "https://harnessrouter.ai/open-source"
---

[HarnessRouter](https://harnessrouter.ai/open-source) (4,827 GitHub stars, Apache-2.0) puts coding agent harnesses behind one API you host yourself. Your product sends an OpenAI Responses style request. HarnessRouter runs the task on the harness you pick and streams the work back.

## How does HarnessRouter compare to LiteLLM?

LiteLLM routes model requests across providers. HarnessRouter routes agent tasks across harnesses that already hold a terminal, a workspace, and tool calls. You pick the harness per task, then swap it later and keep the same product integration.

## What the gateway handles for you

- **Sessions persist between calls.** Workspaces, files, and installed harness CLIs live in the `harnessrouter` Docker volume. Restarts keep the database and the workspace state.
- **Progress streams while work runs.** The API returns streaming progress for long tasks. Cancellation stops a running task through the same interface.
- **Files and artifacts ride with the task.** Harness output lands as files and artifacts your product can retrieve, instead of text glued into a chat transcript.
- **Failures come back structured.** The gateway returns structured errors for harness failures. Your code handles one error shape across every backend.

## Switch harnesses without a rewrite

The project benchmark summary runs eight harness and model configurations on one task. Best against worst spans 223 down to 0.47 credits on cost. End to end time drops from 4 minutes 36 seconds to 1 minute 25 seconds. Read those figures as project measurements on one task, and rerun your own workload before you budget around them.

The open-source page lists 34 harnesses. Claude Code, Codex, OpenCode, Hermes, Pi, Cursor CLI, Grok Build, and Agy sit in the first rows. Install only the harnesses you use with `HR_BACKENDS` and skip the rest on first launch.

## Run the Community Edition

```bash
docker run -d --name harnessrouter \
  -p 127.0.0.1:3000:3000 \
  -v harnessrouter:/data \
  harnessrouter/harnessrouter
```

Keep the port bound to loopback while you set the first credentials. First launch installs the enabled harness CLIs. The docs clock that step at about 12 minutes on a cloud VM with 4 vCPUs. Continue when the log prints `[harnessrouter] ready on :3000`. The Console signs in with the credentials from that first launch. No HarnessRouter API key gates the Console.

## Full Setup Guide

Run the Docker command above, then pick your harnesses with `HR_BACKENDS` before the first start. The [self-hosting guide](https://github.com/HarnessRouter/harnessrouter/blob/main/docs/self-hosting-guide.md) covers restarts, upgrades, backups, and Compose setup. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for services like this.

## What it costs and where it falls short

The Community Edition is free under Apache-2.0 and runs on infrastructure you control. A managed Cloud tier exists at [harnessrouter.ai](https://harnessrouter.ai). Harness CLIs keep their own upstream licenses, and you still pay each provider for the subscription or API key behind the harness. First launch spends real minutes installing CLIs, so a cold box waits before the first task runs.

## Who should install HarnessRouter

Install it if you ship an agent product and you keep rewriting integrations every time a better harness lands. One API, persistent sessions, and a backend you can swap per task beat four separate harness adapters.
