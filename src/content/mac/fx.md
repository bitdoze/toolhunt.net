---
title: "fx: tiny native coding agent in Zig with scrollback output"
publishedDate: 2026-12-25
logo: "/images/mac/fx-logo.png"
uiImage: "/images/mac/fx-ui.png"
description: "Native coding agent CLI written in Zig as one 7.54 MiB binary with no runtime to install. It prints into your terminal scrollback, runs commands in your login shell, and checks risky actions in auto permission mode."
keyFeatures: [
  "One Zig binary at 7.54 MiB, no runtime, macOS and Linux on x86_64 and arm64",
  "fx ask runs one request from CI, with --json final_output for scripts",
  "fx acp serves editors over stdio, and libfx embeds the core in JavaScript apps",
  "Auto mode runs edits and tests alone, then checks risky actions for prompt injection",
  "Sessions under ~/.fx/sessions resume with fx -c after context compaction",
  "Skills from .fx/skills and .agents/skills, MCP servers, and nested AGENTS.md files"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://fx.sh"
---

[fx](https://fx.sh) (4,416 GitHub stars, Apache-2.0) is a coding agent CLI from Vercel Labs written in Zig as one 7.54 MiB binary. No runtime installs beside it. The conversation prints into your terminal scrollback instead of taking over the screen.

## How does fx compare to Claude Code and OpenCode?

Claude Code and OpenCode redraw the full terminal screen for each reply. fx prints each line into scrollback, so tmux copy mode, terminal search, and copy keep working on the transcript. One native binary replaces the JavaScript runtime those agent CLIs carry.

## What the binary does on a project

- **Reads, edits, and delegates.** fx finds, reads, and edits files, runs shell commands, searches the web, and reads URLs. It delegates subtasks to subagents. A dev server or file watcher keeps running while fx works.
- **Runs your login shell.** Commands run with your aliases, functions, and PATH. fx runs your startup files once, reuses that result until one changes, and passes AI_AGENT=fx to every command it spawns.
- **Checks risky actions.** The default auto mode runs routine edits and tests without asking. A model checks anything else for prompt injection and malicious behavior, and fx holds the action when the check flags a problem. Switch to ask per action, or full-access to skip checks.
- **Keeps sessions on disk.** Conversations save under ~/.fx/sessions/. Run fx -c from a project to resume. Unsent input saves a moment after you stop typing, and compaction keeps the full text on disk for later lookup.

## Script it, embed it, wire your setup

Run `fx ask "explain the changes in this repository"` for one request without the interactive shell. Add `--json` and read `final_output` with jq in CI. The command exits nonzero when the request fails.

Editors connect through `fx acp` over stdio. JavaScript apps embed the same core through libfx on npm, with `createFxAgent()` for the agent and `createFxTerminal()` for the terminal. The WebAssembly build stays experimental.

Skills load from `.fx/skills` and `~/.fx/skills`, plus the shared `.agents/skills` folders. The model sees each skill name and description first, then reads full instructions on demand. MCP servers connect with `/mcp add slack` or `fx mcp`. Project instructions come from nested AGENTS.md files and ~/.fx/AGENTS.md. fx skips other tools skill folders such as .claude/skills.

Sign in to Vercel AI Gateway, Google AI Ultra, a Gemini API key, ChatGPT, or Grok. Or point fx at Ollama or OpenRouter through any OpenAI compatible endpoint. CI rejects pull requests when `fx help` or `fx status --json` passes 2 ms on Linux.

Install it with one curl line:

```bash
curl -fsSL https://fx.sh/setup.sh | bash
```

The installer puts fx in ~/.local/bin on macOS and Linux. Run `fx upgrade` to install a release on demand.

## What it costs and where it falls short

fx is free and open source under Apache-2.0 at [github.com/vercel-labs/fx](https://github.com/vercel-labs/fx). The site labels the v0.0.21 build experimental. fx checks for updates in the background, so disable that check on locked down machines before a long unattended run.

## Who should install fx

Install fx if you live in tmux, script agent runs from CI, or embed an agent core in your own app and want one small Zig binary for all three.
