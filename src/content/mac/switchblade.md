---
title: "Switchblade: a Blood launcher with an MCP server"
publishedDate: 2026-12-30
logo: "/images/mac/switchblade-logo.png"
uiImage: "/images/mac/switchblade-ui.png"
description: "MIT launcher (648 GitHub stars) written in Blood for macOS 15, Windows 11, and Linux. It searches apps and files, copies typed answers with Return, queues clipboard clips, and exposes switchblade ctl plus an MCP server."
keyFeatures: [
  "MIT license, free and open source, written in Blood for macOS 15, Windows 11, and Linux x64",
  "Signed and notarized Mac build that updates itself, installable with brew install --cask anomalyco/tap/switchblade",
  "Typed answers for sums, discounts, time zones, and temperature conversions copy on Return",
  "Clipboard history searches by app or day, queues several clips, and skips password managers",
  "Storage view and app uninstaller for macOS, with a Deep Clean option that runs Homebrew zap",
  "Script it with switchblade ctl or connect a coding agent with switchblade mcp"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Raycast"
checkItUrl: "https://anoma.ly/switchblade/"
---

[Switchblade](https://anoma.ly/switchblade/) (648 GitHub stars, MIT) is a launcher written in Blood for macOS 15, Windows 11, and Linux. The Mac build is signed, notarized, and updates itself. You can also try the launcher in your browser before installing anything.

## How does Switchblade compare to Raycast?

Raycast centers on extensions and cloud accounts. Switchblade centers on typed answers, agents, and disk cleanup in one local binary. The same search box ranks apps, files, settings, and commands by what you actually use, then copies a computed answer when you press Return. Coding agents get two doors in: `switchblade ctl` scripts the launcher from a shell, and `switchblade mcp` connects an agent to it directly. Raycast wins on its extension store. Switchblade wins when you want a launcher that answers, cleans disk, and takes MCP commands with no account attached.

## Answers, clipboard, and windows

Type `20% off 150`, `72 F to C`, or `3pm pst in est` and press Return to copy the result. Clipboard history finds a clip by the app it came from or the day you copied it. Queue several clips and paste them in one go. History lives in files only your account can read, and Switchblade skips password managers on purpose. That storage choice differs from memory-only rivals: clips survive a restart here.

Window commands snap windows into place and switch between open windows without leaving the launcher. Everyday rows cover emoji, snippets, Quicklinks, translation, weather, and timers. The summon hotkey defaults to Alt+Space on X11 and on Wayland compositors with the GlobalShortcuts portal. Where that portal is missing, you bind a compositor shortcut to `switchblade --toggle`.

## Storage, uninstall, and extensions

The macOS Storage view shows what fills your disk. The uninstaller removes an app and the files it leaves behind. Read the warning before you use either: normal uninstall moves apps to Trash, Homebrew removals delete for good, and the optional Deep Clean runs Homebrew `--zap`, which can delete data outside the list you reviewed. Review first, then clean.

Extensions come in two shapes. Add commands with a plain text file, or write sandboxed WebAssembly plugins in Blood. Docs in the repo cover deep links, plugin authoring, settings sync, and migration guides from Raycast or Alfred. Pull requests stay limited to collaborators, so forks carry the contribution path for now.

## Install it

Homebrew installs the Mac build on Apple silicon with macOS 15 or newer:

```bash
brew install --cask anomalyco/tap/switchblade
```

Linux builds ship as AppImage, DEB, RPM, and AUR packages for x64, and need glibc 2.38 or newer. Windows 11 x64 gets an Authenticode-signed installer. The repo opened on 28 December 2026 and already sits at version 0.1.16, so expect fast releases and the odd rough edge. Intel Macs get no build in the current download table.

## Who should install Switchblade

Install Switchblade if you want one Blood binary for apps, typed answers, clipboard queues, disk cleanup, and agent control through MCP. Pair it with the browser demo first, then install the notarized Mac build.
