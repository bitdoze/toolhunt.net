---
title: "Designer: native Mac design tool agents can edit"
publishedDate: 2027-01-01
logo: "/images/mac/designer-logo.png"
uiImage: "/images/mac/designer-ui.png"
description: "MIT Swift design app (53 GitHub stars, version 0.2.0) for macOS 26 on Apple silicon. Frames, auto layout, components, and variables save as local .design files, and Claude Code or Codex edits the same layers over MCP."
keyFeatures: [
  "MIT license, free and open source, written in Swift for macOS 26 or later on Apple silicon",
  "Signed and notarized DMG in version 0.2.0, plus brew install --cask fayazara/tap/designer",
  "Frames, auto layout, components, variants, variables, and library publishing",
  "MCP agents edit the same live layers, propose drafts, and keep a separate undo stack",
  "Imports Figma .fig files and exports PNG, JPG, HEIC, TIFF, PDF, and SVG",
  "Designs save as ordinary .design files in ~/Documents/Designer with named version history"
]
category: "Design"
pricing: "Free"
alternativeTo: "Figma"
checkItUrl: "https://github.com/fayazara/Designer"
---

[Designer](https://github.com/fayazara/Designer) (53 GitHub stars, MIT) is a native Swift design app for frames, auto layout, components, and prototypes. It needs macOS 26 on Apple silicon. Version 0.2.0 shipped 30 December 2026 as a signed and notarized DMG. No account. No cloud file.

## How does Designer compare to Figma?

Figma still wins on multiplayer editing, plugins, and years of polish. Designer wins on the local file. Designs save as `.design` files in `~/Documents/Designer`, and the app opens Figma `.fig` files as editable layers. Claude Code and Codex connect over MCP and edit the same document you have open. Draft proposals wait for your accept or discard, and agent undo stays separate from yours.

## Design with real layers

Frames, shapes, text, images, and a pen tool with path editing cover the daily canvas. Auto layout wraps. Constraints and layout grids hold a screen together. Components carry variants, properties, and per-property overrides. Variables store colors and numbers with Light and Dark modes. Shared styles and published libraries keep a design system in files you own.

Prototyping plays in a Present window, with interactions, overlays, flows, and Smart Animate between matching layers. Rulers, guides, and snapping stay on by default. Roll back with named versions in the file history.

## An agent on the same canvas

Connect Claude Code, Codex, or any MCP client. The agent edits real layers live while you keep working. It can also propose a full redesign as a draft. Accept it, discard it, or leave a comment on a layer first. Rejecting an agent change never eats a change you made yourself, because the two undo stacks stay apart.

Export paths run both ways. Send PNG, JPG, HEIC, TIFF, PDF, or SVG out. Pull a layer as React with CSS or as SwiftUI when the screen moves to code.

## Install

Download `Designer.dmg` from the version 0.2.0 release, or run `brew install --cask fayazara/tap/designer`. Expect rough edges at 0.2.0. The repo asks for issues when you find one.
