---
title: "Sheprd: native Herdr client for parallel coding agents"
publishedDate: 2026-12-22
logo: "/images/mac/sheprd-logo.png"
uiImage: "/images/mac/sheprd-ui.png"
description: "Native Rust and GPUI client for Herdr on macOS, Windows, and Linux. It runs Claude Code and Codex in separate Git worktrees, tracks who needs an answer, and reviews diffs in one window."
keyFeatures: [
  "Rust and GPUI desktop app that connects to your local Herdr daemon",
  "Separate Git worktree per agent from the New Worktree menu",
  "Native chat per session with agent switching in one conversation",
  "Review Changes pane: leave line notes, then send them all at once",
  "Checkpoints restore any earlier turn; Pull Requests view spans repositories",
  "Demo mode runs an eight-host setup with no account connected"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://sheprd.org"
---

[Sheprd](https://sheprd.org) (2.5k GitHub stars, Apache-2.0) is a native Rust and GPUI client for Herdr on macOS, Windows, and Linux. It gives Claude Code and Codex separate Git worktrees, shows which agent needs an answer, and reviews changes without leaving the window.

## How does Sheprd compare to running Herdr in a terminal?

Herdr in a terminal gives you panes and raw output. Sheprd renders the same sessions natively, adds a native chat per agent, and puts worktree summaries, checkpoints, and diff review in one window.

## What Sheprd does with a repository

- **Start in a worktree.** Run `sheprd open .` on a repo, then pick **File → New Worktree**. Each worktree holds its own files. One agent fixes a bug while another builds a feature in the same repository.
- **Follow the work.** Run an installed agent in a terminal, or open a native chat. Sheprd watches tool calls, queues follow-ups, and steers a supported agent mid-turn. You can switch agents inside one conversation for a second opinion.
- **Review the result.** Open **Review Changes**, click beside a line, and leave a note. Send all notes to the agent in one batch. Checkpoints restore any earlier turn. The **Pull Requests** view tracks checks and review requests across repositories.
- **Try it with no account.** Pick **Help → Try the Demo**, or run `sheprd --demo --preset warrior`. Demo mode loads a simulated eight-host setup in a separate profile. **Exit Demo** closes it and leaves your sessions alone.

## What Sheprd costs and where it falls short

Sheprd is free and open source under Apache-2.0. macOS installs with `brew install sheprd-labs/tap/sheprd`. Linux uses `curl -fsSL https://sheprd.org/install.sh | sh`. Windows uses a PowerShell installer, and Nix users run `nix run github:sheprd-labs/sheprd`. Desktop releases bundle `herdr-core` for local terminals. Closing Sheprd leaves those terminals running. You can attach existing Herdr 1 sessions, or choose tmux as the terminal backend. The iPhone and iPad apps sit on TestFlight and the App Store. Android stays in closed beta. At 2.5k stars, the project is young next to Herdr itself.

## Who should install Sheprd

Install Sheprd if Herdr already runs your agents and you want a native window over it: worktrees, native chat, and batched line-note review. Docs live at [sheprd.org/docs](https://sheprd.org/docs/). Source sits at [github.com/sheprd-labs/sheprd](https://github.com/sheprd-labs/sheprd).
