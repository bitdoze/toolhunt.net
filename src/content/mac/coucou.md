---
title: "Coucou: notch watcher for AI coding agents on macOS"
publishedDate: 2026-12-21
logo: "/images/mac/coucou-logo.png"
uiImage: "/images/mac/coucou-ui.png"
description: "Native Swift app for macOS 15+ that lives in the notch, shows live Claude Code and Codex edits, and approves agent permission prompts without switching windows."
keyFeatures: [
  "Lives in the macOS notch as a borderless NSPanel island",
  "Approves Claude Code permission prompts from the notch or Lock Screen",
  "Live edit ticker shows file names with +N -M diff counts",
  "Push-to-talk dictation pastes text anywhere, offline with Parakeet",
  "Bot-free call recording returns transcript, summary, and to-dos",
  "iPhone and Android companions mirror agent status to Live Activities"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://louis-cfm.github.io/coucou/"
---

[Coucou](https://louis-cfm.github.io/coucou/) (7.7k GitHub stars, MIT) is a native Swift app for macOS 15+ that lives in the notch and watches your coding agents. It shows live file edits from Claude Code and Codex, and you approve permission prompts from the notch or your iPhone Lock Screen.

## Can Coucou approve Claude Code permissions without switching windows?

Yes. Coucou installs a small `nb-hook` script that receives Claude Code hook events over a Unix socket. The hook waits for your click in the island, then answers the permission request. You never leave the app you are typing in.

## What Coucou watches and records

- **Live edits in the ticker.** Each file change shows the file name plus `+N -M` line counts. Tap the entry and Coucou opens the full diff. Codex, Cursor, Gemini CLI, and Antigravity feed the same island through hooks or lightweight pollers.
- **Approval from your phone.** Walk away from the Mac and Mochi moves to iPhone Live Activities, the Dynamic Island, and widgets. Siri can read you the state of a run. Android gets the same status mirror.
- **Dictation that stays on device.** Hold a key anywhere, speak, and release. Coucou pastes the text at your cursor. Parakeet handles speech recognition offline, so dictation works without a cloud account.
- **Meeting notes with no bot.** Record a call on the Mac and Coucou returns a transcript, a summary, and a to-do list. No meeting bot joins Zoom or Meet as a participant.

## What Coucou costs and where it falls short

The Mac app is free and open source under MIT. Install it with Homebrew or download the `.dmg` from [GitHub Releases](https://github.com/Louis-CFM/coucou/releases). Coucou Cloud costs $9/month for hosted sync and extras. The app needs macOS 15 or newer. Macs without a notch get a small window at the top of the screen instead. Agents without hook support only report status through pollers, so approvals stay in their own window.

## Who should install Coucou

Install Coucou if you run Claude Code or Codex all day and keep alt-tabbing to answer a permission prompt. The project sits at [github.com/Louis-CFM/coucou](https://github.com/Louis-CFM/coucou).
