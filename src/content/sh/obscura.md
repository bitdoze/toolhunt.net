---
title: "Obscura: headless Rust browser for AI agents and scraping"
publishedDate: 2026-12-23
logo: "/images/sh/obscura-logo.png"
uiImage: "/images/sh/obscura-ui.png"
description: "Rust headless browser engine with V8 and no Chromium process. It serves CDP on port 9222 for Puppeteer and Playwright, fetches and scrapes pages from one binary, and ships a 57 MB Docker image."
keyFeatures: [
  "Rust engine on V8 with no Chromium browser process",
  "Chrome DevTools Protocol endpoint for Puppeteer and Playwright",
  "obscura fetch dumps HTML, links, text, assets, or raw bytes",
  "Parallel scrape mode runs the bundled obscura-worker binary",
  "Docker image on distroless/cc:nonroot at uid 65532, about 57 MB",
  "Rendering, stealth, and no-render build variants from one repo"
]
category: "AI Infrastructure"
alternativeTo: "Headless Chrome"
checkItUrl: "https://obscura.sh"
---

[Obscura](https://obscura.sh) (42.7k GitHub stars, Apache-2.0) is a Rust headless browser engine with no Chromium process. It runs JavaScript through V8, loads pages in under 27 ms by the project count, and exposes CDP on port 9222 for Puppeteer and Playwright.

## How does Obscura compare to headless Chrome?

Headless Chrome ships a full browser process for every page. Obscura runs one Rust engine on V8, answers CDP calls from Puppeteer or Playwright, and packs the Docker image into about 57 MB compressed on distroless with no shell.

## Fetch and scrape with one binary

- **Dump a rendered page.** Run `obscura fetch https://news.ycombinator.com --dump html` and the command writes the HTML after JavaScript runs. `--dump links` lists page links. `--dump assets` emits one NDJSON record per subresource. `--dump original` streams bytes verbatim, which suits images, JSON, and CSS.
- **Run code in the page.** Pass `--eval "document.title"` to evaluate JavaScript and print the result. Send output to a file with `--output page.txt`.
- **Scrape in parallel.** Release archives include `obscura` plus `obscura-worker`. Keep both binaries in one directory, then run `obscura scrape` across many URLs at once. Route traffic through a proxy with `--proxy http://127.0.0.1:8080`.
- **Install with no browser stack.** Standard archives for Linux x86_64, Linux ARM64, macOS Apple silicon, macOS Intel, and Windows x86_64 need no Chrome install and no Node.js. Nix installs with `nix-env -iA nixpkgs.obscura`. Windows users can run the Scoop manifest from the repo.

## Pick a build variant

- **Default archive.** Rendering on, stealth transport off. This build covers most agent browsing and scraping work.
- **Stealth archive.** Adds the stealth transport for sites that block plain automation. The stealth build compiles BoringSSL, so source builds need CMake, Clang, and the libclang libraries.
- **No-render archive.** Drops the rendering engine for fetch jobs that stay light. A WebGL 1 preview exists as a separate Linux x86_64 archive with a sandboxed graphics helper.

## What it costs and where it falls short

Obscura is free and open source under Apache-2.0 at [github.com/h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura). Cloudflare ported Obscura to Workers while building Kitesurf, its agent browser. Standard archives carry no WebGL support. The first Rust source build compiles V8 from source and takes about 5 minutes. Obscura Cloud, the hosted version with managed infrastructure and residential proxies, sits on a waitlist while the engine stays free.

## Full Setup Guide

Run the engine in Docker with a CDP token and bind port 9222 to loopback:

```bash
export OBSCURA_CDP_TOKEN="$(openssl rand -hex 32)"
docker run -d --name obscura -p 127.0.0.1:9222:9222 \
  -e OBSCURA_CDP_TOKEN \
  h4ckf0r0day/obscura
```

Publish to loopback as shown. A `-p 9222:9222` bind exposes CDP on every interface. Mounted storage directories must stay writable by uid 65532. Put the port behind a reverse proxy on your VPS. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for services like this.

## Who should run Obscura

Run Obscura if your agent or scraper pays for a Chromium process per page and you want a CDP endpoint in one small container. Docs live at [obscura.sh](https://obscura.sh).
