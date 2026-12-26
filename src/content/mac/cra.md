---
title: "Cra: native Swift Arc replacement for macOS"
publishedDate: 2026-12-26
logo: "/images/mac/cra-logo.png"
uiImage: "/images/mac/cra-ui.png"
description: "Free Swift browser for macOS 14 and later that keeps Arc spaces, pinned tabs, split view, and Little Windows. Signed and notarized DMGs for Apple silicon and Intel, with one go Arc sidebar import."
keyFeatures: [
  "Native Swift (AppKit and SwiftUI) shell on Chrome framework, MIT license",
  "macOS 14+ on Apple silicon and Intel, signed and notarized DMG downloads",
  "Spaces, pinned tabs, favorites, folders, profiles, and split view",
  "Today tabs auto-archive, plus a command bar that searches everything",
  "Arc sidebar import in one go, with Arc keyboard shortcuts kept",
  "Little Windows, Peek, Easels, Boosts, Picture in Picture, and Developer Mode"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Arc"
checkItUrl: "https://crabrowser.app"
---

[Cra](https://crabrowser.app) (1,874 GitHub stars, MIT) is a native macOS browser built to replace Arc feature for feature. Arc ends service on 22 December 2026. Cra wraps Chrome's own framework in a Swift AppKit and SwiftUI shell, so sites and Chrome extensions behave as they do in Chrome.

## How does Cra compare to Arc?

Arc put spaces, pinned tabs, and favorites in a sidebar instead of a tab strip. Cra keeps that layout and imports your Arc sidebar in one go. Arc keyboard shortcuts carry over, so muscle memory survives the switch.

## What carries over from Arc

- **Spaces and pinned tabs.** Pinned tabs remember where they started. Favorites, folders, and profiles sit in the same sidebar model.
- **Today tabs archive themselves.** Stale tabs file away on their own. The Library collects media, downloads, easels, spaces, boosts, and the archive in one place.
- **The command bar searches everything.** One bar covers tabs, history, and actions. Split view and Picture in Picture keep two pages working side by side.
- **Little Windows and Peek stay.** Peek previews links without leaving the page. Little Windows shrink a site into a floating window for reference while you work elsewhere.
- **Passwords ride along.** The iCloud Passwords extension fills saved passwords. Passkeys from iCloud Keychain, 1Password, or another passkey app sign you in with Touch ID.

## Install it on Intel or Apple silicon

Open the DMG and drag Cra to Applications. Builds cover macOS 14 and later on both Apple silicon and Intel. Apple signs and notarizes each build, and the app keeps itself up to date. Homebrew installs the same cask:

```bash
brew install --cask cra
```

## What it costs and where it falls short

Cra is free and open source under MIT. An iPhone version sits on the App Store. The Chrome framework carries Chromium weight under the Swift shell, so expect a full browser footprint. The repo opened in October 2026, and the 1.0 feature table still lists Easels and Boosts as shipped items to polish in daily use.

## Who should install Cra

Install Cra if your Arc spaces and pinned tabs hold your daily work and you want the same sidebar in a signed native Mac app before the Arc shutdown date.
