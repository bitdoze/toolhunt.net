---
title: "Tern Projects: one sidebar for every coding agent in Tern"
publishedDate: 2026-12-23
logo: "/images/mac/tern-projects-logo.png"
uiImage: "/images/mac/tern-projects-ui.png"
description: "Rust sidebar plugin for Tern that indexes OMP, Claude Code, Codex, Pi, OpenCode, and Cursor chats in one panel. It adds FTS5 search across harnesses, hybrid local and remote projects, and PR chips from gh."
keyFeatures: [
  "Native sidebar inside Tern, toggled with Shift+Cmd+B",
  "One index across OMP, Claude Code, Codex, Pi, OpenCode, and Cursor",
  "SQLite FTS5 full-text search over every harness history",
  "Hybrid projects mix local folders with SSH and Tailscale hosts",
  "Open chats show Working, Needs you, Done, or Failed per session",
  "Pull request chips from gh on chats and projects, cached locally"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://tern-projects.thegeneralist01.com/"
---

[Tern Projects](https://tern-projects.thegeneralist01.com/) (57 GitHub stars, MIT, plugin v0.2.25) is a Rust sidebar plugin for Tern. One panel indexes open chats from OMP, Claude Code, Codex, Pi, OpenCode, and Cursor, then searches all six histories through SQLite FTS5.

## How does Tern Projects compare to T3 Code?

T3 Code gives agents a separate web and mobile control plane. Tern Projects lives inside Tern beside your shells, splits, and files. It indexes all six harnesses in one sidebar and follows every tab and session in the window.

## Install the sidebar in Tern

Run one command inside Tern:

```bash
tern plugin install github.com/thegeneralist01/tern-projects
```

Press `Shift+Cmd+B` on macOS (`Ctrl+Shift+B` on Windows and Linux) to show or hide the sidebar. First start writes that binding into Tern `settings.json` unless you already bound the chord. Tern fetches the plugin and builds the background Rust engine on first load. Cargo and your platform C build tools must sit on the host PATH. macOS builds select the SDK through `xcrun --sdk macosx`.

## Find work across harnesses and machines

- **Open chats stay live.** Each chat carries a color and a state: Working, Needs you, Done, or Failed. Click a row and Tern focuses that session. A fuzzy switcher and chat cycling move you through the list from the keyboard.
- **Search every history in one place.** FTS5 search spans all six harnesses. Scope results to the current worktree, one repository, or all history. A read-only preview drawer shows a chat result without launching an agent.
- **Projects mix local and remote folders.** Curate multi-folder projects with icons, a primary folder, and retained memberships. Pin chats per project. Hybrid projects hold local folders and remote folders side by side.
- **Remote hosts connect over SSH or Tailscale.** Read hosts from `~/.ssh/config` with `Include` globs, Tailscale peers, Tern saved hosts, or any `user@host` destination you type. Mirror and resume sessions over `ssh -t`. Spawn a new chat anywhere with `Shift+Cmd+N` and pick the place in one dialog.
- **Pull requests ride along.** PR chips on chats and projects show numbers, checks, draft state, and merged or closed status from `gh`. Projects refreshes them on demand and caches the last values.

## Worktrees, profiles, and updates

Optional OVNFS disposable checkouts add preview, apply, and remove steps around temporary workspaces. Custom profiles store a command plus a default profile per chat, so you pick a model or flag set at spawn time. Update checks run at plugin startup and every 15 minutes after that. Manual approval gates each install by default. Automatic installation stays opt-in and tries at most once per version. The history index rebuilds from source chats, so deleting the cache costs search time and nothing else.

## What it costs and where it falls short

Tern Projects is free and open source under MIT at [github.com/thegeneralist01/tern-projects](https://github.com/thegeneralist01/tern-projects). You need Tern installed first, since the plugin lives inside that terminal. At 57 stars and v0.2.25, the project stays young. The in-app installer refuses to run while permanent chat deletion stays active in Projects settings.

## Who should install Tern Projects

Install Tern Projects if Tern already hosts your shells and you run two or more agent CLIs across local folders and remote machines. Docs live at [tern-projects.thegeneralist01.com](https://tern-projects.thegeneralist01.com/).
