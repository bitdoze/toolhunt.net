---
title: "Tinycast: a Swift launcher under 100 MB of RAM"
publishedDate: 2026-12-30
logo: "/images/mac/tinycast-logo.png"
uiImage: "/images/mac/tinycast-ui.png"
description: "AGPL-3.0 Swift launcher (11,223 GitHub stars) for macOS 26 on Apple silicon, built with SwiftUI and AppKit and zero dependencies. The project claims under 100 MB of RAM, on-device dictation, and unlimited local clipboard history."
keyFeatures: [
  "AGPL-3.0 license, free and open source, in SwiftUI and AppKit with zero dependencies and no telemetry",
  "Project states memory stays under 100 MB no matter how long the launcher runs",
  "Inline calculator converts math, units, and currencies as you type",
  "Unlimited clipboard history searches text and images copied on this Mac, stored only on this Mac",
  "Dictation runs on a model on your Mac, and the audio never leaves it",
  "Installs with brew install --cask tinycast on macOS 26 or newer"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Raycast"
checkItUrl: "https://tinycast.dev"
---

[Tinycast](https://tinycast.dev) (11,223 GitHub stars, AGPL-3.0) is a Swift launcher for macOS 26 on Apple silicon. SwiftUI and AppKit carry the whole app with zero dependencies. The project states memory usage stays under 100 MB, and it sends no telemetry.

## How does Tinycast compare to Raycast?

Raycast runs on every recent Mac and sells Pro tiers for AI and sync. Tinycast runs on macOS 26 and newer, stays free under AGPL-3.0, and imports your Raycast setup from a `.rayconfig` export through Settings, Backup. You pick what to import, then quit and reopen Tinycast. Current Tinycast builds skip older macOS versions entirely. Raycast wins on OS coverage. Tinycast wins on price, local-only history, and a dependency count of zero.

## Calculator, clipboard, and dictation

The inline calculator answers math and converts units and currencies while you type. Clipboard history searches the text and images you copied, with no cap on stored history and storage only on your Mac. Dictation turns voice into text in any app through a model on your Mac, and the audio never leaves the machine. Emoji search puts the symbols you use most first. Notes writes plain Markdown in one floating window above the app you are working in.

## Quick AI and Quick Actions

Quick AI sends a prompt to the AI provider you picked, with your own key and no subscription in between. You get a short answer in the palette, or a full chat with history when the question grows. Quick Actions act on selected text: rewrite it, translate it, or summarize it with AI, and you can write your own actions beside the built-in ones. Favorites pin the apps you open daily, and rows label each result as Application, Command, System Action, or System Setting.

## Install it and know the limits

Homebrew installs the current build on an Apple silicon Mac with macOS 26 or newer:

```bash
brew install --cask tinycast
brew install --cask tinycast@beta
```

A notarized DMG sits in GitHub Releases if you skip Homebrew. Intel Macs need the older version 0.19.1 release, since current builds target Apple silicon and macOS 26. That OS floor is the real trade-off: a Mac on macOS 15 or an Intel chip stays on the old release or picks another launcher. AGPL-3.0 terms bind forks that ship Tinycast changes.

## Who should install Tinycast

Install Tinycast if you run macOS 26 on Apple silicon, want a Raycast-shaped palette with no subscription, and care about RAM staying under 100 MB. Bring your `.rayconfig` export, import in Settings, Backup, and keep your clipboard history on this Mac only.
