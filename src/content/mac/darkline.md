---
title: "Darkline: PDF reader and editor agents can drive over MCP"
publishedDate: 2027-01-02
logo: "/images/mac/darkline-logo.png"
uiImage: "/images/mac/darkline-ui.png"
description: "Dual MIT and Apache-2.0 Rust PDF reader on Rune (2,425 GitHub stars, version 1.11.0). GPU tile rendering, in-place text edits, permanent redaction, offline OCR, PAdES signing, and a CLI with an opt-in MCP server."
keyFeatures: [
  "Free and open source under Apache-2.0 or MIT, written in Rust on Rune, version 1.11.0",
  "GPU and CPU tile rendering with READER_GPU=0 for CPU tiles, tabs, groups, and Split View",
  "Edits original PDF text in content streams, plus images, shapes, notes, stamps, and signatures",
  "Permanent redaction removes text, vector paths, and raster pixels under the mark",
  "Offline OCR with Markdown, text, DOCX, XLSX, and reader.flow/1 JSON export",
  "darkline CLI with versioned --json schemas and an opt-in darkline mcp server for agents"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Adobe Acrobat"
checkItUrl: "https://github.com/anomalyco/darkline"
---

[Darkline](https://github.com/anomalyco/darkline) (2,425 GitHub stars, Apache-2.0 or MIT, version 1.11.0) is a local-first PDF reader and editor built in Rust on Rune. Version 1.11.0 shipped 2 January 2027 for macOS, Windows, and Linux. Builds run on Apple silicon and Intel. A web build runs in WebAssembly in your browser and uploads nothing.

## How does Darkline compare to Adobe Acrobat?

Acrobat still wins on plugin count and years of polish. Darkline edits the original text streams in the file. It deletes redacted content for good. Scripts and coding agents drive the same actions over a CLI and an opt-in MCP server. No account sits in between.

## Read at GPU speed

GPU and CPU tile rendering keep large files moving. Set `READER_GPU=0` and CPU tiles draw the pages. Tabs run horizontal or vertical, with tab groups beside them. Split View puts two documents side by side. Read Mode and Dark Pages calm long sessions. SyncTeX search jumps forward and back between source and PDF. Bookmarks, PDF layers (OCG), and interactive 3D and media annotations ride along. DRM-free EPUB 2 and EPUB 3 books open read-only through a built-in plugin.

## Edit the file, not a copy

Edit original PDF text directly inside content streams. Move, replace, or copy images. Add auto-fit text boxes, lines, arrows, rectangles, ellipses, and freehand ink. Highlight, underline, and strikeout stay one click from the toolbar. Assemble pages with merge, split, reorder, rotate, and crop. Bates number, compress, repair, and AES-256 encrypt close the page jobs. Permanent redaction removes the underlying text, vector paths, and raster pixels. A black box over live text never passes for redaction here. Offline OCR reads scans and images on your machine. Export to Markdown, plain text, Word `.docx`, Excel `.xlsx`, or `reader.flow/1` JSON.

## Forms and signatures that verify

Fill, author, and flatten AcroForms. Sign and verify PAdES B-B, B-T, B-LT, and B-LTA signatures. Certificates come from PKCS#12 files, PEM, OS key stores, or PKCS#11 smart cards and hardware tokens. The CLI runs the same signing path from a terminal: `darkline sign file.pdf --cert signer.p12 --password-stdin -o signed.pdf`. Verify checks signer trust against local system roots: `darkline verify signed.pdf --json`.

## A CLI and MCP server for agents

Every app action exists as a `darkline` command. Versioned `--json` schemas give scripts stable fields to parse. Run `darkline mcp` and local coding agents get an opt-in MCP server. Darkline carries no built-in AI features. Isolated local plugins load from a `plugin.toml` manifest and use zero network. The home screenshot shows the web reader at 125% on its sample PDF, toolbar across the top.

## Install

Download the macOS DMG from the version 1.11.0 release, or install the CLI with `curl -fsSL https://anoma.ly/release/darkline/cli/stable/install-sh | sh`. Rust builds from source with `cargo build --release`. Version 1.11.0 at 2,425 stars and 145 forks marks a fast-moving project. The release cadence runs daily. Expect rough edges between releases.
