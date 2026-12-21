---
title: "Pebrel: GPU terminal, SSH workspace, and AI CLI hub in Rust"
publishedDate: 2026-12-21
logo: "/images/mac/pebrel-logo.png"
uiImage: "/images/mac/pebrel-ui.png"
description: "GPU terminal in Rust and GPUI for macOS, Windows, and Linux with split panes for Claude Code, OpenCode, and Codex, plus built-in SSH, SFTP, and Git."
keyFeatures: [
  "Rust and GPUI terminal with draggable split panes and saved layouts",
  "Hook signals track Claude Code, OpenCode, and Codex activity per pane",
  "Built-in SSH hosts, jump hosts, SFTP transfers, and Git/SVN panels",
  "Completion engine reads Git branches, project scripts, and SSH aliases",
  "Live-reloading Lua config with TOML compatibility",
  "Android companion app with QR pairing over a self-hosted relay"
]
category: "Development"
pricing: "Free"
alternativeTo: "iTerm2"
checkItUrl: "https://pebrel.com"
---

[Pebrel](https://pebrel.com) (4.1k GitHub stars, GPL-3.0) renders a Rust and GPUI terminal on the GPU for macOS, Windows, and Linux. It tracks Claude Code, OpenCode, and Codex panes from hook events instead of terminal text, then puts SSH, SFTP, and Git in the same window.

## Is Pebrel a replacement for iTerm2 for agent work?

Yes, if you run three or more agent CLIs at once. iTerm2 shows raw terminal output. Pebrel reads hook-driven progress and attention signals per pane, so a finished run and a blocked permission prompt look different at a glance.

## What Pebrel does inside one window

- **Agent panes with state.** Each Claude Code, OpenCode, or Codex pane gets a dedicated icon and activity state. Pebrel fires pane-scoped notifications when a run needs input. You can paste clipboard images into the agent and read answers in a native Markdown and LaTeX reader. No WebView renders the reply.
- **SSH and SFTP without a second app.** The host picker searches SSH config aliases and fields for the host name. Jump hosts and proxies sit in the same form. SFTP browsing and transfers run beside the terminal, and the file tree shows local Git and SVN status.
- **Completion with no plugins.** The built-in engine suggests Git branches, project scripts, SSH aliases, and files in the current directory. Inline, List, and Hybrid modes cover the three ways people actually finish commands.
- **Layouts you save once.** Drag splits, pin a sidebar or top tabs, and reload the layout next session. Themes go translucent. The config file is Lua with live reload, and TOML configs from older setups still load.

## What Pebrel costs and where it falls short

Pebrel is free and open source under GPL-3.0. The macOS download is a `.dmg` for Apple silicon and Intel. Preview builds carry an ad-hoc signature, so Gatekeeper may ask you to pick **Open Anyway** in System Settings on first launch. The Android app is a preview build. Pairing desktop sessions needs a relay you host yourself over SSH.

## Who should install Pebrel

Install Pebrel if your day is three agent panes, two SSH hosts, and a Git diff, and you keep switching apps to check each one. Docs live at [pebrel.com/docs](https://pebrel.com/docs/). Source sits at [github.com/Kuddev/pebrel](https://github.com/Kuddev/pebrel).
