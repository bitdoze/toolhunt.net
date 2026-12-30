---
title: "CPM-o Desktop: talk to your agent while it works"
publishedDate: 2026-12-30
logo: "/images/mac/cpm-o-desktop-logo.png"
uiImage: "/images/mac/cpm-o-desktop-ui.png"
description: "Apache-2.0 voice agent harness (177 GitHub stars) for MiniCPM-o 5.5 on macOS and Linux. The foreground model keeps listening while a background task model runs tools and sub-agents, and you can interrupt mid-task."
keyFeatures: [
  "Apache-2.0 license, free and open source, at version 0.2.75 on 30 December 2026",
  "Full-duplex voice: talk over a reply, ask a follow-up, or cancel while tools keep running in the background",
  "Five voice endpoints: MiniCPM-o, GPT-Live, MOSS Live, Gemini Live, and Qwen-Omni Realtime",
  "Your own OpenAI-compatible task endpoint, plus plugins, MCP, and a coding interface with diffs",
  "LivePilot drives your Mac by voice and stops on Esc or the moment you grab the mouse",
  "Local MiniCPM-o 5.5 Q4_K_M download runs about 23 GiB on Apple silicon"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://github.com/OpenBMB/CPM-o-Desktop"
---

[CPM-o Desktop](https://github.com/OpenBMB/CPM-o-Desktop) (177 GitHub stars, Apache-2.0) is a desktop harness for MiniCPM-o 5.5, a full-duplex omni model. You talk, the agent works, and you can interrupt either side at any point. Version 0.2.75 shipped on 30 December 2026.

## How does CPM-o Desktop compare to a chat window with a voice mode?

A chat window makes you wait. The reply streams, the tool runs, and your follow-up sits queued until the turn ends. CPM-o Desktop splits the work in two. The foreground voice model keeps listening and speaking while a background task model breaks the job into steps, runs tools, and delegates to sub-agents. An async message bus carries requests one way and progress plus a short spoken summary back the other way. Interrupt in the middle and your correction reaches the running task.

## Two models, five voice endpoints

Settings separates the voice model from the task model. The voice side speaks MiniCPM-o (`semantic-v5`), OpenAI GPT-Live, MOSS Live (`moss-live`), Gemini Live, or Qwen-Omni Realtime. GPT-Live, Gemini Live, and Qwen-Omni delegate to the task model without video input. MiniCPM-o and MOSS Live send video and can call foreground tools directly. Switch the voice provider and the next session uses it, with no change to the task model. The task side takes any OpenAI-compatible base URL, model name, and API key you supply.

The desktop shows the full run. Tasks sit in a right-hand panel with status, approval cards (Once, This session, Deny on timeout), and questions that expire when nobody answers. Tool calls print their arguments in the transcript. Memory keeps an optional local archive of audio, video, and messages under `~/.cpm-harness`, compresses finished turns into an L1 profile and L2 summaries in the background, and searches both with keyword and vector ranking. At the voice context limit the session condenses and reconnects at a natural pause, so a long talk has no fixed turn cap.

## Coding by voice and LivePilot on your Mac

The coding interface passes an edit request to a local coding agent while you keep talking. The transcript, diff, and terminal output stay in one window. Plugins and MCP servers extend both the foreground and the background side. LivePilot, added on 30 December 2026, points the same voice loop at your Mac: a separate agent reads the active window, clicks, types, and checks the result while MiniCPM-o keeps listening. Grab the mouse or keyboard and LivePilot pauses. Esc stops it. Computer use needs Accessibility permission, and screenshots need Screen Recording permission on macOS 14 or later. Without screenshots LivePilot works from accessible controls alone.

A browser reading companion works the other way. Export the Chrome extension from Settings, load it once, and the model reads your current page, highlights passages while it explains them, and turns pages on request. The extension serves on `127.0.0.1:18931`.

## What it costs and where it falls short

The harness is free under Apache-2.0. The bill lands elsewhere. A local MiniCPM-o 5.5 Q4_K_M setup downloads about 23 GiB, wants about 50 GiB free for conversion, and the project recommends 32 GB of unified memory on Apple silicon. Cloud voice and task endpoints charge per call through your own provider keys, or through the ModelBest Open Platform for MiniCPM-o 5.5. The project started on 14 December 2026 and sits at 177 stars, so expect rough edges. Windows support is experimental, and the six built-in interface languages cover Simplified Chinese, English, French, Russian, Japanese, and Korean.

## Install it

Download a build from GitHub Releases for macOS or Linux, or run the web interface from source. Source runs need Node.js 22.23.3 and pnpm:

```bash
git clone https://github.com/OpenBMB/CPM-o-Desktop.git
cd CPM-o-Desktop
pnpm install
pnpm -r build
pnpm dev
```

The web UI opens at `http://localhost:46173` and the coding interface at `http://localhost:46180`. On first launch the app creates its SQLite store and keeps data in `~/.cpm-harness` on macOS and Linux. Set a voice endpoint and a task endpoint under Settings, Models and endpoints, test each connection, then click the microphone and try talking over a reply.

## Who should install CPM-o Desktop

Install CPM-o Desktop if you think out loud while agents work and keep losing the thread between turns. You get a voice loop that stays open during tool runs, approvals with timeouts, and a coding agent you can steer mid-edit without typing.
