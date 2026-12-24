---
title: "1git: native Git client for macOS with SSH worktrees"
publishedDate: 2026-12-24
logo: "/images/mac/1git-logo.png"
uiImage: "/images/mac/1git-ui.png"
description: "Native GPU-rendered Git client for macOS with tabs, Spaces, and worktrees across local and SSH repositories. It reviews text and image diffs, drafts commit messages through your own agent CLI or API key, and keeps credentials in Keychain and Git helpers."
keyFeatures: [
  "GPU-rendered native workspace for macOS 13 and Apple Silicon",
  "Tabs, Spaces, and worktrees across local and SSH repositories",
  "Text and image diffs with file and line selection before commit",
  "Commit graph with branches, tags, and multiple stashes",
  "AI commit drafts via OpenCode, Claude Code, Codex, or any API",
  "GitHub and GitLab accounts with pull and merge requests"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://git.1bye.dev"
---

[1git](https://git.1bye.dev) (138 GitHub stars, MIT) is a native Git client for macOS 13 or later on Apple Silicon. One GPU-rendered window holds repository tabs, Spaces, and worktrees for local folders and SSH hosts, with diffs you review file by file and line by line.

## How does 1git compare to GitHub Desktop and Fork?

GitHub Desktop centers on GitHub accounts and pull requests. Fork ships a polished native client with no SSH workspace view. 1git opens local folders and SSH hosts in one tabbed workspace, then adds worktrees and Spaces for parallel checkouts.

## Review, commit, and dig through history

- **Diffs with selection.** Text and image diffs show each change. Select whole files or single lines for the commit composer, so a formatting sweep stays out of a bugfix commit.
- **History you can scan.** The commit graph spans branches and tags. Multiple stashes sit beside the working tree instead of a stack you reorder by hand.
- **Editors by file type.** Open a changed file in the editor you picked for its type, from the same workspace. Keyboard shortcuts cover the repeat moves.

## Worktrees, SSH, and agent commit drafts

- **Spaces and worktrees.** Group repository tabs into Spaces. Add a worktree per branch and review two checkouts of one repo side by side. Remote macOS and Linux hosts join over SSH with your agent and SSH config.
- **Accounts stay local.** GitHub and GitLab connect through GitHub CLI sign-in or your own tokens. Credentials remain in Git credential helpers, SSH agents, and the macOS Keychain.
- **Commit messages from your agent.** Point 1git at OpenCode, ChatGPT, Claude Code, Codex, or any API. It sends only the selected changes to that provider. Anonymous usage events switch off under Settings, then Privacy.

Build it from source with Bun, Xcode, and Rust:

```bash
git clone https://github.com/1bye/1git.git
cd 1git
bun install --frozen-lockfile
bun run dev:app
```

## What it costs and where it falls short

1git is free and open source under MIT at [github.com/1bye/1git](https://github.com/1bye/1git). Builds still carry beta labels and stay unsigned, so Gatekeeper blocks the first launch until you open the app anyway. Apple Silicon only means Intel Macs sit this one out. At 138 stars the project is young, and the last release push landed in November 2026.

## Who should install 1git

Install 1git if you juggle worktrees across a laptop and SSH hosts and want one calm window for diffs, history, and commits.
