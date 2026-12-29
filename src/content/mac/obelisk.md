---
title: "Obelisk: queryable memory for coding agents"
publishedDate: 2026-12-29
logo: "/images/mac/obelisk-logo.png"
uiImage: "/images/mac/obelisk-ui.png"
description: "AGPL-3.0 memory layer (1,055 GitHub stars) that indexes transcripts from 17 coding agents into one local SQLite and FTS5 store. Query past sessions from any agent with `/obelisk`, or sync machines over Tailscale."
keyFeatures: [
  "Transcripts from 17 agents (Claude Code, Codex, OMP, OpenCode, Pi, Kimi Code, and more) in one SQLite and FTS5 index",
  "`/obelisk <question>` skill runs millisecond JS and SQL queries over past sessions",
  "Human-approved durable memories that agents read back in later sessions",
  "`obelisk serve` hub syncs laptops and devboxes over Tailscale or LAN with token auth",
  "`obelisk trace` exports sessions to USF v1, Harbor ATIF 1.8, and Hugging Face STS formats",
  "Desktop app for browsing sessions and traces, plus a CLI with zero runtime dependencies"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://obelisk.antinomie.org"
---

[Obelisk](https://obelisk.antinomie.org) (1,055 GitHub stars, AGPL-3.0) indexes transcripts from 17 coding agents into one local SQLite and FTS5 store at `~/.obelisk/obelisk.sqlite`. Your agents query that store with `/obelisk <question>`. The first build takes about 5 seconds for 100 sessions. Later runs update the index as new transcripts land.

## Why do your agents forget last week's bug fix?

Each harness stores its own transcript in its own format and folder. Claude Code, Codex, OMP, and OpenCode never read each other's history. Obelisk parses all 17 formats into one archive. A question about an old auth fix returns the session, the files it touched, and the reasoning. The agent matters less than the archive.

## Ask questions across every past session

The `/obelisk` skill runs millisecond JS and SQL queries against the local index. Ask which sessions touched a file most often. Pull the recent tool calls that failed and the task each one belonged to. Ask what each subagent concluded in a review workflow. The skill also maintains durable memories. You approve each memory before an agent stores it. Later sessions read those memories back instead of re-deriving them from raw transcripts.

The CLI covers the same store from a terminal. `obelisk --search "auth token refresh"` searches every synced machine. `obelisk --local --search "local-only check"` stays on the current index. Node 22.13 or later runs the CLI on its built-in `node:sqlite`. The CLI carries zero required runtime dependencies. An optional `@parcel/watcher` install speeds up file watching. A polling fallback covers machines without it.

## Sync one archive across your machines

Run `obelisk serve start --tailscale --machine-name Studio-Hub` on a hub machine. The command binds the Tailscale IP, loopback, or a private LAN address. Each laptop or devbox joins with the onboarding command the hub prints. A zero-root background daemon on each machine syncs continuously. Every machine then queries the same unified history. The sync token in the `remote set` command gates access to the hub. Treat that token like a password.

## Export traces that outlive the harness

`obelisk trace` exports, converts, and imports sessions across formats. It writes USF v1, Harbor ATIF 1.8, and Hugging Face STS files. It also reads raw transcripts back in. You can inspect an exported trace without reopening the agent that produced it. The desktop app browses sessions and traces in a window. That app is Electron, so the CLI stays the daily driver. The desktop app suits occasional browsing.

## What it costs and where it falls short

Obelisk is free under AGPL-3.0. Install the CLI with npm:

```sh
npm install --global @obelisk-apps/cli
obelisk install
```

`obelisk install` sets up the `/obelisk` skill through the skills installer. A shell installer and a Nix flake cover macOS, Linux, and WSL. Nix packages include the app, the CLI, and the skill for `aarch64-darwin` and `x86_64-linux`. The index lives on your disk. Sync sends queries and transcripts to your own hub over Tailscale or LAN. No vendor cloud sits in the middle.

## Who should install Obelisk

Install Obelisk if you run two or more coding agents and keep re-explaining decisions. It pays off most when a bug fix from March lives in a Codex transcript and you ask Claude Code about it in December.
