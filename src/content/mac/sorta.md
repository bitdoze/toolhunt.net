---
title: "Sorta: sort any folder by your own rules, with undo"
publishedDate: 2026-12-31
logo: "/images/mac/sorta-logo.png"
uiImage: "/images/mac/sorta-ui.png"
description: "MIT desktop app and CLI in Rust on Rune (26 GitHub stars, version 0.21.0) for macOS, Windows, and Linux. It previews every move in a folder you pick, applies your rules, and undoes a whole change or one file."
keyFeatures: [
  "MIT license, free and open source, written in Rust on Rune for macOS, Windows, and Linux",
  "Previews every move, rename, and trash before it runs, with untick per file",
  "Rules live per folder in .sorta/config as YAML, with templates and top-rule-wins ordering",
  "History undoes a whole change or a single file from it",
  "Sorts by type, name, age, size, origin site, tags, and file contents, including receipt photos",
  "Ships a `sorta` CLI with --json preview tokens, so scripts and agents get the same undo"
]
category: "Utilities"
pricing: "Free"
checkItUrl: "https://trysorta.app"
---

[Sorta](https://trysorta.app) (26 GitHub stars, MIT, version 0.21.0) sorts a folder by rules you write and shows every move before it runs. Untick a file and it stays. Undo rolls back one file or the whole change.

## How does Sorta compare to sorting Downloads by hand?

Hand sorting means dragging files one by one and remembering each call. Sorta groups the folder first: Archives, Documents, Images, Installers, Music, Videos, plus a No rule group for whatever your rules miss. You untick the keepers, press Move, and History holds the receipt. Version 0.21.0 published on 26 December 2026, so expect changes between releases.

## Rules you can read in the folder

Each folder carries its own rules in `.sorta/config`, as YAML you can edit by hand. A rule pairs conditions with actions: trash `.dmg` files older than 30 days, send images to a folder, route invoices by the date inside the PDF. When two rules fit a file, the top one wins. Save a set as a template and reuse it on the next folder. Sort whole folders too, by name, size, age, or what sits inside them.

Rename actions read the file itself. Photo date and place, song artist and title, PDF title, and a date or invoice number in a document can all build the new name. A cleanup rename strips the `(1)`, `copy`, and `final_v3` suffixes Downloads collects. Type `copies` in the folder search to find identical files, then trash the extras or park them in a folder. On a Mac, rules read and add Finder tags. Drop files on the Sorta window, on its menu bar icon, or use Sort with Sorta in the folder right-click menu.

## Watch mode for folders that fill themselves

Flip the watch switch under a folder and Sorta sorts new arrivals as they land. Close the window and the app stays in the menu bar or system tray. Click it there to see what arrived today and where each file went, put a file back, or pause watching. The screenshot shows the switch off, with 16 files queued in Downloads and a Move button counting them.

## The same engine in a terminal, for agents

The installer puts the app and the `sorta` command side by side. `sorta do ~/Downloads --type dmg --older-than "30 days" --trash` runs a rule once. `sorta do ~/Downloads --every --clean` strips junk suffixes across the folder. Add `--subfolders` or the command touches only files sitting directly in the folder.

Sorta carries no AI of its own and needs no account or API key. Plain-word sorting goes through an agent you already run: Copy setup prompt installs a skill that sends the agent to `sorta guide`, one page that tracks the current version. With `--json` the command never asks anything. `sorta sort ~/Downloads --json` prints a preview with a token, `sorta apply TOKEN --json` runs exactly that preview, and `sorta undo --yes --json` rolls it back. An agent with a custom rename list pipes a JSON name map into `sorta move`, and gets the same preview and undo.

## Install it and know the limits

```sh
curl -fsSL https://get.trysorta.app | sh
```

The script installs for your user only and both parts self-update after that, or run `sorta update` on your say-so. The direct `.dmg` carries no Apple signature, so macOS blocks the first open until you allow it under System Settings, Privacy and Security. The repository opened in August 2025 and sits at 26 stars, so treat the config format and shortcuts as moving parts. Paid folder automation tools cover sync jobs Sorta skips. Sorta covers the local folder in front of you, previews included.

## Who should install Sorta

Install Sorta if Downloads earns its name every week. You write the rules once per folder, preview each batch, and keep an undo receipt for every move.
