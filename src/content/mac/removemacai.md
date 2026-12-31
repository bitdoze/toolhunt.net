---
title: "RemoveMacAI: turn off Apple Intelligence and delete its models"
publishedDate: 2026-12-31
logo: "/images/mac/removemacai-logo.png"
uiImage: "/images/mac/removemacai-ui.png"
description: "MIT Swift app and CLI (7,054 GitHub stars, notarized) that turns off Apple Intelligence, deletes its downloaded models, and previews every change with restore. Core removal stays free; Pro costs $49 once for update repair and weekly cleanup."
keyFeatures: [
  "MIT license for the core app and CLI, written in Swift for macOS, notarized by Apple",
  "Turns off Apple Intelligence and deletes its downloaded models, then blocks re-downloads",
  "Shows every setting change before you apply it, and one Undo view restores them all",
  "Optional debloat covers analytics, ads, pop-ups, background updaters, snapshots, and dead simulators",
  "App and `removemacai` CLI share one undo history, so a CLI change reverts in the app",
  "Version 1.7.0 ships a 2.1 MB zip and a Homebrew cask for the app plus the command"
]
category: "Utilities"
pricing: "Freemium"
checkItUrl: "https://github.com/omlahore/RemoveMacAI"
---

[RemoveMacAI](https://github.com/omlahore/RemoveMacAI) (7,054 GitHub stars, MIT) turns off Apple Intelligence and deletes the models your Mac already downloaded. Apple notarizes the app. The core removal stays free.

## How does RemoveMacAI compare to the settings toggles?

macOS settings hide the off switch and leave the downloaded models on disk. RemoveMacAI flips the system switches, deletes the model sets, and blocks re-downloads in one pass. The Register put the reclaimed space at 12 GB in October 2026. The app's own Storage view lists what your Mac can give back before you delete anything.

## See every change before it runs

The Overview screen reads like a damage report. It counts settings changed, background apps, and reclaimable space. A knowledge graph panel shows what macOS logged from Messages, Mail, and FaceTime, with people and fact counts. Toggle a setting and the app shows the exact change first. Skip the change and nothing runs. The Undo page holds every past change, so one view restores a setting an update or a test broke.

The app and the CLI share that history. Run `removemacai` in Terminal for a scripted pass, then revert the same change from the app window. Presets cover the common bundles: the recommended set, privacy-only fixes, and annoyance cleanup.

## Beyond Apple Intelligence

Privacy catches analytics reporting, ad identifiers, and Siri history uploads. Annoyances quiets pop-ups and review prompts. Apple Apps and Background Items list bundled apps and third-party updaters you can stop. Storage deletes snapshots and unavailable simulator runtimes right away, while bigger cleanup moves files to Trash and waits for you to empty it. Finder, Dock, and Typing sections hold the cosmetic tweaks most debloat scripts bury in `defaults write` lines.

RemoveMacAI builds on [pared](https://github.com/4evy/pared), which mapped Apple's asset service, the model sets, and the settings keys this class of tool depends on.

## What Pro adds, and what stays free

Pro exists for keeping a Mac set up after an update resets your switches. It reapplies your settings, flags features an update added back, and tells you when a profile needs approval again. A weekly sweep moves self-rebuilding files to Trash: Xcode build data and device support, iPhone and iPad updates, and old macOS installers. It touches only files you own, asks for no password, and deletes nothing until you empty Trash.

Pro costs $49 once, $19 a year, or $2.99 a month for up to three Macs, with a $99 a year team plan for ten. Activating a key sends the key and your Mac name to Polar. Monthly keys confirm once a month online. Every removal above stays free without a key.

## Install it and know the limits

Version 1.7.0 published on 28 December 2026. The zip weighs 2.1 MB and macOS opens it after one click because Apple notarized the build.

```sh
brew install --cask removemacai
```

The cask installs the app and the `removemacai` command together. Direct downloads verify a SHA-256 checksum and code signature during the curl install script. Deleting models frees disk today, and a macOS update can restore Apple Intelligence defaults, which is the gap Pro covers. Paid plans bill through Polar, so deactivation needs the internet once.

## Who should install RemoveMacAI

Install RemoveMacAI if Apple Intelligence sits on a Mac you own and the settings app gives you no clean off switch. You see each change first, delete the models, and keep one Undo page for everything you flipped.
