---
title: "Zoes: parallel coding agents in Git worktrees on one desktop"
publishedDate: 2026-12-22
logo: "/images/mac/zoes-logo.png"
uiImage: "/images/mac/zoes-ui.png"
description: "Open-source Rust ADE that runs Claude Code, Codex, Cursor CLI, and OpenCode in parallel, each in its own Git worktree, with one approval inbox and per-turn diff review."
keyFeatures: [
  "Native Rust desktop app for macOS 13+, Linux, and Windows under MIT",
  "One Git worktree per agent from a branch or pull request",
  "Approval inbox: allow once, deny, or open the chat, across all projects",
  "Board queue assigns an agent per ticket with a concurrency cap",
  "Delegate from one chat: Claude Code hands tests to Codex and reports back",
  "Rewind any turn, files included, then stage, commit, and push a PR"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://zoes.dev"
---

[Zoes](https://zoes.dev) (183 GitHub stars, MIT) is a Rust desktop app that runs Claude Code, Codex, Cursor CLI, and OpenCode in parallel. Each agent gets its own Git worktree. You approve commands from one inbox and read each diff beside the chat.

## How does Zoes compare to T3 Code?

T3 Code centers browser and phone steering from a TypeScript control plane. Zoes centers a desktop workspace: one worktree per agent, a Board queue per ticket, and an approval inbox across projects. Both drive the CLIs you already run locally.

## What Zoes runs and where

- **Worktrees keep edits apart.** Start a worktree from a branch or a pull request. Each agent edits its own copy of the files. Your checkout stays untouched.
- **The Board queues work.** Assign an agent to each ticket and set how many run at once. Cards move as agents start, need an answer, or finish.
- **One chat delegates.** Ask Claude Code to hand the tests to Codex while it implements the fix. Follow both sessions, and results land back in the original chat.
- **Hosts stay remote.** Connect a Mac, a Linux box, or a Windows PC over SSH. Start builds there and follow them from your desk. Pair an iPhone over Tailscale and pick sessions up on the phone.

## How Zoes reviews and unblocks agents

- **One approval inbox.** See which agents wait across projects. Allow a command once, deny it, or open the conversation first.
- **Inspect a single turn.** Read what changed after one prompt. Rewind the chat and choose whether to restore the files too. Checkpoints keep the earlier state.
- **Review and open the PR.** Stage changes, commit, and push from the session. Send a failed check or a review comment back to the agent and it loops on the same worktree.

## What Zoes costs and where it falls short

Zoes is free and open source under MIT. macOS 13 or newer installs with `brew tap usezoes/tap`, then `brew install --cask usezoes/tap/zoes`. The Mac download is signed and notarized for Apple silicon and Intel. Linux installs with `curl -fsSL https://zoes.dev/install.sh | sh` (x86-64, glibc 2.35 or newer). Windows ships an installer for your user account. Linux and Windows builds are unsigned. The iPhone companion is a TestFlight beta and pairs over Tailscale. Zoes runs the agent CLIs on your machine, so you install and sign in to Claude Code, Codex, Cursor CLI, OpenCode, or Pi yourself. At 183 stars, the project is young.

## Who should install Zoes

Install Zoes if you run two or more agent CLIs on one repo and keep losing track of approvals, worktrees, and diffs. Docs live at [zoes.dev/docs](https://zoes.dev/docs/). Source sits at [github.com/usezoes/zoes](https://github.com/usezoes/zoes).
