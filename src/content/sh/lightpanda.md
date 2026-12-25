---
title: "Lightpanda: Zig headless browser built for AI agents and automation"
publishedDate: 2026-12-25
logo: "/images/sh/lightpanda-logo.png"
uiImage: "/images/sh/lightpanda-ui.png"
description: "Headless browser written from scratch in Zig for AI agents and automation. It peaked at 123 MB over 100 pages against 2 GB for headless Chrome in the project benchmark, serves CDP and MCP, and drives pages with a native agent mode."
keyFeatures: [
  "Zig engine built from scratch, 16x less peak memory than headless Chrome",
  "lightpanda fetch dumps HTML, Markdown, PNG, PDF, or structured_data from one command",
  "serve answers CDP on 127.0.0.1 port 9222 for Puppeteer and Playwright",
  "lightpanda mcp exposes browser tools to agents over stdio or HTTP port 9223",
  "lightpanda agent drives pages in plain English and saves PandaScript replays",
  "Installs with one curl script, Homebrew, Docker, npm, or pip"
]
category: "AI Infrastructure"
alternativeTo: "Headless Chrome"
checkItUrl: "https://lightpanda.io"
---

[Lightpanda](https://lightpanda.io) (43,840 GitHub stars, AGPL-3.0) is a headless browser written from scratch in Zig. The project benchmark peaks at 123 MB across 100 pages where headless Chrome peaks at 2 GB. Agents drive it through fetch, CDP, MCP, or a native agent mode in one process.

## How does Lightpanda compare to headless Chrome and Obscura?

Headless Chrome runs a full browser process per page. Obscura runs Rust on V8 with no Chromium process. Lightpanda skips V8 as well, with its own engine in Zig. The project measured 5 seconds for 100 pages against 46 seconds for headless Chrome on an EC2 m5.large instance.

## Fetch a page, then serve forty agents

- **Dump a page from the CLI.** Run `lightpanda fetch --obey-robots --dump markdown https://example.com` for text output. Dumps cover html, markdown, png, pdf, and structured_data. The structured_data dump prints JSON-LD, OpenGraph, Twitter card, meta, and link tags. Add `--wait-until`, `--wait-ms`, or `--wait-selector` when a page needs time to settle.
- **Answer CDP for Puppeteer.** Run `lightpanda serve --host 127.0.0.1 --port 9222` and point Puppeteer at `ws://127.0.0.1:9222` through browserWSEndpoint. A Unix socket mode binds with owner only mode 0600. Add `--protocol webdriver` for WebDriver Bidi on the same port.
- **Hand tools to an agent over MCP.** `lightpanda mcp` speaks JSON-RPC 2.0 over stdio. Trim the tool list with `--tools goto,tree,click`, and print names with `lightpanda mcp --list-tools`. For several agents on one process, run `lightpanda mcp --port 9223` over HTTP. Each connection gets its own page, cookies, and memory.
- **Drive pages in plain English.** `lightpanda agent` runs a native agent inside the browser process. Describe a task, click through flows, fill forms, and extract data. Press /save to export a PandaScript session, then replay it with `lightpanda run session.js` at zero model cost. Run `--no-llm` for a plain REPL with no model attached.
- **Pick any model backend.** Providers cover Anthropic, OpenAI, Gemini, Vertex AI, Mistral, Vercel AI Gateway, and OpenRouter. OpenAI compatible endpoints, Ollama, llama.cpp, and LLMD work through base URL settings. Codex sign-in with a ChatGPT plan works through `/provider codex` in the REPL.

## Full Setup Guide

Install the binary, fetch one page, then start the CDP server on loopback:

```bash
curl -fsSL https://pkg.lightpanda.io/install.sh | bash
lightpanda fetch --obey-robots --dump markdown https://example.com
lightpanda serve --host 127.0.0.1 --port 9222
```

Windows runs through WSL2. Homebrew, Docker, npm, and pip installs sit in the project docs. Keep the CDP bind on 127.0.0.1 as shown, and pass `--host 127.0.0.1` with the HTTP MCP port. Put both behind your reverse proxy on a VPS. Coding agents can install Lightpanda and pick an interface with one skill command: `npx skills add lightpanda-io/agent-skill`. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for services like this.

## What it costs and where it falls short

Lightpanda is free and open source under AGPL-3.0 at [github.com/lightpanda-io/browser](https://github.com/lightpanda-io/browser). The 123 MB and 5 second numbers come from the project benchmark over 933 real pages. A from scratch engine carries compatibility gaps against years of Chrome behavior. Dump your target pages first, then swap a fleet over.

## Who should run Lightpanda

Run Lightpanda if your agents open thousands of pages and pay for a Chromium process each time. One Zig binary serves fetch jobs, CDP scripts, and MCP agents from the same small footprint.
