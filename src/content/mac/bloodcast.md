---
title: "Bloodcast: a tiny launcher written in Blood"
publishedDate: 2026-12-30
logo: "/images/mac/bloodcast-logo.png"
uiImage: "/images/mac/bloodcast-ui.png"
description: "MIT launcher (102 GitHub stars) written in Blood for macOS 15 and Linux. The 6.5 MB Mac zip opens apps, converts units, moves windows, and keeps the last 60 clipboard copies in memory only."
keyFeatures: [
  "MIT license, free and open source, written in Blood, the language from the OpenCode team at anomalyco",
  "6.5 MB Mac zip in version 0.1.4, and about 3 MB Linux packages for Intel and ARM",
  "Option+Space opens search from any app, and Cmd+K lists what else a result can do",
  "Clipboard history holds the last 60 copies in memory and never writes them to disk",
  "Typing handles math, unit and currency conversion, dates, timers, window moves, and shell commands",
  "Installs with brew install --cask chloevpin/tap/bloodcast on macOS 15 or later"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Raycast"
checkItUrl: "https://github.com/ChloeVPin/Bloodcast"
---

[Bloodcast](https://github.com/ChloeVPin/Bloodcast) (102 GitHub stars, MIT) is a launcher written in Blood for macOS 15 and Linux. The Mac zip weighs 6.5 MB in version 0.1.4. Press Option+Space, type a few letters, press Return.

## How does Bloodcast compare to Raycast?

Raycast packs extensions, cloud sync, and a store behind one launcher. Bloodcast packs typed commands and in-memory history into a 6.5 MB zip with no account and no telemetry. Your clipboard copies and your search history never touch disk. Raycast wins on third-party extensions. Bloodcast wins on size, offline behavior, and how much the search box itself can do before you open anything.

## Clipboard history that stays in memory

Bloodcast keeps the last 60 copies in memory only. Nothing goes to disk and nothing leaves the machine. Images count too, with the newest images capped at 16 MB together. Finder file copies remember the path only, so a moved or deleted file cannot paste. Pin up to 40 copies with Cmd+F and they stay on top until Bloodcast quits. Settings can pause history, exclude apps or images, and forget each copy after an hour, 8 hours, a day, or a week. The menu bar bolt pauses history too.

Search history stays off disk as well. Press Up right after opening and you get your last search, then the one before it. Paste As in Cmd+K transforms a copy first: uppercase, snake_case, sorted lines, indented JSON, URL-encoded, Base64, or a color written as RGB or HSL. Copy Text in Image reads text out of a copied image line by line.

## What you can type

Type `?` and Bloodcast lists its own grammar. Sums like `1,000 x 3` and `sqrt(81)` calculate in line. `500 km to mi`, `100 Mbps to MB/s`, and `time in tokyo` convert units, amounts, and time zones. Currency rates need one opt-in switch in Settings, Search. Timers, alarms, stopwatches, and window commands like `left half` run from the same box. A timer keeps the Mac awake by itself and survives a quit, reporting anything it missed at the next start.

Type `>` plus a command and Bloodcast runs it in zsh from your home folder. Output lands line by line. Cmd+. stops the command the way Ctrl+C stops a terminal job, and a second Cmd+. forces it. Esc leaves the command running in the background, and Bloodcast tells you when it finishes. Recent commands appear under `>` and past commands never reach disk. `ssh` lists hosts from `~/.ssh/config` and connects in your terminal. File search starts at three letters, and `~/Documents/ta` walks your folders with Tab. Cmd+P narrows clipboard history, files, or emoji to one kind.

## Keys, aliases, and links

Cmd+K opens the action menu for the selected result, and typing picks a line in that menu. Cmd+1 through Cmd+9 run results directly. Cmd+Return does the next most useful thing: show in Finder, or copy without pasting. Settings, Shortcuts records up to 31 extra shortcuts besides the toggle, plus short aliases like `dc` for Discord that pin a result first. Links like `bloodcast://clipboard` display views from other apps and scripts. A link never runs anything by itself, and it cannot fill in a command after `>`. On Linux the CLI covers the same job with `bloodcast open clipboard` and `bloodcast search 10 km to mi`.

## Install it and know the catch

Homebrew installs the right Mac build for Apple silicon or Intel:

```bash
brew install --cask chloevpin/tap/bloodcast
```

Linux takes a `.deb`, an `.rpm`, or a tarball for Intel and ARM at about 3 MB each. Liquid Glass rendering needs macOS 26. The app itself runs on macOS 15. Bloodcast is not notarized because the project has no paid Apple Developer membership, so macOS blocks each downloaded copy until you choose Open Anyway in System Settings, Privacy and Security. Building from source with Blood 0.0.23 on an Apple silicon Mac skips that block, since nothing was downloaded.

## Who should install Bloodcast

Install Bloodcast if you live in a launcher, copy sensitive text all day, and dislike history files on disk. You get a 6.5 MB Blood binary that opens apps, runs shell commands, moves windows, and forgets your clipboard when it quits.
