---
title: "Firecrawl Local: scrape and crawl the web from your own machine"
publishedDate: 2026-12-24
logo: "/images/sh/firecrawl-local-logo.png"
uiImage: "/images/sh/firecrawl-local-ui.png"
description: "Rust binary that scrapes, crawls, and maps websites on your own machine with no database, queue, or container. It serves the Firecrawl v2 API on localhost port 3002 and registers an MCP server with Claude Code, Cursor, and Codex."
keyFeatures: [
  "cargo install firecrawl-local, no database, queue, or container to run",
  "scrape, crawl, map, and batch scrape commands with Markdown output",
  "firecrawl-local init registers the MCP server with six agent tools",
  "serve answers the Firecrawl v2 API on localhost port 3002",
  "JavaScript pages render in the Chrome already on your machine",
  "PDF and Office documents parse locally, FIRECRAWL_CLOUD=off keeps all traffic home"
]
category: "AI Infrastructure"
alternativeTo: "Firecrawl Cloud"
checkItUrl: "https://github.com/firecrawl/firecrawl"
---

[Firecrawl Local](https://github.com/firecrawl/firecrawl/tree/main/apps/local) is the one-binary local mode of Firecrawl (223k repo stars, AGPL-3.0). `cargo install firecrawl-local` drops scrape, crawl, and map on your machine. No database, queue, or container runs beside it.

## How does Firecrawl Local compare to Firecrawl Cloud?

Local runs scrape, crawl, and map on your machine and prints Markdown. Cloud adds structured JSON, search, Agent, Interact, and Alexandria data providers. A scrape that fails locally falls back to Cloud by default and marks the result `"source": "firecrawl-cloud"`.

## Scrape, crawl, and map from the CLI

- **Scrape one page to Markdown.** Run `firecrawl-local scrape https://firecrawl.dev --markdown`. Pages that need JavaScript render in the Chrome or Chromium already on your machine. PDFs and Office documents parse locally too. Without a browser, static pages still work and a page that needed one comes back with a warning.
- **Crawl a site to files.** Run `firecrawl-local crawl https://docs.firecrawl.dev --limit 50 --out ./pages` and the command saves one Markdown file per page. `firecrawl-local map https://firecrawl.dev` lists every URL on a site. Firecrawl measured a 100-page crawl in 550 ms on the local Rust crawler, at 9x lower peak memory than its self-hosted server.
- **Batch scrape in bulk.** The batch command covers many URLs in one run. Cloud keeps uploaded-file Parse, screenshots, and browser actions for itself.

## Wire it into your agent

Run `firecrawl-local init` and the binary finds Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI, and Codex on your machine. It backs up every config file first, then registers itself as an MCP server in each one. The MCP server needs Node.js 22 or newer. Restart your AI tool afterwards, and its scrape, crawl, map, and batch scrape calls run on your machine.

Run `firecrawl-local serve` and the binary answers the Firecrawl v2 API on port 3002. Point any Firecrawl SDK at `http://localhost:3002` and code written for Firecrawl runs against it unchanged. Local routes need no API key. Search and Alexandria still go to Cloud. `firecrawl-local login` attaches your account for those calls. Set `FIRECRAWL_CLOUD=off` and every call stays on your machine.

## Full Setup Guide

Install the binary, register the MCP server, and start the local API:

```bash
cargo install firecrawl-local
firecrawl-local init
firecrawl-local serve
```

You need Rust and a C compiler on the machine. macOS covers the compiler with `xcode-select --install`. Debian and Ubuntu cover it with `build-essential`. Keep port 3002 bound to loopback as shown. The local README covers Docker runs and `serve` security defaults. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for services like this.

## What it costs and where it falls short

Firecrawl Local costs nothing under AGPL-3.0 in the Firecrawl repo. Cloud fallback calls run at a limited rate with no account. `firecrawl-local login` puts them on your Firecrawl account. Structured JSON, summaries, screenshots, and browser actions stay Cloud-only. A source build from crates.io means you compile Rust yourself, so the first install takes minutes on a small VPS.
