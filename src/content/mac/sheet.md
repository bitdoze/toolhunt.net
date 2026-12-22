---
title: "Sheet: open-source design canvas on Rune with agent editing over MCP"
publishedDate: 2026-12-22
logo: "/images/mac/sheet-logo.png"
uiImage: "/images/mac/sheet-ui.png"
description: "Local-first design app in Rust on Rune for macOS, Windows, and Linux. Real HTML and CSS on an infinite canvas, SQLite storage, and a loopback MCP server so coding agents edit the same document."
keyFeatures: [
  "Native Rust app on Rune with no WebView and no Node runtime",
  "Real CSS layout via Taffy: block, flexbox, grid, and container queries",
  "Loopback MCP server gives agents typed, undoable transactions on the canvas",
  "Designs live in local SQLite; versions export as readable JSON and images",
  "Imports Figma layers, .fig files, HTML, and live websites via a Chrome extension",
  "Play mode tests flows, CSS states, and keyframes motion on the canvas"
]
category: "Design"
pricing: "Free"
alternativeTo: "Figma"
checkItUrl: "https://sheet.dipxsy.app"
---

[Sheet](https://sheet.dipxsy.app) (365 GitHub stars, MIT) is a local-first design app in Rust on Rune for macOS, Windows, and Linux. Designs are real web elements styled with authored CSS, stored in SQLite, and editable by coding agents over a loopback MCP server.

## Can a coding agent edit a Sheet design without breaking layout?

Yes. Sheet runs its MCP server on loopback and applies agent changes as typed, undoable transactions. Drafts move from active to proposed to applied or closed, and Sheet merges conflicts one by one before anything lands on the canvas.

## What Sheet puts on the canvas

- **Real web layout and CSS.** Frames, pages, text, vector paths, and nested boxes sit on an infinite canvas. A CSS cascade engine plus Taffy layout handle block, flexbox, grid, `calc()`, `@container` queries, custom properties, and variable modes.
- **Components that sync with code.** Author components with props, variants, and slots. Paste a named JSX or TSX function onto the canvas without running JavaScript. An agent can import project components and review scoped code sync patches.
- **Play mode for flows and motion.** Select a layer or frame and press `Cmd+Enter`. Play exercises navigation, native controls, combined `:hover` and `:focus` states, `@container` resizes, and `transition` or `@keyframes` animations. A loopback browser preview refreshes live beside a **Compare** view.
- **Imports from Figma and the web.** Paste layers from Figma, drop a local `.fig` file, or import a Figma Design URL with a personal access token. Import HTML, or capture a live site into editable layers with the Chrome extension or the `captureWebsite` MCP tool.
- **Icons, shaders, and local assets.** Search 6,990 Hugeicons and 2,100 Lucide icons. Drop in 19 live GPU Paper shaders. Per-design and shared image assets stay on your disk.

## How humans and agents share one document

Comments pin to the canvas as points, regions, markup, and image attachments. Assign a thread to an agent and it works the note in place. Connect a Git checkout in History and Sheet writes each saved version as readable JSON plus images. Compare affected frames before you merge a draft or a pull request. Share a live view-only link from your own Cloudflare domain, and revoke each link on its own. Export one-way to PNG, JPG, WebP, SVG, PDF, HTML, or React `.tsx` and `.jsx` with CSS. A local hand-off link shares a file without a cloud copy.

## What Sheet costs and where it falls short

Sheet is free and open source under MIT for macOS, Windows, and Linux, with no accounts and no cloud backend. Download `Sheet-macos-arm64.dmg` or the Linux and Windows builds from [GitHub Releases](https://github.com/DeepanshuMishraa/sheet/releases/latest). Designs live in SQLite, so export React or HTML when you hand work to a repo. Figma URL imports need a personal access token. The project launched on 2026-12-21 and sits at 365 stars.

## Who should install Sheet

Install Sheet if you design interfaces and want a coding agent editing the same canvas over MCP, with files that stay local. Source sits at [github.com/DeepanshuMishraa/sheet](https://github.com/DeepanshuMishraa/sheet).
