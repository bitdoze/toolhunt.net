---
title: "Clove: skills, agents, and disk upkeep in one Mac app"
publishedDate: 2027-01-02
logo: "/images/mac/clove-logo.png"
uiImage: "/images/mac/clove-ui.png"
description: "MIT Swift Mac app (39 GitHub stars, version 4.4) that inventories every Claude Code, Codex, and Cursor skill on disk. It prices unused skills in tokens per session and lists running agents, MCP servers, and dev servers."
keyFeatures: [
  "MIT license, free and open source, native Swift for macOS 26, version 4.4",
  "Finds every SKILL.md in ~/.cursor, ~/.claude, plugins, project folders, and dotfiles-linked locations",
  "Cleanup reads agent history and prices skills unused for 30 days, 90 days, or six months in tokens per session",
  "Installs skills.sh skills into .agents/skills and links them into the agents you pick",
  "Running page lists live agent sessions, their MCP servers, dev servers, and Docker containers with memory",
  "Storage reads the disk at low priority, and Trash moves wait for your click with undo"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://github.com/keshav-exe/clove"
---

[Clove](https://github.com/keshav-exe/clove) (39 GitHub stars, MIT, version 4.4) is a native Swift app for macOS 26 that maps what your coding agents load. The home screenshot counts 259 skills, 20 instruction files, and 13 MCP servers across Claude Code, Cursor, and Codex. No account. No cloud copy.

## How does Clove compare to reading skill folders by hand?

Folders never tell you what a skill costs per session. Clove reads Claude Code, Codex, and Cursor history on your Mac. It flags skills unused for 30 days, 90 days, or six months. Then it prints the token load each unused skill adds to every session.

## Skills from every agent in one list

Clove finds every `SKILL.md` on the Mac. It looks in `~/.cursor` and `~/.claude`, plus plugins and project folders. Skills linked in from a dotfiles repo count too. Search names, descriptions, and groups in one field. Copy prompt-ready references such as `/animations` or `@nextjs`, never raw file paths. Pin the panel beside your editor with `⌘⇧K`, or drag a skill straight into a prompt. Group skills and copy a whole stack at once.

## Discover and install from skills.sh

Browse the skills.sh Top, Trending, and Hot lists, or search all of them. Read a skill's highlights and security audits before you install anything. One click puts one copy in `.agents/skills` and links it into the agents you pick. The layout matches `npx skills add`. Clove also checks installed skills for updates and updates them in place.

## Running agents, MCP servers, and containers

The Running page lists live agent sessions. It shows the MCP servers each session started and the dev servers they left behind. Every row carries the folder, the memory, and the exact command. Stop the sessions you are done with. Docker containers sit in the same list, from Docker Desktop, OrbStack, Colima, or Rancher Desktop. Start, stop, or restart one, or open it in your browser.

## Cleanup prices the unused pile

That home screenshot gives 47 unused skills and commands a price: 5,749 tokens loaded every session. It also lists 2.21 GB of old browsers and packages. Agent leftovers include old Chrome for Testing builds, idle `npx` installs, and unused Claude Code versions. Move items to the Trash in one click. Undo stays one click away.

## Storage and the rest of the Mac

Storage draws your disk as one bar by kind, to scale. Click a kind and Clove lists its biggest items, from old simulators to `node_modules` to agent history under Developer. Mark a folder Always Keep and scans never suggest it again. Scans run at low priority and a finished scan stays valid for 30 minutes. Clove never offers a whole agent folder such as `~/.claude` for cleanup. Caches go to the Trash first, and Recently cleared restores any of them. This Mac adds a health score, live processor and memory graphs, and battery wear. Press `⇧⌥Space` anywhere for search. `⌘1` to `⌘5` switch the menu bar panel blocks.

## Install

Run `curl -fsSL https://github.com/keshav-exe/clove/releases/latest/download/install.sh | bash`, or download the DMG from the version 4.4 release. The app needs macOS 26. Version 4.4 at 39 stars marks a young project. The skill, cleanup, and storage mechanisms work today. Expect the surface to move.
