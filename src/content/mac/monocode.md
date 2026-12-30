---
title: "MonoCode: a GUI for the coding agents on your machine"
publishedDate: 2026-12-30
logo: "/images/mac/monocode-logo.png"
uiImage: "/images/mac/monocode-ui.png"
description: "MIT desktop GUI (4,598 GitHub stars) for Claude Code, Codex, Cursor, Grok Build, OpenCode, omp, and 5 more installed agents. Tabs are sessions, split panes run side by side, and /operator lets agents manage sessions and worktrees."
keyFeatures: [
  "MIT license, free and open source, with no token sales and no account of its own",
  "Runs 11 installed agents on your own subscriptions: Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, Pi, omp, fx, Hermes Agent, and Devin",
  "Each tab is a session, organized by project, with split panes for side by side work",
  "Separate Git worktrees support parallel tasks, and the Changes panel reviews diffs and commits",
  "A message starting with /operator lets an agent open sessions and manage worktrees and notes",
  "Builds ship for macOS Apple silicon and Intel, Linux, Windows, and an iOS app in public beta"
]
category: "Development"
pricing: "Free"
alternativeTo: "Orca"
checkItUrl: "https://www.usemono.dev"
---

[MonoCode](https://www.usemono.dev) (4,598 GitHub stars, MIT) is a desktop GUI for the coding agents already installed and signed in on your machine. It sells no tokens. Open a project folder, pick an agent, and send a message.

## How does MonoCode compare to Orca?

Orca runs parallel coding bot fleets across desktop, mobile, and remote runtimes. MonoCode puts sessions in tabs inside one desktop window: split panes, a Files tab, and a Changes panel with diffs and commit controls beside the chat. You organize conversations by project and give parallel tasks separate Git worktrees. The `/operator` command goes further than a shared chat. An agent can open sessions, manage worktrees, and keep notes on your instruction. Orca leans into fleet orchestration. MonoCode leans into one window where editing, review, and agent steering sit together.

## Eleven agents, your subscriptions

MonoCode runs Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, Pi, omp, fx, Hermes Agent, and Devin. Each agent must already be installed and logged in, since MonoCode adds no model account of its own. Sessions in the sidebar group under the project (the screenshot shows an agent-terminal project with 6 files and +949 −10 lines across concurrent sessions). The composer carries the model picker, effort modes, and a Supervised toggle next to the send button.

## Monos, remote sessions, and mobile

Monos are experimental agents that work across your projects. They keep a memory and run scheduled tasks you set up with them. Remote sessions stay experimental in the docs, with SSH machines part of the v2 plan. A separate Expo mobile app lives in `mobile/` in the repo, and the iOS app sits in public beta through TestFlight. Linux installs need the package steps in `docs/install.md`.

## Two builds, one database: read this first

Production MonoCode v1 ships as React on Tauri for macOS, Linux, and Windows. The Rust and GPUI native build (version 0.16.0 preview 14) is the v2 direction, rebuilt around one long-running coworker thread per project, background agent teammates, Canvas prototypes, and voice. The preview shares your existing MonoCode database and writes to it. Back up your data with the app closed before you test it, and never edit the same conversations in both builds at once. The native guide in `docs/native/` lists known parity limits.

## Install it

Install and sign in to at least one supported agent first, then drag MonoCode to Applications from the DMG for Apple silicon or Intel. Windows gets an installer, and Linux gets DEB, RPM, and AppImage builds. Building from source needs Node.js 20 or newer plus a stable Rust toolchain:

```bash
npm install
npm run tauri dev
```

## Who should install MonoCode

Install MonoCode if you run two or more CLI agents on your own subscriptions and manage sessions across project folders and worktrees every day. You get tabs, split panes, in-app diff review, and an operator mode for agents that delegate to other agents.
