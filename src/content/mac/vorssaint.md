---
title: "Vorssaint: modular menu bar toolkit for macOS"
publishedDate: 2026-12-28
logo: "/images/mac/vorssaint-logo.png"
uiImage: "/images/mac/vorssaint-ui.png"
description: "Free GPL-3.0 menu bar toolkit in Swift (40,313 GitHub stars) with 37 installable modules: per-app volume, system monitor, window snapping, clipboard history, command bar, and agent limit tracking. Install only what you use."
keyFeatures: [
  "37 modules behind one menu bar icon, installed one at a time",
  "Per-app volume mixer with boost past 100 percent and no audio driver",
  "System monitor with CPU, GPU, memory, temperatures, fan control, and alerts",
  "App switcher with live previews, window layouts, and Dock previews",
  "Clipboard history, shelf, snippets, and a command bar for everything",
  "Claude, Codex, OpenCode, Copilot, and Cursor limits in the Dynamic Island"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Bartender"
checkItUrl: "https://vorssaint.com"
---

[Vorssaint](https://vorssaint.com) (40,313 GitHub stars, GPL-3.0) puts 37 Mac utilities behind one menu bar icon. You install only the modules you use. Uninstalled modules stop loading and leave the interface. Settings survive a reinstall when the module returns.

## How does Vorssaint compare to Bartender?

Bartender hides menu bar icons and stops there. Vorssaint hides nothing by itself. It replaces the dozen small paid apps around the menu bar: a volume mixer, a system monitor, a window manager, a clipboard manager, and an uninstaller in one signed, notarized app. Bartender still does one job with one pane. Vorssaint does the jobs around it.

## Fix the sound before the meeting starts

The volume mixer sets loudness per app and pushes quiet audio past 100 percent. No audio driver sits in the chain. Per-app output sends music to speakers while a call uses your headset. One shortcut switches outputs and drops the volume when headphones disconnect. Mic Mute tries every mute switch on the device and sets each adjustable input to zero, then warns you if a control cannot confirm the mute.

## Watch the machine and catch problems early

The system panel graphs CPU, GPU, memory, temperatures, battery health, and power use. Fan Control, still in beta, sets manual speeds or temperature curves and shows live RPM. Menu bar readouts pin your chosen gauges into the bar itself. Network shows live traffic, session totals, local IP address, and a speed test. Alerts fire on sustained CPU load, high temperatures, memory pressure, low disk space, and low battery.

## Switch, snap, and park your windows

The app switcher shows live window previews with search and display filters. A simpler mode works with no screen capture permission. Window layout snaps windows into layouts, moves them between displays, and restores earlier positions by shortcut, screen edge, or modifier-drag. Hover a Dock icon and Dock Preview shows its windows across desktops. Quit protection asks for a hold, a double press, or an extra modifier before ⌘Q or ⌘W kills the wrong app.

Clipboard history searches local text, image, and file entries, pins favorites, and pastes by shortcut. The shelf parks files and links near your cursor mid-drag. Text snippets expand short triggers with clipboard, date, and time variables. The command bar searches apps, windows, files, clipboard history, snippets, and menu commands from one field.

## Follow your coding agents from the menu bar

The Dynamic Island module tracks Claude, Codex, OpenCode, GitHub Copilot, and Cursor. It shows plan limits and reset times where the tools expose them, plus tokens, API value, models, projects, and live work. A notice lands when a long task finishes. Codex banked resets appear there too, and each extra Codex account under its own `CODEX_HOME` gets a limits card.

Capture tools round out the panel. One selector switches between screenshots, recording, text recognition, QR scanning, and color picking. Recording keeps system audio and microphone on separate tracks. Media tools compress video, batch-convert images, and extract text on the machine.

## What it costs and where it falls short

Vorssaint is free under GPL-3.0 or later. Install it with Homebrew:

```sh
brew install --cask vorssaint
```

Builds are signed with an Apple Developer ID and notarized, so permissions survive updates. The app needs Apple silicon and macOS 14 or later. Intel Macs get no build. Some modules ask for Accessibility or Screen Recording permission, and each feature explains which permissions it needs. Vorssaint warns about granted permissions no active feature uses and offers a shortcut to revoke them. No account, analytics, or tracking ships in the app.

## Who should install Vorssaint

Install Vorssaint if your menu bar already hosts six paid micro apps and your Dock holds a settings window for each. One icon, 37 switches, and a features hub that loads only what you turn on.
