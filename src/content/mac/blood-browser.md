---
title: "Blood Browser: a 26 MB browser engine in Blood"
publishedDate: 2026-12-29
logo: "/images/mac/blood-browser-logo.png"
uiImage: "/images/mac/blood-browser-ui.png"
description: "MIT headless browser (4,449 GitHub stars) written from scratch in Blood with no Chromium inside. One 26 MB binary crawls 933 pages in 29 MB of RAM and serves Playwright, Puppeteer, Selenium, and MCP clients."
keyFeatures: [
  "One 26 MB binary with its own HTML engine, JavaScript runtime, and HTTP stack",
  "`blood-browser html`, `markdown`, `links`, `extract`, `eval`, `screenshot`, and `pdf` commands",
  "`serve --cdp` runs Playwright and Puppeteer scripts. `serve --webdriver` runs Selenium",
  "Built-in MCP server for Claude Code, Codex, and Cursor",
  "Project benchmarks: 933-page crawl in 3.8 seconds using 29 MB of RAM",
  "Linux, macOS (Apple silicon), Windows x64, and Docker builds"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://bloodbrowser.context.dev"
---

[Blood Browser](https://bloodbrowser.context.dev) (4,449 GitHub stars, MIT) is a scratch-built browser in one 26 MB binary. Context.dev wrote the HTML engine, the JavaScript runtime, and the HTTP stack in Blood. No Chromium ships inside. One command fetches a page. `npx -y @context-dot-dev/blood-browser html example.com` prints the HTML and installs nothing.

## How does Blood Browser compare to headless Chromium?

The project ran both engines on the same public crawl and Puppeteer scripts. Crawling 933 pages took Blood Browser 3.8 seconds and 29 MB of RAM. Headless Chromium (chrome-headless-shell 151) took 14.5 seconds and 1,011 MB. CPU time for that crawl was 1.3 seconds against 21.2 seconds. The binary on disk is 26 MB against 273 MB.

## Crawl and scrape from one binary

The CLI covers the daily scraping jobs. `html` returns page source. `markdown` returns clean Markdown. `links` lists anchors. `extract --spec` pulls fields with a JSON spec. `eval --script` runs JavaScript on the page. `screenshot --full-page -o page.png` writes a full-page PNG. `pdf -o page.pdf` saves a PDF. `blood-browser screenshot example.com -o page.png` needs no browser download and no driver install.

## Keep your Playwright and Puppeteer scripts

`blood-browser serve --cdp` exposes the engine over the Chrome DevTools Protocol. Playwright and Puppeteer scripts run against it unchanged. The project timed 100 runs of one Puppeteer script at 0.58 seconds. Headless Chromium took 4.4 seconds for the same 100 runs. `serve --webdriver` covers Selenium scripts. Agents get their own door. `blood-browser mcp` starts an MCP server Claude Code, Codex, and Cursor can drive. An HTTP server mode serves any language you script in.

## What it costs and where it falls short

Blood Browser is free under MIT on [GitHub](https://github.com/context-dot-dev/blood-browser). Fonts and other third-party files keep their own terms in the repo. The shell installer covers Linux x64 with AVX2, Linux Arm64 with Armv8.2 dot-product instructions, and macOS on Apple silicon. glibc 2.28 or newer is required on Linux. The Windows x64 CLI also requires AVX2. A Docker image covers server deploys.

The benchmarks come from the project, and the gap shrinks on heavy pages. Chrome wins some of those races. The engine is days old. Version 0.1.12 shipped on 28 December 2026, three days after the first release. Page coverage will miss corners a mature engine handles. Source builds on Linux want about 20 GB of memory and swap together. Treat the 34x memory gap as a light-page result, not a promise for every crawl.

## Who should install Blood Browser

Install Blood Browser if your crawlers and agent browsers burn a gigabyte of RAM per worker. It fits scraping fleets and MCP-driven agents best. Teams that need pixel-perfect rendering of heavy web apps should benchmark their own pages first.
