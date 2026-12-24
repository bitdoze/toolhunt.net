---
title: "Winc: Rust code editor that starts in 95 ms"
publishedDate: 2026-12-24
logo: "/images/mac/winc-logo.png"
uiImage: "/images/mac/winc-ui.png"
description: "Rust code editor on CPUI, the DEEIX UI toolkit. Cold start to first frame takes 95 ms on macOS, a 100 MB file stays in 35 MB of memory, and a 3.9 GB file with 41 million lines opens in 154 ms."
keyFeatures: [
  "Cold start to first frame in 95 ms, keystroke to frame in 1.0 ms",
  "100 MB file open in 35 MB of memory, 3.9 GB file opens in 154 ms",
  "LSP completions, hover, diagnostics, inlay hints, rename, and code actions",
  "Multi-repository Git with worktrees, word-level diffs, hunk staging, and blame",
  "Live-editable Markdown, Mermaid, PDF, and spreadsheet previews beside the source",
  "SSH remote editing and integrated terminal with split panes and tab groups"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://winc.si"
---

[Winc](https://winc.si) (6.2k GitHub stars, GPL-3.0-or-later) is a Rust code editor drawn by CPUI, the DEEIX UI toolkit. It reaches its first frame in 95 ms on macOS. A 100 MB file sits in 35 MB of memory.

## How does Winc compare to Zed and VS Code for large files?

The editor reaches its first frame in 95 ms after a cold start, lands keystrokes in 1.0 ms, and scrolls at 0.6 ms per frame. It opens a 3.9 GB file with 41 million lines in 154 ms. DEEIX measured those numbers on macOS.

## Editing, LSP, and Git in one window

- **Large files stay smooth.** Multiple cursors, find and replace, split panes, and smooth scrolling work in gigabyte-sized files. A Vim mode also covers previews, the file tree, and Git logs.
- **LSP on a per-project basis.** Syntax highlighting plus lightweight go-to-definition and find usages need no language server. Full LSP adds completions, hover, diagnostics, inlay hints, rename, and code actions from built-in or project-selected servers. Put `{"lsp":{"select":{"python":"pyright-langserver"}}}` in `.winc/config.json` to pick Pyright for one folder. Formatting runs through rustfmt, Prettier, Black, Ruff, gofmt, and similar external tools.
- **Git across repos and worktrees.** Side-by-side diffs mark word-level changes. One tab collects all uncommitted changes. Hunk staging, checkbox commits, a commit graph with a branch tree, and blame stay in the same window.
- **Previews you can edit.** Markdown previews stay live-editable with an outline, math, and Mermaid diagrams. Image, SVG, PDF, Word, and spreadsheet previews sit one click from the source. PDF preview needs poppler-utils on Linux.
- **Terminal and SSH remote.** The integrated terminal splits panes, groups tabs, and keeps separate light and dark themes. Run configurations save in `.winc/run.json`. SSH remote edits, searches, formats, and runs Git and terminals on Linux, macOS, and Windows hosts, plus WSL folders on Windows.

## What it costs and where it falls short

Winc costs nothing under GPL-3.0-or-later. Download the disk image for macOS 11 or later on Apple silicon or Intel from [winc.si](https://winc.si/downloads) or GitHub Releases. Homebrew installs update inside the app. DEEIX develops and tests mainly on macOS, so Linux and Windows builds trail the Mac build. CPUI comes from DEEIX itself, and the plugin list under Settings, then Plugins, then Browse installs only the listed commit from GitHub.
