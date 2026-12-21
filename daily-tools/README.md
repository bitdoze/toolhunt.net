# Daily tools discovery and publishing playbook (`daily-tools/`)

[ToolHunt.net](https://toolhunt.net) tracks 153 software tools in `daily-tools/tracker.json` to filter daily launches from X, Reddit, and GitHub without repeating past research. Every accepted tool requires a verified screenshot, a humanizer rewrite, and a 0-hit `unslop-seo` pass before publication.

Point any coding agent at `daily-tools/README.md` with this prompt:
> "Run the daily-tools discovery flow, log what you find and discard with screenshots, run the humanizer pass on the tools, and run unslop-seo after until the check script prints 0 hits."

---

## How are files organized in `daily-tools/`?

Six paths in this repository store the discovery rules, deduplication database, visual evidence, and run history. Check `daily-tools/tracker.json` first on every run so you never research a known tool twice.

| Path | Purpose |
| --- | --- |
| `daily-tools/README.md` | Master playbook covering taste criteria, `ego-browser` search steps, screenshot capture, humanizer rules, and `unslop-seo` checks. |
| `daily-tools/tracker.json` | Canonical JSON database tracking `published` (117), `reference` (12), `found` (15), and `discarded` (9) tools. |
| `daily-tools/found.md` | Curated catalog of 12 reference benchmarks and 15 newly found tools with embedded screenshots and self-contained comparison blocks. |
| `daily-tools/discarded.md` | Log of rejected tools with reason codes (`windows-only`, `closed-saas`, `duplicate`, `low-signal`, `security-risk`, `archived`). |
| `daily-tools/runs/YYYY-MM-DD.md` | Per-run audit logs recording exact X queries, Reddit threads, GitHub searches, and outcomes. |
| `daily-tools/screenshots/` | Visual archive of `<=1600px` PNG screenshots (`<slug>.png`) compressed with `sharp`. |
| `scripts/daily-tools.mjs` | CLI utility (`npm run daily-tools`) for deduplication lookups, tracker updates, screenshot checks, and the 20-point `unslop-seo` linter. |

---

## What kind of tools match Dragos's taste profile?

Dragos selects native Rust, GPUI, Rune, and Swift desktop apps, coding-agent multiplexers, and Docker-ready self-hosted infrastructure with free or open-source licenses. Thin SaaS wrappers, Windows-only apps, and paywalled cloud tools get discarded immediately.

### Pillar 1: coding agent runtimes, multiplexers, and harnesses

Tools that run, multiplex, or supervise coding agents (`Claude Code`, `Codex`, `OpenCode`, `OMP`, `Gemini CLI`, `Grok`) across terminal panes, desktop workspaces, background daemons, or mobile control planes:

- **T3 Code** (`https://t3.codes`, `pingdotgg/t3code`): Open-source web and mobile control plane for steering Claude Code, Codex, and local agent threads remotely.
- **OpenBot** (`https://open.bot`, `openbot-hub/openbot` and `CopilotKit/OpenBot`): Local-first desktop workspace that runs Codex, Claude Code, Gemini, and Grok together as a multi-agent team.
- **OpenCode Desktop Rune** (`anomalyco/opencode-rune`): Native Rust desktop client and session crates rendered on the Rune GPU engine (`Metal`, `DX12`, `Vulkan`, `WebGPU`), paired with extensions like `anak1n-twelf/rune-betterui`.
- **Orca** (`https://orca.dev`, `stablyai/orca`): Agent IDE that runs parallel coding bot fleets on your existing Claude, Grok, or OpenAI subscriptions across desktop, mobile, and remote runtimes.
- **Tern** (`https://stencil.so/tern`, `stencil-hq/tern`): Stencil Labs' Rust-native neoterminal with the file workspace, diff viewer, and agent blocks wired directly into terminal panes.
- **OMP** (`https://stencil.so`, `stencil-hq`): Stencil Labs' CLI coding agent with concurrent subagent DAG waves, AST-aware code edits, LSP queries, persistent bash, and Bun/Python eval kernels.
- **Rex** (`shuv1337/rex-rune`): Superlogical's terminal multiplexer for coding agents with CLI session control, native WebKit browser panes (`acoyfellow/rexweb`), and agent attention boards (`vanducng/rexboard`).
- **Herdr** (`https://herdr.dev`, `herdrdev/herdr`): Rust terminal multiplexer and GPUI desktop app (`herdr-app`) that detects coding agents in panes, tracks worktree diffs, and opens side-by-side GPUI browser tabs.
- **Pine** (`https://pine.pmnd.re`, `pmndre/pine`): Poimandres' reactive local daemon harness where persistent agents wake on folder edits, Slack messages, Telegram chats, cameras, RSS feeds, and sensors.

### Pillar 2: native Rust, GPUI, Rune, and Swift desktop or CLI utilities

Local-first native apps built in Rust, GPUI, Rune, Swift, or Zig that replace slow Electron or OS utilities with sub-20ms response times and zero telemetry:

- **RustyFiles** (`https://rustyfiles.com`, `gelenmedya/rustyfiles`): GPU-accelerated file manager in Rust and GPUI for macOS and Windows that opens 100,000-file folders in under 0.2 seconds with dual panes, tabs, and DirectLook previews.
- **Hyperbox** (`https://hyperbox.email`, `daedlock/hyperbox`, from `https://t.co/GxqsnFOInc`): Local-first IMAP/SMTP email and calendar client written in Rust with 17ms UI latency across macOS, Linux, and Windows.
- **Leaf** (`https://leaf.dipxsy.app`, `DeepanshuMishraa/leaf`): Terminal reader for PDFs, Markdown, Office documents, and web articles that also renders PR diffs and lets you sketch on agent plans.
- **OpenLogi** (`https://openlogi.org`, `AprilNEA/OpenLogi`): Native Rust and GPUI replacement for Logitech Options+ that configures HID++ button remaps, DPI, and SmartShift offline.
- **Anarlog** (`https://anarlog.so`, `fastrepl/anarlog`) and **Yogurt** (`https://yogurt.so`, `FrigadeHQ/yogurt`): Open-source, local-first macOS meeting notetakers (Granola alternatives) with local storage and BYOK model support.
- **rdisk** (`https://rdisk.1bye.dev`, `1bye/rdisk`): Rust CLI disk cleaner for macOS built for humans and AI agents (`rdisk scan`, `rdisk plan`, `rdisk clean`, `rdisk undo`).

### Pillar 3: self-hosted developer and homelab infrastructure

Docker Compose or single-binary self-hosted services with clean web UIs, microVM sandboxes, or low-latency networking:

- **Vibemon** (`https://stencil-hq.github.io/vibemon/`, `stencil-hq/vibemon`): Stencil Labs' self-hosted E2B-compatible sandboxes on Linux KVM and macOS HVF microVMs with copy-on-write snapshots.
- **TailRemote** (`https://tailremote.com`, `LewisOrton/tailremote`): 0.5 MB native C host for macOS, Windows, and Linux that streams low-latency remote desktop sessions to a browser over Tailscale or LAN.
- **Holm** (`man15h/holm`): Self-hosted family and team startpage with SSO group filtering and a `Ctrl+K` Spotlight search bar that queries inside Immich, Jellyfin, Plex, and Paperless-ngx.

### Hard discard rules

Reject any candidate that hits one of these six rules and log it in `daily-tools/discarded.md`:

1. **Already tracked**: Listed in `daily-tools/tracker.json` under `published`, `reference`, `found`, or `discarded`.
2. **Windows-only or Android-only**: Does not run on macOS, Linux/Docker, or the web (for example, `Ray-lea/Argus`, `Koimsurai/Arke`, `Lemxy/WinRust`).
3. **Closed-source marketing SaaS**: Paid social-media growth automation or cloud-only wrappers with no open-source repo or free local mode (for example, `pamba.app`).
4. **Grey-market or botted-star repos**: Token-scraping proxies, cookie-hijacking routers, or repos with fake star spikes (for example, `Ebony-Vinyl/dsh-our-free-model`).
5. **Archived upstream**: Marked as a public archive on GitHub without an active replacement repo (for example, `bytebot-ai/bytebot`).
6. **Duplicate paid micro-utilities**: Single-purpose paid Mac apps that duplicate a free or open-source entry already live on ToolHunt (for example, `Foldicon` vs `/mac/iconize-folder/`).

---

## How do you run a daily discovery pass?

Execute the seven steps below in order whenever you run a discovery session. Use `ego-browser` for X and Reddit so the agent reads Dragos's logged-in bookmarks and feeds directly.

```mermaid
flowchart LR
  A[1. Check tracker.json] --> B[2. Scan X in ego-browser]
  B --> C[3. Scan Reddit in ego-browser]
  C --> D[4. Query GitHub API]
  D --> E[5. Capture PNG screenshots]
  E --> F[6. Humanizer pass]
  F --> G[7. Unslop-SEO pass + verify]
```

### Step 1: check `tracker.json` before researching

Run the CLI lookup before opening any repo or landing page:

```bash
npm run daily-tools -- status
npm run daily-tools -- check <slug-or-url-or-name>
```

Skip any candidate that returns `KNOWN`.

### Step 2: scan X (Twitter) via `ego-browser`

Load the `ego-browser` usage guide first:

```bash
ego-browser skill
```

Open one `TaskSpace` and inspect these three X feeds in order:

1. **X Bookmarks (`https://x.com/i/bookmarks`)**: Check this first. Dragos bookmarks tools on X for later evaluation. Extract all bookmarked tweets and resolve every `t.co` link with `curl -sIL -o /dev/null -w "%{url_effective}\n" <url>`.
2. **X Home Feed (`https://x.com/home`)**: Scroll 2 to 3 viewports to catch new releases from accounts he follows (`@stencil_hq`, `@orhundev`, `@rustaceans_rs`, `@pmndrs`, `@pingdotgg`, `@herdrdev`, `@coollabsio`).
3. **X Search (`https://x.com/search`)**: Run both Top and Latest (`&f=live`) searches:
   - `(github.com) (rust OR gpui OR rune OR terminal OR "claude code" OR opencode OR codex OR self-hosted OR macos) min_faves:100`
   - `("open source" OR "open-sourcing" OR "built in rust" OR "self-hosted") (terminal OR agent OR macos OR cli OR docker) min_faves:50`

### Step 3: scan Reddit via `ego-browser`

Reuse the same `ego-browser` page tab to inspect weekly top posts across four subreddits:

- `https://old.reddit.com/r/selfhosted/top/?sort=top&t=week`: Filter for `[Release]`, `Personal Dashboard`, `Automation`, and `New Project Megathread` posts.
- `https://old.reddit.com/r/macapps/top/?sort=top&t=week`: Filter for `[OS]` (Open Source) and `Free` flair posts.
- `https://old.reddit.com/r/commandline/top/?sort=top&t=week`: Filter for `Terminal User Interface` and CLI tools.
- `https://old.reddit.com/r/rust/top/?sort=top&t=week`: Filter for project release posts with macOS or cross-platform binaries.

Close the `ego-browser` task space cleanly when finished:

```js
const task = await useTaskSpace("daily-tools-discovery");
await task.finish({ keep: [] });
```

### Step 4: query GitHub Search API

Run targeted GitHub API queries for repositories created or pushed in recent months:

```bash
# 1. Native Rust + GPUI desktop apps
curl -sG "https://api.github.com/search/repositories" \
  --data-urlencode "q=topic:gpui stars:>50 pushed:>2026-10-01" \
  --data-urlencode "sort=stars" --data-urlencode "order=desc"

# 2. Coding agent harnesses and multiplexers
curl -sG "https://api.github.com/search/repositories" \
  --data-urlencode "q=(topic:claude-code OR topic:opencode OR topic:coding-agent) stars:>100 pushed:>2026-10-01" \
  --data-urlencode "sort=stars" --data-urlencode "order=desc"

# 3. Fresh Rust macOS desktop apps and TUIs
curl -sG "https://api.github.com/search/repositories" \
  --data-urlencode "q=language:Rust (macos OR terminal OR tui) stars:>100 created:>2026-06-01" \
  --data-urlencode "sort=stars" --data-urlencode "order=desc"

# 4. Fresh self-hosted apps
curl -sG "https://api.github.com/search/repositories" \
  --data-urlencode "q=topic:self-hosted stars:>200 created:>2026-08-01" \
  --data-urlencode "sort=stars" --data-urlencode "order=desc"
```

### Step 5: capture and compress screenshots (`daily-tools/screenshots/`)

Every tool in `daily-tools/found.md` requires a verified screenshot at `daily-tools/screenshots/<slug>.png`:

1. **Live website first**: Open the tool's official website in `ego-browser`, wait for hydration, and capture `daily-tools/screenshots/<slug>.png`.
2. **README hero image second**: If the tool is GitHub-only and embeds a UI screenshot or GIF in `README.md`, download that image directly (or extract frame 0 of a GIF with `sharp`).
3. **Rendered README or OpenGraph card third**: For CLI-only repos without a website, capture the isolated `article.markdown-body` or `https://opengraph.githubassets.com/1/<owner>/<repo>`.
4. **Verify and compress**: View new screenshots with `read` to confirm they are not blank frames, then compress with `sharp` (`width <= 1600`, `compressionLevel: 9`, `palette: true`).

---

## How do you humanize and run `unslop-seo` on tool entries?

Every tool added to `daily-tools/found.md` or published to `src/content/{sh,mac,tools,alternatives}/` must pass two sequential writing stages: **Stage 1 (Humanizer)** followed by **Stage 2 (`unslop-seo`)**. Never publish raw LLM output.

### Stage 1: humanizer pass (practitioner voice)

Rewrite all generated descriptions and feature bullets so they read like an engineer who actually installed and tested the binary:

1. **Vary sentence length**: Alternate short 6-word punchy statements (`It runs as a single binary.`) with 15-to-22-word sentences that explain how the tool works under the hood. Never write sentences over 30 words.
2. **Cut throat-clearing intros**: Delete openings like `"Say goodbye to sluggish terminals"` or `"In today's world of software development"`. Start sentence one with what the binary or container does.
3. **Name exact technical parts**: Write `SQLite FTS5`, `macOS HVF microVMs`, `HID++ over USB`, `Docker socket mount`, or `Ctrl+K`, never vague phrases like `"modern tech stack"` or `"rich ecosystem"`.
4. **Active voice only**: Write `"The daemon snapshots the heap to disk"`, not `"The heap is snapshotted by the daemon"`.
5. **One noun per concept**: Call a CLI `the CLI` or `the binary`. Do not cycle through `"this companion"`, `"this powerhouse"`, and `"this solution"`.

### Stage 2: `unslop-seo` pass (answer-engine structure + 20-point linter)

After the humanizer pass, read `skill://unslop-seo` and apply all three phases from the skill:

1. **Phase 1 (Entity and fact grounding)**:
   - Every claim must state a mechanism or a measured number (latency in `ms`, binary size in `MB`, scan speed in seconds, GitHub star count, SPDX license, or CLI subcommand).
   - Run the competitor-swap test on every sentence: if the sentence could appear unchanged on another tool's page, delete it or anchor it to a specific flag, file format, or architecture detail.
2. **Phase 2 (Answer-engine structure)**:
   - **First 40 words**: Lead every file and tool overview with the direct answer, a concrete metric or mechanism, and the primary link.
   - **Headings**: Use sentence case on every `##` and `###` heading (`## Why choose Dockhand over Portainer?`, never Title Case or decorative emojis).
   - **Buyer-question H2s**: Phrase at least 1 `##` heading per page as an exact question a developer or buyer types into search or an LLM, followed immediately by a 1-2 sentence direct answer before any list or table.
   - **Self-contained comparison blocks**: In `daily-tools/found.md` and multi-tool roundups, give every tool the exact same self-contained block structure (`**Verdict:**`, `- **Best for:**`, `- **Strengths:**`, `- **Trade-offs:**`, `- **Pricing:**`) so answer-engine chunkers never mix attributes across tools.
3. **Phase 3 (20-point slop table and automated check)**:
   - **Zero em-dashes (`U+2014`), zero en-dashes (`U+2013`), and zero spaced hyphens**: Use a period, comma, colon, or parentheses instead.
   - **Zero curly quotes (`U+201C` to `U+201F`)**: Use straight ASCII quotes (`"` and `'`) only.
   - **Zero negative contrast frames and zero banned AI vocabulary**: Strip every pattern listed in `skill://unslop-seo`:
     ```text
     Banned frames: "Not just X, but Y" | "It's not X, it's Y" | " - "
     Banned words:  delve, pivotal, tapestry, landscape, testament, underscore,
                    foster, garner, interplay, intricate, crucial, vibrant,
                    showcase, utilize, leverage, seamless, paradigm, bedrock,
                    substrate, north star, flywheel, nexus, locus, blazing-fast,
                    groundbreaking, game-changing, cutting-edge, revolutionary,
                    world-class, next-generation, robust, serves as, stands as,
                    boasts, in order to, due to the fact that, facilitate,
                    commence, significantly, easily, moreover, furthermore,
                    additionally
     ```
   - **Run the automated `unslop-seo` check**:
     ```bash
     npm run daily-tools -- unslop daily-tools/README.md daily-tools/found.md daily-tools/discarded.md
     ```
     Rewrite any flagged line until the command prints `0 hits`. `npm run daily-tools -- verify` also runs this check automatically across all `daily-tools/` Markdown files.

---

## How do you publish an approved tool to ToolHunt.net?

When Dragos asks to publish one or more tools from `daily-tools/found.md` into the live site, follow these five steps.

### Step 1: pick the target collection and taxonomy category

Check `src/data/categories.ts` and pick an allowed category string:

- **Self-hosted (`sh`)** -> `src/content/sh/<slug>.md`
  - Allowed `category`: `AI Development`, `AI Infrastructure`, `Analytics`, `Automation`, `Backend`, `Backup`, `Container Management`, `DevOps`, `Document Tools`, `Documentation`, `Email Marketing`, `File Storage`, `No-Code`, `Platform as a Service`, `Productivity`, `Search`, `Server Management`, `Storage`, `Survey & Feedback`
- **Mac apps (`mac`)** -> `src/content/mac/<slug>.md`
  - Allowed `category`: `AI`, `Design`, `Development`, `Productivity`, `Utilities`
  - Allowed `pricing`: `Free` | `Paid` | `Freemium`
- **Online tools (`tools`)** -> `src/content/tools/<slug>.md`
  - Allowed `category`: `Design`, `Image Optimization`, `Marketing`, `Productivity`, `Utilities`

### Step 2: scaffold the entry and prepare images

```bash
npm run new:sh -- <slug> --title "<Title>: <Short Tagline>" --category "<Category>"
# or:
npm run new:mac -- <slug> --title "<Title>: <Short Tagline>" --category "<Category>"
```

Replace the placeholder images in `public/images/<collection>/`:
- Save the official icon or repo avatar to `public/images/<collection>/<slug>-logo.png` (or `.webp`).
- Copy or convert `daily-tools/screenshots/<slug>.png` to `public/images/<collection>/<slug>-ui.png` (or `.webp`).
- Run `npm run images:optimize`.

### Step 3: write humanized, unslop-verified content

Write the entry in `src/content/<collection>/<slug>.md`:
- Put the direct answer, primary mechanism/metric, and official link in the first 40 words after the frontmatter.
- Use sentence-case `##` headings, including at least one buyer-question `##` heading (`## How does <Tool> compare to <Alternative>?` or `## When should you run <Tool> instead of <Alternative>?`) followed by a 1-2 sentence direct answer.
- For `sh` entries, include `## Full Setup Guide` with a `bitdoze.com` link when available.

### Step 4: run the `unslop-seo` check on the new entry

```bash
npm run daily-tools -- unslop src/content/<collection>/<slug>.md
```

Fix every reported line until the check prints `0 hits`.

### Step 5: mark published in `tracker.json` and run CI

```bash
npm run daily-tools -- mark-published <slug> <collection>
npm run daily-tools -- verify
npm run ci
```

---

## How is the daily 09:00 AM Tern and OMP schedule configured?

Tern's built-in Carly scheduler (`tern.carly.schedule`) runs task `#1` (`ToolHunt Daily 3 Tools (OMP)`) every day at `09:00:00` local time and spawns an `omp` agent tab in `/Users/dragos/projects/toolhunt.net` via `cx.agents:start`. You can inspect, update, or trigger this schedule at any time from the terminal or from **Settings > Carly > Scheduled** (`carly_tasks`).

**Model:** the schedule pins `omp --model muse-code/muse-ember-1.1:max` through the `command` field of `cx.agents:start`. The run therefore uses `muse-code/muse-ember-1.1:max` at `max` effort and does not depend on Tern's new-agent setting or the omp default model role. Override it with `--model` on the `schedule` or `run-now` command.

**Push:** step 5 of the flow commits only the files from that run (the 3 content entries under `src/content/`, their images, and the `daily-tools/` logs, tracker, run files, and screenshots) as `daily-tools: add <slug1>, <slug2>, <slug3>`, then pushes to `origin main` and confirms no unpushed commits remain. Unrelated pre-existing changes stay uncommitted. A rejected push gets one `git pull --rebase` and retry. A second failure leaves the commit local and reports the error in the tab.

```bash
# Install or update the daily 09:00 AM schedule in Tern
npm run daily-tools -- schedule

# Change the schedule time (for example, weekdays at 09:30)
npm run daily-tools -- schedule --when "weekdays 09:30"

# Trigger an immediate OMP discovery + 3-tool publish + commit + push tab in Tern right now
npm run daily-tools -- run-now

# Use a different model for the scheduled or manual run
npm run daily-tools -- schedule --model <provider/model>

# Or run OMP directly in print mode from any shell
omp -p --model muse-code/muse-ember-1.1:max --cwd /Users/dragos/projects/toolhunt.net \
  "Read daily-tools/README.md, find 3 new tools on X, Reddit, and GitHub, humanize them, run unslop-seo to 0 hits, publish them, commit them, and push to origin main."
```
