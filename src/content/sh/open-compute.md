---
title: "open-compute: Cloudflare Workers on your own hardware in one binary"
publishedDate: 2026-12-26
logo: "/images/sh/open-compute-logo.webp"
uiImage: "/images/sh/open-compute-ui.png"
description: "Self-hosted Cloudflare Workers platform in one Rust binary at 4,579 stars. A verified workerd fork, SQLite metadata, and local or S3 storage run Workers, KV, D1, and R2 on one machine."
keyFeatures: [
  "One Rust binary (ocd) holds runtime, control plane, scheduler, and bindings",
  "Pinned, checksum verified workerd fork, isolates start in milliseconds",
  "2,256 stable API members and overloads in the compatibility inventory",
  "Workers, KV, D1, R2, Durable Objects, Queues, Workflows, Cron, and Static Assets",
  "SQLite stores metadata, local files store objects, S3 storage stays optional",
  "ocd capabilities, ocd portable, and ocd dashboard drive the local instance"
]
category: "Platform as a Service"
alternativeTo: "Cloudflare Workers"
checkItUrl: "https://open-compute.dev"
---

[open-compute](https://open-compute.dev) (4,579 GitHub stars, Apache-2.0) runs Cloudflare Workers programs on one machine you own. One Rust binary called `ocd` holds the runtime, control plane, and scheduler. SQLite stores platform metadata. Local files or an S3 compatible bucket store the object bytes.

## How does open-compute compare to Cloudflare Workers?

Cloudflare runs Workers on its global edge network behind an account and usage billing. open-compute runs the same module worker code and binding names on a single host, with local storage defaults and no vendor account in the loop.

## What one binary replaces

- **No sidecar services.** No Kubernetes, Redis, Postgres, or service mesh sits beside the daemon. Copy the binary to a host, point it at a directory, and it serves traffic.
- **Isolates start in milliseconds.** Worker code runs on a pinned, checksum verified workerd fork. The site claims sub-millisecond starts. You avoid one process or container per request.
- **Bindings keep their Cloudflare names.** KV, D1, R2, Durable Objects, Queues, Workflows, Cron, Cache, Images, Vectorize, AI Search, Artifacts, Static Assets, Service Bindings, Dynamic Workers, LogTail, and Gateway ship in the one binary.
- **The daemon reports its own surface.** Run `ocd capabilities --json` and read the API surface from the running instance. The compatibility inventory counts 2,256 stable members and overloads.

## Deploy with the cf workflow you know

Write standard module workers with `export default { fetch }`. Keep a `cloudflare.config.ts` and drive deploys through the cf and Vite plugin v2 workflow. Node.js 22.18 or later runs cf, and `ocd cf` selects the deployment target. The Cloudflare v4 API path (`/client/v4`) works with cf and the official SDK. General Workers AI inference sits on the not yet list in the compatibility table.

## Run it on one host

```bash
curl -fsSL https://open-compute.dev/install.sh | sh
ocd setup --yes
ocd status
ocd dashboard
```

`ocd portable` runs one isolated, loopback only instance with no service registration. It prints one JSON `ready` line with the API base URL and writes a private deployer token per launch. For a host-wide service that starts before login, `ocd setup --system` registers systemd on Linux, launchd on macOS, or a Windows service.

## Full Setup Guide

Install with the script above, then run `ocd setup --yes` and `ocd status`. The [docs](https://open-compute.dev/docs/) cover the compatibility guide, project architecture, and CLI reference. Read the single-node differences before you move a production worker. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for services like this.

## What it costs and where it falls short

open-compute is free under Apache-2.0. The scope is one machine, one daemon, and one object authority per instance. Multi-host scheduling stays out of the design. Behavior can differ from Cloudflare in places the compatibility guide lists, so test the workers you plan to move.

## Who should run open-compute

Run it if you want Workers semantics on hardware you control, at lab scale or on one VPS, and you would rather operate one binary than a small platform team stack.
