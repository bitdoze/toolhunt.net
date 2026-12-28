---
title: "Octron: multi-agent harness for Claude Code, Codex, and Maya 1.0"
publishedDate: 2026-12-28
logo: "/images/mac/octron-logo.png"
uiImage: "/images/mac/octron-ui.png"
description: "Free desktop harness that runs Maya 1.0, Claude Code, Codex, Antigravity, and Grok on one task in a shared project workspace. Shows every file read, command run, and edit before the final answer."
keyFeatures: [
  "Maya 1.0 coordinates Claude Code, Codex, Antigravity, and Grok workers on one task",
  "Crew dial switches between Solo, Hybrid, and Team agent setups",
  "Every step shows in the chat: files read, searches, edits, writes, and commands",
  "Per-project conversations stay in your project folders on this computer",
  "Built-in browser keeps sign-ins between launches",
  "Desktop stays free forever. Maya 1.0 runs on monthly credits from $20"
]
category: "Development"
pricing: "Freemium"
alternativeTo: "Orca"
checkItUrl: "https://www.octron.ai"
---

[Octron](https://www.octron.ai) runs your existing coding agents on one task in one workspace. Maya 1.0 coordinates. Claude Code, Codex, Antigravity, and Grok work as crew members. The desktop app is free forever, with no subscription required.

## How does Octron compare to Orca?

Orca runs a fleet of parallel coding bots in separate worktrees. Octron puts several agents on the same task in one shared conversation. A dial in the crew panel switches between Solo, Hybrid, and Team modes, so one agent can work alone or a coordinator can hand pieces to workers.

## Watch every step before the answer lands

Octron streams the work, not just the result. The chat shows each file an agent reads, searches, edits, or writes. It shows every command the agent runs. One session screenshot reads "Working 52s" above "Edited 3 files, read a file, searched". You see the receipts while the run continues, then the final answer.

Conversations keep to their project folders. Switch projects and the threads switch with them. Take a task by voice or by keyboard. The message box carries the microphone button next to the model picker.

## Give the crew a browser that remembers

Octron ships its own browser. Sign-ins persist between launches, so an agent that checks a staging site or a docs page stays logged in across sessions. No separate browser window, no copied cookies, no re-login dance before each run.

Plugins extend what the agents can do. A script can ask Octron for work through the documented API. Your own program can build on Octron the same way.

## Run it where the work already lives

Octron works on your computer and makes no backup of it. Prompts and files leave the machine only when a feature sends them, for example when an agent passes what it read to its model. Quattrobit does not sell personal data. It does not train general-purpose models on your content.

Install on macOS needs Apple silicon and macOS 15 or later. Windows 11 and Ubuntu 24.04 builds sit in beta. One command installs the app and the `octron` terminal command on Mac and Linux:

```sh
curl -fsSL https://octron.ai/install.sh | sh
```

## What it costs and where it falls short

The desktop stays free. You bring your own Claude, Codex, Grok, or Antigravity subscriptions and pay those providers as today. Maya 1.0, the built-in model, runs on credits. Lite costs $20 per month for 2,000 credits. Pro costs $50 for 5,000 credits plus 10 percent bonus credits on top-ups. Max costs $100 for 10,000 credits plus 20 percent.

The source code is not public. The [public repo](https://github.com/Quattrobit-io/octron) holds issues and release notes only, so you cannot audit the harness or fork it. Mobile apps are coming soon per the launch post, not shipped today. Windows and Linux builds carry a beta label.

## Who should install Octron

Install Octron if you already pay for two or three agent subscriptions and keep copying context between their windows. One workspace holds the projects, one crew panel holds the agents, and the chat shows every edit as it happens.
