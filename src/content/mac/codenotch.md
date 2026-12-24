---
title: "Codenotch: Claude Code and Codex usage rings at your screen edge"
publishedDate: 2026-12-24
logo: "/images/mac/codenotch-logo.png"
uiImage: "/images/mac/codenotch-ui.png"
description: "Swift macOS app that pins each coding assistant's usage limit to a screen-edge notch. Rings cover Claude Code, Codex, Cursor, and more than 20 providers, show reset times on hover, and flag sessions that wait on you."
keyFeatures: [
  "Usage rings for Claude Code, Codex, Cursor, Copilot, and local Ollama",
  "Hover shows limit windows and reset times per provider",
  "Spinning arc marks a working session, amber pulse marks a blocked one",
  "Two Claude Code logins get separate rings via CLAUDE_CONFIG_DIR",
  "Phone app mirrors percentages over local Wi-Fi only, QR pairing in 5 minutes",
  "Signed, notarized DMG with self-update on macOS 15 or later"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://github.com/vinzdg/codenotch"
---

[Codenotch](https://github.com/vinzdg/codenotch) (3.2k GitHub stars, MIT) is a Swift macOS app that pins coding-assistant usage to a black notch on your screen edge. Each ring shows how much of a limit you burned. Hover a ring for reset times.

## How does Codenotch compare to checking /usage in each CLI?

Codenotch reads the same current session window Claude Code's own `/usage` leads with, so the two never disagree. It adds Codex 5-hour and weekly windows, Cursor, Copilot through your `gh` session, and local Ollama models to the same row of rings.

## What each ring reads

- **Claude Code borrows your existing sign-in.** Codenotch tries Claude Desktop's cached usage response first, then the installed `claude` command's own `/usage`, then the OAuth token in the login keychain. A second login under `CLAUDE_CONFIG_DIR=~/.claude-work` gets its own Claude (work) ring, with separate limits and sessions.
- **Codex shows every window your account has.** The local Codex sign-in drives the 5-hour and weekly limits, plus extra limit windows when the account carries them.
- **Cursor and Copilot need no new sign-in.** Cursor reads the signed-in session in its local SQLite state or the `cursor-agent` login. Copilot calls GitHub's quota endpoint with your `gh auth login` session.
- **Local models get a cell each.** Ollama loads in automatically, one cell per loaded model, with RAM, VRAM, unload time, and context on hover. LM Studio arrives through its SDK socket on port 1234. oMLX arrives on port 8000 from `~/.omlx/settings.json`. Settings lists providers in notch order. Drag a handle to reorder them.
- **Working or waiting, at a glance.** A thin arc spins inside a ring while a session stays busy. The ring pulses amber when a session blocks on you. Hover any ring for every live session by name, where it runs, and what it wants.

## Pair your phone over local Wi-Fi only

Settings, then Phone, then Connect a Phone shows a QR code with a five-minute countdown. Scan it with the Codenotch phone app on iOS or Android, or paste the link. Each code works once and expires in five minutes. Both devices sit on the same Wi-Fi network. The Mac server answers local-network addresses only and rejects requests routed over the internet. The phone reads the same percentages, reset times, and session states the notch displays. It never receives tokens, credentials, or raw API responses. Remove a phone under Settings, then Phone, and Codenotch deletes its credentials at once.

## What it costs and where it falls short

Codenotch costs nothing under MIT. The disk image is signed, notarized, and self-updating, a universal binary for macOS 15 or later. Most providers borrow a credential from a tool already signed in on your Mac. DeepSeek, MiniMax, and QianwenAI ask for an explicit sign-in inside Codenotch's own WKWebView. None of them opens a browser cookie store. A Rust and Tauri 2 port for Windows lives in the repo's `windows/` folder.
