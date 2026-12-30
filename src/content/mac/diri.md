---
title: "Diri: the coding agents you already use, in one fast app"
publishedDate: 2026-12-30
logo: "/images/mac/diri-logo.png"
uiImage: "/images/mac/diri-ui.png"
description: "Native Odin and Metal app for macOS 14 and later that runs Claude Code, Codex, Gemini, and 18 more CLI agents on your own accounts. Cold launch lands at 80 ms, and a background daemon keeps agents running after you quit."
keyFeatures: [
  "AGPL-3.0 license, free and open source in Odin and Metal for macOS, Linux, and Windows",
  "21 CLI agents on your own accounts, with Claude Code, Codex, and Gemini in the first row",
  "80 ms cold launch and 25 ms keystroke to screen in project benchmarks on an M4 Max",
  "114.5 MB at rest, 0.73 MB per extra thread, and 0.144% idle CPU on one core",
  "Background daemon resumes a crashed agent and survives quitting and hot-swap updates",
  "Imports chats and worktrees from T3 Code, Rex, and herdr in one click"
]
category: "Development"
pricing: "Free"
alternativeTo: "T3 Code"
checkItUrl: "https://diri.sh"
---

[Diri](https://diri.sh) (647 GitHub stars, AGPL-3.0) runs Claude Code, Codex, Gemini, and 18 more coding agents in one native app. You sign in with your own accounts. Cold launch to first frame takes about 80 ms.

## How does Diri compare to T3 Code?

T3 Code steers agent threads from a web and mobile control plane on your subscriptions. Diri puts native chats and real terminals side by side in one Odin and Metal app, then keeps the agents alive through a background daemon. Diri imports your existing T3 Code chats and worktrees in one click.

## One step, one page

A reply shows one step at a time in one place: the file the agent reads, the edit it makes, the tests it runs. The last page is the answer. Type `@Codex` inside a Claude Code chat for a second opinion without opening another app.

Run any agent in its own CLI in a real terminal whenever you want the raw view. ⌘F searches a chat or a terminal's whole history. ⌘Y finds an old conversation. Pinch out, or press ⌥⌘,, for a canvas of every session by project, with live chats and terminals in each tile.

## Agents start agents

One chat splits up a big job and starts child chats for search, sync, settings, and import. The parent waits for the others and checks their work. A child question lands in the chat you already have open, so you answer once and every agent sees the reply.

Schedules take plain words. Type `every weekday at 9, check CI` and Diri turns it into a cron job. Slack, GitHub, Linear, Sentry, or Vercel can start an agent too. Diri wakes a sleeping Mac to run a schedule on time. Each session can take its own Git worktree, with the diff beside the chat, and Diri removes the worktree after the merge.

## Walk away, keep working

Quit Diri and a background daemon keeps your agents working. Install a hot-swap update mid-run and nothing stops. An agent crashes mid-turn and Diri resumes it on its own. Approve a command, reply to a question, or start something new from your iPhone over your own Tailscale network. The iPhone app ships as a TestFlight beta for iOS 17 and newer.

Run agents on a server over SSH, or move a running session to a remote host with its branch, uncommitted changes, and conversation intact. Computer use lets agents click and type in Mac apps in the background while you watch each step and scrub back through the recording.

## The speed numbers

Project benchmarks ran on an M4 Max with a 120 Hz screen. Cold launch to first frame measured 70-85 ms. Open a chat measured 20-32 ms from key press. Keystroke to screen landed at 25 ms (p95). Scrolling a 2,000-message chat held 120 fps at 8.33 ms per frame.

Memory at rest measured 114.5 MB for the GUI at 1600 by 1000, and 138.0 MB with the daemon. Each extra thread costs 0.73 MB. Idle CPU sat at 0.144% of one core. Ghost weight 25 s after quit measured 0.00 MB.

## Install it

Homebrew installs the Mac build on macOS 14 or newer, Apple silicon and Intel both covered:

```bash
brew install --cask diri
```

Linux takes an AppImage or a .deb on x86_64 or arm64 with glibc 2.35 or newer. NixOS users run `nix run github:cristicretu/diri` on x86_64. Windows takes a setup file on x86_64. Mac builds carry free code signing from SignPath.io.

## What it costs and where it falls short

Diri is free and open source under AGPL-3.0, so forks carry copyleft terms. You still fund each agent subscription behind it. The iPhone app sits in TestFlight beta. Windows covers x86_64 only. Benchmark figures come from the project on one M4 Max, so rerun them on your own machine before you quote them.

## Who should install Diri

Install Diri if you run Claude Code, Codex, and Gemini side by side and lose runs every time you close a window. You get your real agents, your own accounts, and a daemon that keeps working while you walk away.
