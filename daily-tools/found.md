# Curated reference benchmarks and newly discovered tools (`daily-tools/found.md`)

[T3 Code](https://t3.codes), [Herdr](https://herdr.dev), and [RustyFiles](https://rustyfiles.com) define our baseline for native Rust/GPUI apps and coding-agent harnesses across 59 pictured tools (`12` reference benchmarks, `15` discoveries from the 2026-12-21 morning run, `8` from the afternoon run, `9` from the 2026-12-22 run, `3` from the 2026-12-23 run, `3` from the first 2026-12-24 run, `3` from the second 2026-12-24 run, and `6` from the 2026-12-25 runs). Every entry below includes a local screenshot in `daily-tools/screenshots/` and a self-contained evaluation block.

---

## Which reference tools define our selection bar for coding agents and native apps?

Twelve benchmark tools set the quality bar for ToolHunt discovery: nine focus on coding-agent orchestration and terminal multiplexing (`t3code`, `openbot`, `opencode-rune`, `orca`, `tern`, `omp`, `rex`, `herdr`, `pine`), and three replace slow desktop utilities with native Rust binaries (`hyperbox`, `leaf`, `rustyfiles`).

### 1. T3 Code (`t3code`, best for remote and mobile control of local coding agents)

![T3 Code](./screenshots/t3code.png)

**Verdict:** Open-source TypeScript control plane (`107.1k` GitHub stars) that drives local Claude Code, Codex, and terminal agent threads from any browser or phone.

- **Best for:** Developers who start long coding-agent runs on a workstation and want to approve tool calls or steer threads from a phone or second laptop.
- **Strengths:** Connects to existing local CLI subscriptions, syncs live terminal diffs, and exposes a web app (`https://t3.codes`) plus desktop client under an MIT license.
- **Trade-offs:** Requires a host machine running the underlying agent CLI (`claude` or `codex`).
- **Pricing:** Free and open source (`MIT`, https://github.com/pingdotgg/t3code).
- **ToolHunt target:** `mac` / `Development` (alternative to `Cursor`, cloud agent dashboards).

---

### 2. OpenBot (`openbot`, best for orchestrating multi-vendor agent teams on one desktop)

![OpenBot](./screenshots/openbot.png)

**Verdict:** Local-first desktop workspace (`18.5k` stars on `openbot-hub/openbot`, `16.6k` stars on `CopilotKit/OpenBot`) that coordinates Claude Code, Codex, Gemini, and Grok in one shared project view.

- **Best for:** Engineers mixing multiple model providers on the same repository without copying context between separate CLI windows.
- **Strengths:** Runs locally on macOS, Windows, and Linux, supports custom MCP tools, and offers a self-hostable runtime (`https://open.bot`).
- **Trade-offs:** Higher memory footprint when running four concurrent agent runtimes side by side.
- **Pricing:** Free and open source (`MIT`, https://github.com/openbot-hub/openbot).
- **ToolHunt target:** `mac` / `AI` (alternative to closed AI coworker subscriptions).

---

### 3. OpenCode Desktop Rune (`opencode-rune`, best for GPU-rendered OpenCode sessions without Electron)

![OpenCode Desktop Rune](./screenshots/opencode-rune.png)

**Verdict:** Native Rust rewrite of the OpenCode desktop client (`3.0k` stars) built on the Rune GPU UI framework across Metal, DX12, Vulkan, and WebGPU.

- **Best for:** OpenCode users who want native Rust startup speed and embeddable session crates instead of an Electron wrapper.
- **Strengths:** Renders UI panes directly on the GPU via `rune-surface`, ships reusable Rust crates for session state, and supports native card extensions like `rune-betterui`.
- **Trade-offs:** Repository (`anomalyco/opencode-rune`) was archived on 2026-12-16 as upstream consolidates desktop builds.
- **Pricing:** Free and open source (`MIT`, https://github.com/anomalyco/opencode-rune).
- **ToolHunt target:** `mac` / `Development` (alternative to Electron coding IDEs).

---

### 4. Orca (`orca`, best for running high-count parallel coding bot fleets)

![Orca](./screenshots/orca.png)

**Verdict:** Parallel agent IDE (`200.9k` GitHub stars) that runs a fleet of coding bots using your existing Claude Code, Grok, Agy, or Codex subscriptions across desktop, mobile, and remote hosts.

- **Best for:** Developers dispatching 5 to 20 independent bugfixes or refactors in parallel worktrees.
- **Strengths:** Reuses flat-rate CLI subscriptions instead of per-token API markups, isolates each bot in its own git branch, and syncs session state to mobile (`https://orca.dev`).
- **Trade-offs:** Heavy parallel bot runs can hit provider rate limits on standard single-seat plans.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/stablyai/orca).
- **ToolHunt target:** `mac` / `Development` (alternative to single-thread coding IDEs).

---

### 5. Tern (`tern`, best for a Rust-native terminal with integrated workspace blocks)

![Tern](./screenshots/tern.png)

**Verdict:** Stencil Labs' Rust-native neoterminal (`2.2k` stars) that wires file trees, diff inspection, and interactive agent blocks directly into terminal tabs.

- **Best for:** Engineers living in the terminal who want IDE-grade workspace awareness and browser/diff blocks without switching to VS Code.
- **Strengths:** Written in native Rust (`https://stencil.so/tern`), exposes an open MIT SDK (`github.com/stencil-hq/tern/tree/main/sdk`) for custom plugins, and pairs directly with `omp`.
- **Trade-offs:** Core terminal binary is proprietary while the plugin SDK is MIT-licensed.
- **Pricing:** Free download (`https://stencil.so/tern`, https://github.com/stencil-hq/tern).
- **ToolHunt target:** `mac` / `Development` (alternative to `iTerm2`, `Warp`).

---

### 6. OMP (`omp`, best for CLI multi-agent DAG execution and AST-level refactoring)

![OMP](./screenshots/omp.png)

**Verdict:** Stencil Labs' CLI coding agent that spawns concurrent subagent waves (`scout`, `task`, `reviewer`), edits code via AST/LSP tools, and runs persistent Bash, Python, and Bun kernels.

- **Best for:** Senior engineers who want deterministic terminal workflows, zero-ceremony edits, and subagents that coordinate over local `agent://` and `proc://` URIs.
- **Strengths:** Built-in `ast_edit`, `lsp`, `find`, supervised background services, selective shared-worktree commits, and inline SVG/Mermaid rendering (`https://stencil.so`).
- **Trade-offs:** Designed for technical CLI users rather than non-technical chat workflows.
- **Pricing:** Commercial CLI by Stencil Labs (`https://stencil.so`).
- **ToolHunt target:** `mac` / `Development` (alternative to `Claude Code`, `Codex CLI`).

---

### 7. Rex (`rex`, best for multiplexing coding agents with native WebKit panes)

![Rex](./screenshots/rex.png)

**Verdict:** Superlogical's terminal multiplexer for coding agents, programmable from the `rex` CLI and supported by an open Rust/Rune ecosystem (`shuv1337/rex-rune`, `acoyfellow/rexweb`, `vanducng/rexboard`).

- **Best for:** Developers running multiple terminal agents who need programmatic pane splits, live terminal output inspection, and side-by-side WebKit previews.
- **Strengths:** CLI-driven session and pane layout (`rex whoami --json`), native Linux client in Rust on Rune (`293` stars), and `rexboard` attention tracking for idle agents.
- **Trade-offs:** Ecosystem tools are split across several companion repositories.
- **Pricing:** Free CLI and open-source MIT companion clients (https://github.com/shuv1337/rex-rune).
- **ToolHunt target:** `mac` / `Development` (alternative to `tmux`, `Zellij`).

---

### 8. Herdr (`herdr`, best for programmable GPUI workspaces built around coding agents)

![Herdr](./screenshots/herdr.png)

**Verdict:** Rust runtime (`56.1k` stars on `herdrdev/herdr`) and GPUI desktop app (`4.3k` stars on `herdrdev/herdr-app`) that organizes coding agents into workspaces, tabs, and panes with built-in checkpoint diffs and browser previews.

- **Best for:** Teams and solo builders who want their coding agents to open side-by-side GPUI browser tabs, inspect neighboring terminal panes via `HERDR_ENV=1`, and share custom window mods (`1,844` community mods).
- **Strengths:** Recognizes active coding agents inside panes, tracks worktree notes and PR CI status, and runs across macOS, Windows, Linux, and mobile (`https://herdr.dev`).
- **Trade-offs:** Agent CLI control commands require running inside a Herdr-managed pane (`HERDR_ENV=1`).
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/herdrdev/herdr).
- **ToolHunt target:** `mac` / `Development` (alternative to `tmux`, `iTerm2`).

---

### 9. Hyperbox (`hyperbox`, best for sub-20ms local-first desktop email in Rust)

![Hyperbox](./screenshots/hyperbox.png)

**Verdict:** Cross-platform desktop email and calendar client written in Rust (`1.2k` stars) that delivers 17ms UI response latency with local-first IMAP/SMTP storage.

- **Best for:** Developers tired of 800 MB Electron mail apps or $30/month Superhuman subscriptions who want instant offline search on macOS, Linux, and Windows.
- **Strengths:** Native Rust core with Qt/QML rendering (`https://hyperbox.email`), full offline message indexing, and zero cloud middleman servers.
- **Trade-offs:** Early `v0.1.x` release cycle (`v0.1.68` resolved from `https://t.co/GxqsnFOInc`); JMAP support is still maturing compared to IMAP/SMTP.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/daedlock/hyperbox).
- **ToolHunt target:** `mac` / `Productivity` (alternative to `Superhuman`, `Thunderbird`).

---

### 10. Pine (`pine`, best for event-driven background agents that wake without a prompt)

![Pine](./screenshots/pine.png)

**Verdict:** Poimandres' reactive local daemon (`874` stars) that runs persistent coding and automation agents triggered by 21+ event sources even after you close the app window.

- **Best for:** Developers who want agents to wake automatically when a file lands in a folder, a bug arrives in Slack or Telegram, a camera uploads a clip, or an RSS feed updates.
- **Strengths:** One-line install (`npm install -g @pmndrs/pine`), git worktree isolation, inline diffs, infinite HTML design canvas beside chat, and `/undo` support (`https://pine.pmnd.re`).
- **Trade-offs:** Background event listeners require keeping the local `pine` daemon process active.
- **Pricing:** Free and open source (`MIT`, https://github.com/pmndre/pine).
- **ToolHunt target:** `mac` / `AI` (alternative to prompt-only coding CLIs).

---

### 11. Leaf (`leaf`, best for reading PDFs, Markdown, and PR diffs in the terminal)

![Leaf](./screenshots/leaf.png)

**Verdict:** Rust terminal reader (`1.1k` stars) that renders PDFs, Markdown, Office documents, web articles, and pull-request diffs inside the terminal while letting you annotate coding-agent plans.

- **Best for:** Terminal-first developers who want one command (`leaf`) to read docs, inspect PDFs, and mark up agent implementation plans without switching to a browser.
- **Strengths:** Single-line shell installer (`curl -fsSL https://leaf.dipxsy.app | sh`), supports `standard`, `reader`, and `custom` profiles, and jumps directly to Markdown headings.
- **Trade-offs:** Full inline PDF graphics work best in terminals supporting modern image protocols (Ghostty, Kitty, WezTerm, Tern).
- **Pricing:** Free and open source (`MIT`, https://github.com/DeepanshuMishraa/leaf).
- **ToolHunt target:** `mac` / `Utilities` (alternative to `glow`, `less`, `macOS Preview`).

---

### 12. RustyFiles (`rustyfiles`, best for replacing macOS Finder and Windows Explorer with Rust + GPUI)

![RustyFiles](./screenshots/rustyfiles.png)

**Verdict:** GPU-accelerated file manager written in Rust and GPUI (`17.3k` stars) for macOS and Windows that opens 100,000-file directories in under 0.2 seconds without blocking the UI thread.

- **Best for:** Power users frustrated by macOS Finder hangs on large repositories, network shares, or nested ZIP/7z/RAR archives.
- **Strengths:** Runs all disk I/O, icon lookups, and thumbnail generation off the UI thread; includes dual panes, tabs, DirectLook previews, bulk rename, git status badges, and archive browsing as folders (`https://rustyfiles.com`).
- **Trade-offs:** macOS build (`rustyfiles-mac.dmg`) is currently in signed/notarized beta; Linux port is still in progress.
- **Pricing:** Free and open source (`MIT`, https://github.com/gelenmedya/rustyfiles).
- **ToolHunt target:** `mac` / `Utilities` (alternative to `macOS Finder`, `ForkLift`).

---

## Which new tools did we discover on X, Reddit, and GitHub on 2026-12-21?

Fifteen new tools passed our filters during the 2026-12-21 discovery run (`12` for `mac` and `3` for `sh`), led by [OpenLogi](https://openlogi.org) (`27.4k` stars), [CC Switch](https://ccswitch.io) (`162.9k` stars), and [Rune BetterUI](https://github.com/anak1n-twelf/rune-betterui) from Dragos's X bookmarks.

### 1. Rune BetterUI (`rune-betterui`, best for rendering interactive native cards in OpenCode Rune)

![Rune BetterUI](./screenshots/rune-betterui.png)

**Verdict:** Rust extension for OpenCode Rune desktop (found in Dragos's X bookmarks via `@Anak1n_I`, `35` stars) that turns model tool calls into native interactive charts, sortable tables, timelines, and forms.

- **Best for:** OpenCode Rune desktop users who want structured visual cards rendered directly below agent messages instead of raw ASCII tables.
- **Strengths:** Native Rust/Rune card components (`chart`, `table`, `datatable`, `timeline`, `choice`, `form`, `weather`) with clickable follow-up prompts.
- **Trade-offs:** Requires the OpenCode Rune desktop client (`anomalyco/opencode-rune` or compatible fork).
- **Pricing:** Free and open source (`MIT`, https://github.com/anak1n-twelf/rune-betterui).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to plain Markdown agent output).

---

### 2. rdisk (`rdisk`, best for reversible macOS disk cleanup by humans or AI agents)

![rdisk](./screenshots/rdisk.png)

**Verdict:** Open-source Rust CLI for macOS (found on X home feed via `@MrBye32`) that deep-scans a 1 TB drive in 59 seconds (or runs a quick scan in 3 seconds), stages safe cleanup plans to Trash, and restores everything via `rdisk undo`.

- **Best for:** Mac developers whose SSDs fill up with Cargo/Node build artifacts, package caches, logs, and old coding-agent session transcripts.
- **Strengths:** Four-command workflow (`rdisk scan`, `rdisk plan`, `rdisk clean`, `rdisk undo`), read-only inspection by default, and structured CLI output designed for AI coding agents (`https://rdisk.1bye.dev`).
- **Trade-offs:** macOS-only CLI with no standalone GUI window.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/1bye/rdisk).
- **ToolHunt target:** `mac` / `Utilities` (`Free`, alternative to `CleanMyMac`, `DaisyDisk`).

---

### 3. OpenLogi (`openlogi`, best for replacing Logitech Options+ with a native Rust + GPUI app)

![OpenLogi](./screenshots/openlogi.png)

**Verdict:** Native, local-first Rust and GPUI desktop app (`27.4k` stars) that configures Logitech mice and keyboards directly over the HID++ protocol without accounts, background bloat, or telemetry.

- **Best for:** macOS and Windows developers using MX Master or MX Anywhere mice who refuse to run Logitech's 600 MB Options+ background updater and cloud login daemon.
- **Strengths:** Direct USB/Bolt/Bluetooth HID++ device communication, per-button remapping, DPI curves, and SmartShift ratchet thresholds (`https://openlogi.org`).
- **Trade-offs:** Supports HID++ 2.0+ Logitech devices only; older HID++ 1.0 receivers have limited feature coverage.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/AprilNEA/OpenLogi).
- **ToolHunt target:** `mac` / `Utilities` (`Free`, alternative to `Logitech Options+`).

---

### 4. Anarlog (`anarlog`, best for private meeting notes in native Rust + GPUI + SQLite)

![Anarlog](./screenshots/anarlog.png)

**Verdict:** Open-source, local-first AI meeting notepad (`12.1k` stars) built in native Rust and GPUI that records system audio without meeting bots and stores every note in local SQLite.

- **Best for:** Engineers and founders who want Granola-style meeting summaries on macOS using their own API keys (BYOK) or local models with zero cloud storage.
- **Strengths:** Native GPUI responsiveness, direct system-audio capture without joining Zoom/Meet as a bot participant, local SQLite database, and BYOK model configuration (`https://anarlog.so`).
- **Trade-offs:** Requires supplying your own STT/LLM API key or local model endpoint.
- **Pricing:** Free and open source (`MIT`, https://github.com/fastrepl/anarlog).
- **ToolHunt target:** `mac` / `AI` (`Free`, alternative to `Granola`, `Otter.ai`).

---

### 5. Gentle Shell Desktop (`gentle-shell`, best for tiling AI coding agents with Git and a browser in GPUI)

![Gentle Shell Desktop](./screenshots/gentle-shell.png)

**Verdict:** Cross-platform desktop workspace built in Rust and GPUI (`780` stars) that combines tiling terminal panes, Git diff review, generative UI blocks, and an in-app browser in one native window.

- **Best for:** Developers steering multiple CLI coding agents on macOS, Windows, or Linux who want tiling terminal panes and an embedded browser without Electron memory overhead.
- **Strengths:** GPU-rendered GPUI tiling layout, integrated Git staging and diff viewer, and native generative UI panels (`https://gentlemanprogramming.com/gentle-shell-desktop/`).
- **Trade-offs:** Newer project (`780` stars) with fewer community extensions than Herdr or Zed.
- **Pricing:** Free and open source (`MIT`, https://github.com/Gentleman-Programming/gentle-shell-gpui).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to `Cursor`, Electron agent workspaces).

---

### 6. StableBar (`stablebar`, best for customizing the macOS menu bar without shell scripts)

![StableBar](./screenshots/stablebar.png)

**Verdict:** Open-source native Swift menu bar replacement for macOS (`#1` top post on `r/macapps` with `568` points, `1.4k` GitHub stars) that provides SketchyBar-style widgets and themes through a guided GUI.

- **Best for:** Mac users who want a themed, widget-rich menu bar (media controls, calendar, CPU/memory stats, volume, OLED auto-hide) without writing Lua or shell scripts.
- **Strengths:** Native Swift performance, built-in auto-hide in `v0.23.0+` for OLED monitors, and drag-and-drop widget layout (`https://stablebar.app`).
- **Trade-offs:** Replaces the system menu bar layout rather than only hiding icons in the stock bar like Ice.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/stablebox/StableBar).
- **ToolHunt target:** `mac` / `Utilities` (`Free`, alternative to `SketchyBar`, `Bartender`).

---

### 7. Yogurt (`yogurt`, best for open-source macOS meeting transcription plus instant voice dictation)

![Yogurt](./screenshots/yogurt.png)

**Verdict:** Free, open-source macOS app (`5.1k` GitHub stars, featured on `r/macapps`) that combines bot-free meeting notes (like Granola) with system-wide voice-to-text dictation in any input field (like Wispr Flow).

- **Best for:** Mac users who want one open-source app for both Zoom/Meet transcription with speaker recognition and hotkey voice dictation across the OS.
- **Strengths:** Multi-language transcription, speaker diarization, global dictation shortcut, and companion iPhone/Apple Watch TestFlight builds (`https://yogurt.so`).
- **Trade-offs:** Running simultaneous audio-capture apps alongside Yogurt can occasionally delay automatic meeting-end detection on Google Meet.
- **Pricing:** Free and open source (`MIT`, https://github.com/FrigadeHQ/yogurt).
- **ToolHunt target:** `mac` / `AI` (`Free`, alternative to `Granola`, `Wispr Flow`).

---

### 8. Blockr (`blockr`, best for prompting before any Mac app makes an outbound network connection)

![Blockr](./screenshots/blockr.png)

**Verdict:** Native macOS per-app outbound firewall (`234` points on `r/macapps`) that intercepts the first outbound connection from any application, prompts for approval, and remembers the rule.

- **Best for:** Privacy-conscious Mac users who want Little Snitch connection alerts without paying $59 upfront for personal machines.
- **Strengths:** Zero-config install, clear allow/block prompt on first outbound socket connection, persistent per-app rule list, and no cloud telemetry (`https://twoplus11.com/blockr/`).
- **Trade-offs:** Closed-source freemium utility (free for personal use, paid commercial license) compared to open-source LuLu.
- **Pricing:** Freemium, free for personal use (`https://twoplus11.com/blockr/`).
- **ToolHunt target:** `mac` / `Utilities` (`Freemium`, alternative to `Little Snitch`, `LuLu`).

---

### 9. HatchZip (`hatchzip`, best for extracting huge archives in place without double disk space)

![HatchZip](./screenshots/hatchzip.png)

**Verdict:** Native Rust archive extractor for macOS, Windows, and Linux (`3.9k` stars, desktop app + CLI) that extracts ZIP, 7z, RAR, tar, and split archives in place so you need free disk space only for the output files.

- **Best for:** Developers unpacking 50 GB+ dataset archives, VM images, or split backups on laptops with tight SSD free space.
- **Strengths:** Streams and truncates archive blocks during extraction to avoid the 2x storage requirement of standard extractors (`https://hatchzip.dev`).
- **Trade-offs:** In-place extraction consumes the source archive unless you choose standard keep-source mode.
- **Pricing:** Free and open source (`MIT`, https://github.com/xevrion/hatchzip).
- **ToolHunt target:** `mac` / `Utilities` (`Free`, alternative to `The Unarchiver`, `Keka`).

---

### 10. CC Switch (`cc-switch`, best for switching providers and MCP servers across coding CLIs)

![CC Switch](./screenshots/cc-switch.png)

**Verdict:** Cross-platform Rust desktop utility (`162.9k` GitHub stars) that manages API keys, model providers, MCP servers, and system prompts across Claude Code, Codex, OpenCode, and Gemini CLI from one GUI.

- **Best for:** Developers who switch between Anthropic, OpenAI, OpenRouter, DeepSeek, and local endpoints across multiple coding CLIs daily.
- **Strengths:** Lightweight Rust/Tauri binary (`https://ccswitch.io`), one-click provider profile switching, unified MCP server registry, and cross-CLI skill syncing.
- **Trade-offs:** Website defaults to Chinese localization (`ccswitch.io`), though the desktop app supports English.
- **Pricing:** Free and open source (`MIT`, https://github.com/farion1231/cc-switch).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to manual JSON/TOML CLI config editing).

---

### 11. Codewhale (`codewhale`, best for an open-source Rust coding agent with OS-level sandboxing)

![Codewhale](./screenshots/codewhale.png)

**Verdict:** Open-source Rust coding agent (`41.3k` stars) for terminal, web, and desktop that pairs multi-agent fleet execution with OS-level filesystem/network sandboxing and verifiable session receipts.

- **Best for:** Security-conscious engineering teams that want a self-owned Rust coding agent capable of running untrusted repo tasks inside OS sandboxes.
- **Strengths:** Native Rust binary (`https://codewhale.net`), supports any LLM provider, includes MCP and plugin hooks, and emits signed session receipts for auditability.
- **Trade-offs:** Smaller third-party skill marketplace than Claude Code.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/codewhale-hq/Codewhale).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to `Claude Code`, `Cursor`).

---

### 12. Context Mode (`context-mode`, best for keeping bulky tool output out of coding-agent context windows)

![Context Mode](./screenshots/context-mode.png)

**Verdict:** Local plugin (`43.5k` stars) that intercepts large CLI and tool outputs, indexes them in a local SQLite FTS5 sandbox, and cuts agent context-window byte consumption by up to 99%.

- **Best for:** Heavy users of Claude Code, Codex, OMP, OpenCode, Pi, and Gemini CLI who burn context tokens on 10,000-line test logs or build dumps.
- **Strengths:** 100% local execution with zero telemetry, FTS5 full-text querying over spilled tool output, and drop-in support for 10 coding agents (`https://contextmode.ai/engine`).
- **Trade-offs:** Adds an extra FTS query step when an agent needs to inspect a specific line range from a huge log.
- **Pricing:** Free and open source (`MIT`, https://github.com/mksglu/context-mode).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to raw tool output in context).

---

### 13. TailRemote (`tailremote`, best for 0.5 MB browser remote desktop over Tailscale and LAN)

![TailRemote](./screenshots/tailremote.png)

**Verdict:** 0.5 MB native C remote-desktop host (`12.7k` stars) for macOS, Windows, and Linux that streams low-latency desktop sessions directly to any browser over Tailscale or LAN.

- **Best for:** Homelabbers and developers who already run Tailscale and want instant browser access to remote Mac/Linux desktops without running central relay servers.
- **Strengths:** Tiny `0.5 MB` native host binary (`https://tailremote.com`), hardware-accelerated frame capture, zero external signaling servers required over Tailscale/LAN.
- **Trade-offs:** Relies on your existing Tailscale tailnet or local network routing rather than providing a public relay for arbitrary NAT traversal.
- **Pricing:** Free and open source (`MIT`, https://github.com/LewisOrton/tailremote).
- **ToolHunt target:** `sh` / `Server Management` (alternative to `Parsec`, `RustDesk`, `VNC`).

---

### 14. Holm (`holm`, best for a family and team startpage with Spotlight deep search across self-hosted apps)

![Holm](./screenshots/holm.png)

**Verdict:** Self-hosted startpage (`890` stars, `126` points on `r/selfhosted`) built for non-admin family and team members, featuring SSO group filtering and a `Ctrl+K` search bar that queries inside Immich, Jellyfin, Plex, and Paperless-ngx.

- **Best for:** Self-hosters who want one dashboard URL for family members where `Ctrl+K` finds photos in Immich, movies in Jellyfin/Plex, and PDFs in Paperless without opening 10 tabs.
- **Strengths:** SSO group permissions (hides admin-only apps automatically), code-based Plex/Jellyfin pairing, and zero-login guest mode (`config.minimal.yml`).
- **Trade-offs:** Deep search integrations are focused on media and document apps rather than Prometheus/Grafana server metrics.
- **Pricing:** Free and open source (`MIT`, https://github.com/man15h/holm).
- **ToolHunt target:** `sh` / `Productivity` (alternative to `Homepage`, `Homarr`).

---

### 15. Vibemon (`vibemon`, best for self-hosting E2B-compatible microVM agent sandboxes on KVM and HVF)

![Vibemon](./screenshots/vibemon.png)

**Verdict:** Stencil Labs' self-hosted microVM sandbox server (`157` stars) that runs unmodified E2B SDK and CLI workloads on Linux KVM and macOS Apple Hypervisor Framework (`HVF`).

- **Best for:** AI engineers running code-execution agents who want E2B's exact Python/JS SDK API on their own Linux servers or Apple Silicon Macs without per-second cloud sandbox bills.
- **Strengths:** Copy-on-write disk snapshots, pause-to-disk and cross-node resume, and 100% wire compatibility with the official E2B SDK and CLI (`https://stencil-hq.github.io/vibemon/`).
- **Trade-offs:** Requires KVM access on Linux or HVF entitlement on macOS hosts.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/stencil-hq/vibemon).
- **ToolHunt target:** `sh` / `AI Infrastructure` (alternative to `E2B Cloud`, `Daytona`).

---

## Which new tools did the afternoon run on 2026-12-21 publish and queue?

The afternoon pass published [Pebrel](https://pebrel.com), [Coucou](https://louis-cfm.github.io/coucou/), and [Zeron](https://zeron.sh) to `mac` / `Development` the same day. It queued five more tools for a later run and discarded five candidates. Screenshots for all eight pictured tools sit in `daily-tools/screenshots/`.

### 1. Pebrel (`pebrel`, best for tracking three agent CLIs in one GPU terminal)

![Pebrel](./screenshots/pebrel.png)

**Verdict:** Rust and GPUI terminal (`4.1k` GitHub stars, `GPL-3.0`) for macOS, Windows, and Linux that renders split panes on the GPU and reads Claude Code, OpenCode, and Codex state from hook events.

- **Best for:** Developers who keep three agent CLIs, two SSH hosts, and a Git diff open in three separate apps.
- **Strengths:** Hook-driven progress and attention signals per pane (`nb`-style state without scraping text), built-in SSH config aliases with jump hosts, SFTP transfers, Git and SVN status, and a completion engine with zero plugins.
- **Trade-offs:** Ad-hoc signed preview builds need **Open Anyway** in macOS System Settings on first launch. The Android companion is a preview build.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/Kuddev/pebrel).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to `iTerm2`, published 2026-12-21).

---

### 2. Coucou (`coucou`, best for approving agent prompts from the macOS notch)

![Coucou](./screenshots/coucou.png)

**Verdict:** Native Swift app for macOS 15+ (`7.7k` GitHub stars, `MIT`) that lives in the notch as a borderless `NSPanel`, shows live Claude Code edits with `+N -M` counts, and takes permission approvals from the notch or the iPhone Lock Screen.

- **Best for:** Claude Code and Codex users who alt-tab all day to answer permission prompts and check which file an agent just edited.
- **Strengths:** `nb-hook` script forwards hook events over a Unix socket and waits for your click. Dictation runs offline with Parakeet. Call recording returns a transcript with no meeting bot in the room.
- **Trade-offs:** Needs macOS 15 or newer. Macs without a notch get a top-of-screen window. Agents without hooks only report status through pollers.
- **Pricing:** Free and open source (`MIT`, https://github.com/Louis-CFM/coucou). Coucou Cloud costs `$9/month` for hosted sync.
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-21).

---

### 3. Zeron (`zeron`, best for one local control plane over every coding agent)

![Zeron](./screenshots/zeron.png)

**Verdict:** Native Rust control plane (`4.0k` GitHub stars, `MIT`) built on zgx with a hot-reloading Luau UI that drives Claude Code, Codex, Cursor, OpenCode, and Devin sessions from one desktop window.

- **Best for:** Developers running agents on a Mac and a Linux box who want both machines under one workspace list.
- **Strengths:** Sessions stay on device with no account required. The Linux headless daemon (`zeron daemon start|stop|status`) survives reboots and keeps agents running after the laptop closes. Workspaces group by project and Git identity.
- **Trade-offs:** The headless daemon is Linux only. Multi-device sync needs `zeron login` and shares workspace files between signed-in devices.
- **Pricing:** Free and open source (`MIT`, https://github.com/zeronsh/zeron).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to `T3 Code`, `Orca`, published 2026-12-21).

---

### 4. Grok Build (`grok-build`, best for SpaceXAI's Rust agent TUI in editors and CI)

![Grok Build](./screenshots/grok-build.png)

**Verdict:** SpaceXAI coding agent harness in Rust (`28.3k` GitHub stars, `Apache-2.0`) that runs as a fullscreen mouse-driven TUI, embeds in editors over the Agent Client Protocol, and runs headless for scripts and CI.

- **Best for:** Grok subscribers who want one `grok` binary for interactive sessions, editor panels, and CI steps.
- **Strengths:** Fullscreen TUI with long-running task support, shell execution, and web search. Install takes one `curl -fsSL https://x.ai/cli/install.sh | bash` on macOS and Linux.
- **Trade-offs:** Runs Grok models on a SpaceXAI subscription. The repo syncs periodically from the SpaceXAI monorepo and last pushed on 2026-09-29.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/xai-org/grok-build). Model access needs a Grok plan.
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-21).

---

### 5. Quiet (`quiet-md`, best for plain-file notes that humans and agents edit together)

![Quiet](./screenshots/quiet-md.png)

**Verdict:** Local notes app in Rust and GPUI (`4.4k` GitHub stars, `MIT`) for macOS, Windows, and Linux that stores every note as a plain file and gives agents the `quiet` command to read and write the same folders.

- **Best for:** Writers and agent users who want markdown files on disk, a `Cmd+/` shortcut map, and version history without a database export step.
- **Strengths:** Snapshots keep 20 versions by default and up to 30. Sync runs free through your own Cloudflare account. The macOS quick note opens on a global shortcut over any app.
- **Trade-offs:** Linux builds are experimental. Sync by account replaced end-to-end encryption in `0.2.14`.
- **Pricing:** Free and open source (`MIT`, https://github.com/s1dashu/quiet-md).
- **ToolHunt target:** `mac` / `Productivity` (queued 2026-12-21).

---

### 6. Athas (`athas`, best for a GPUI editor that runs agents in Docker, SSH, or cloud sandboxes)

![Athas](./screenshots/athas.png)

**Verdict:** Code editor in Rust and GPUI (`3.4k` GitHub stars, `AGPL-3.0`) for macOS, Windows, and Linux that connects Codex and Claude Code, runs commands locally or in Docker and SSH, and reviews agent diffs beside the code.

- **Best for:** Teams who want one editor window for local work, a Docker sandbox, and an E2B or Daytona remote box.
- **Strengths:** Language servers, Vim bindings, and database viewers come built in. Athas Agent takes your own API key or a local model. No Athas account is needed for local work.
- **Trade-offs:** `AGPL-3.0` copyleft limits closed-source embedding. Cloud sandboxes from E2B, Daytona, or Boat bill through those providers.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/athasdev/athas).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-21).

---

### 7. Kiri (`kiri`, best for replacing Docker Desktop with a small Rust container runtime)

![Kiri](./screenshots/kiri.png)

**Verdict:** Container runtime in Rust (`18.6k` GitHub stars, `Apache-2.0`) for macOS, Windows, and Linux that runs your images through the `docker` CLI, Compose, and buildx you already use, without the Docker Desktop idle weight.

- **Best for:** Mac developers whose Docker Desktop eats RAM at idle and who want containers grouped by Compose project with state, ports, and size in one window.
- **Strengths:** The app window shows a Linux VM panel with CPU and memory meters, `.kiri.local` domains per container, and free public links to share a running container.
- **Trade-offs:** Screenshot build `0.1.13-dev.31` marks this as a pre-1.0 runtime. The Kubernetes panel sits off by default.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/libracoder/kiri).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-21).

---

### 8. Terminal Browser (`terminal-browser`, best for a real browser pane beside your coding agent)

![Terminal Browser](./screenshots/terminal-browser.png)

**Verdict:** Browser in Rust (`5.5k` GitHub stars, `MIT`) that renders web pages inside your terminal, opens in a split pane next to Claude Code, and takes commands from an agent-browser compatible CLI.

- **Best for:** Agent workflows where Claude Code builds an HTML plan or checkout page and you want it on screen in the same tab.
- **Strengths:** `terminal-browser open --split right <url>` puts the page beside the agent. `terminal-browser action` gives the agent a CLI to drive the open page. Network requests can run over SSH with `--ssh <user@host>`.
- **Trade-offs:** Full page rendering needs a terminal with kitty graphics support. On Windows it runs inside WSL only.
- **Pricing:** Free and open source (`MIT`, https://github.com/zenbu-labs/terminal-browser).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-21).

---

## Which tools did the 2026-12-22 run publish and queue?

The 2026-12-22 pass published [Sheprd](https://sheprd.org), [Sheet](https://sheet.dipxsy.app), and [Zoes](https://zoes.dev) to ToolHunt the same day. It queued six more tools for a later run and discarded three candidates. Screenshots for all nine pictured tools sit in `daily-tools/screenshots/`.

### 1. Sheprd (`sheprd`, best for a native window over Herdr sessions)

![Sheprd](./screenshots/sheprd.png)

**Verdict:** Native Rust and GPUI client for Herdr (`2.5k` GitHub stars, `Apache-2.0`) on macOS, Windows, and Linux that gives each agent its own Git worktree and a native chat.

- **Best for:** Herdr users who run Claude Code and Codex across local and remote hosts and want worktree summaries, checkpoints, and diff review without terminal panes.
- **Strengths:** Bundles `herdr-core` for local terminals, attaches existing Herdr 1 sessions or a tmux backend, and batches line notes from Review Changes into one agent message (`sheprd open .`, `sheprd --demo --preset warrior`).
- **Trade-offs:** Built around Herdr sessions. Android stays in closed beta, and the project is young at 2.5k stars.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/sheprd-labs/sheprd).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-22).

---

### 2. Sheet (`sheet`, best for agent-editable design files on Rune)

![Sheet](./screenshots/sheet.png)

**Verdict:** Local-first design app in Rust on Rune (`365` stars, `MIT`) for macOS, Windows, and Linux that stores real CSS designs in SQLite and exposes a loopback MCP server for coding agents.

- **Best for:** Interface designers who want Claude Code or Codex editing the same canvas with typed, undoable transactions instead of screenshots and prompts.
- **Strengths:** CSS cascade plus Taffy layout (flexbox, grid, container queries), Figma and HTML import, 6,990 Hugeicons, and Git-backed version history as JSON and images.
- **Trade-offs:** Designs live in SQLite until you export React or HTML. Figma URL imports need a personal access token. The project launched on 2026-12-21.
- **Pricing:** Free and open source (`MIT`, https://github.com/DeepanshuMishraa/sheet).
- **ToolHunt target:** `mac` / `Design` (`Free`, alternative to `Figma`, published 2026-12-22).

---

### 3. Zoes (`zoes`, best for parallel agents with one approval inbox)

![Zoes](./screenshots/zoes.png)

**Verdict:** Open-source Rust ADE (`183` stars, `MIT`) that runs Claude Code, Codex, Cursor CLI, and OpenCode in parallel Git worktrees from one desktop workspace.

- **Best for:** Developers who run two or more agent CLIs on one repo and lose track of approvals, worktrees, and diffs across separate terminal windows.
- **Strengths:** Board queue with a concurrency cap, delegation from one chat (Claude Code hands tests to Codex), per-turn rewind with files, and SSH hosts for Mac, Linux, and Windows boxes.
- **Trade-offs:** Linux and Windows builds are unsigned. The iPhone companion is a TestFlight beta over Tailscale. You install and sign in to each agent CLI yourself.
- **Pricing:** Free and open source (`MIT`, https://github.com/usezoes/zoes).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-22).

---

### 4. DeskDive (`deskdive`, best for local computer-use agents under 6ms capture)

![DeskDive](./screenshots/deskdive.png)

**Verdict:** Open-source Rust desktop agent (`5.1k` stars, `Apache-2.0`, created 2026-12-15) that captures the screen in under `6 ms`, loops at `20 actions/s`, and drives Linux, Windows, and macOS from any model.

- **Best for:** Teams who want an OpenAI Skydive alternative on their own machines with DeepSeek, Gemini Live, Ollama, or a local model plus a stdio MCP server.
- **Strengths:** One `10` to `14 MB` binary, instant physical takeover, and a local confirmation step before the agent acts.
- **Trade-offs:** The repo is one week old at `v0.4`. Benchmark numbers come from the project page.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/lymvista/DeskDive).
- **ToolHunt target:** `mac` / `AI` (queued 2026-12-22).

---

### 5. Terminal Mac (`terminal-mac`, best for giving an agent its own macOS desktop)

![Terminal Mac](./screenshots/terminal-mac.png)

**Verdict:** Swift app (`3.2k` stars, `MIT`) that boots a real macOS guest through Apple Virtualization and streams it into your terminal for computer-use agents.

- **Best for:** Agent workflows where Claude Code or Codex needs a disposable Mac to click through, install profiles on, and screenshot without touching your loaded desktop.
- **Strengths:** A bundled helper inside the guest captures and drives the desktop. MCP, CLI, and skill surfaces come built in.
- **Trade-offs:** Early release candidate for Apple silicon. The last push landed on 2026-12-05.
- **Pricing:** Free and open source (`MIT`, https://github.com/govijr/terminal-mac).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-22).

---

### 6. RSCode (`rscode`, best for keeping VS Code habits on a native Rust editor)

![RSCode](./screenshots/rscode.png)

**Verdict:** VS Code rebuilt in Rust and GPUI (`14.6k` stars, `Apache-2.0`) for macOS, Linux, and Windows that keeps your VS Code settings, keyboard shortcuts, and extensions.

- **Best for:** VS Code users who want native startup speed and GPU rendering without giving up their keybindings, settings files, or extension set.
- **Strengths:** The port covers `659` of `683` items from VS Code `1.151.0` by the project count, with a Dark Modern theme and self-hosted editing in the hero shot.
- **Trade-offs:** Port coverage is incomplete. A 1.35 GB repository makes source audits slow.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/rokartur/rscode).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-22).

---

### 7. Skyfall (`skyfall`, best for a local Mac computer-use agent with no cloud loop)

![Skyfall](./screenshots/skyfall.png)

**Verdict:** Local-first macOS computer-use agent (`120` stars, `MIT`) powered by Gemma and Apple Core AI that reads the screen, plans on device, and asks before it acts.

- **Best for:** Mac users who want a Skydive-style agent that runs on Apple silicon with nothing leaving the machine.
- **Strengths:** The X launch post claims an `82 ms` control loop on the Neural Engine. The panel shows plan steps, an undo action, and a stop button before anything executes.
- **Trade-offs:** Alpha build for Apple silicon and macOS 27 or newer. Setup downloads a `3.2 GB` model.
- **Pricing:** Free and open source (`MIT`, https://github.com/PycKamil/skyfall).
- **ToolHunt target:** `mac` / `AI` (queued 2026-12-22).

---

### 8. jdix (`jdix`, best for running Nix flakes with no Nix install)

![jdix](./screenshots/jdix.png)

**Verdict:** Clean-room reimplementation of Nix in Rust (`148` stars, `MIT`) with its own evaluator, store, relocator, and sandboxed builder. No daemon, no root, and no `/nix` directory.

- **Best for:** Developers who want `mise x --flake` (mise `2026.12.15` or newer) to run Nix flakes on a Mac or Linux box with no Nix installed.
- **Strengths:** Standalone CLI plus `jdix-*` Rust crates that also power the mise package engine. Prebuilt binaries cover Linux x86_64 and aarch64 and Apple Silicon macOS.
- **Trade-offs:** The repo is six days old at `148` stars. It is a CLI engine, so the screenshot is the GitHub OpenGraph card.
- **Pricing:** Free and open source (`MIT`, https://github.com/jdx/jdix).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-22).

---

### 9. bb (`bb`, best for an IDE that rewrites itself mid-session)

![bb](./screenshots/bb.png)

**Verdict:** Agentic IDE that builds itself (`7.0k` stars, `MIT`) with desktop app, web app, CLI, and HTTP API surfaces over the same live threads.

- **Best for:** Builders who want one workspace where agents customize the IDE itself, fork work from any message, and hand threads between models.
- **Strengths:** The desktop app covers macOS on Apple silicon. `npx bb-app@latest` runs the web app on `localhost:38886` anywhere. Work runs in threads you can steer or hand off.
- **Trade-offs:** Linux AppImage and Windows installer builds are alpha. Intel Macs run bb through `npx` instead of the desktop app.
- **Pricing:** Free and open source (`MIT`, https://github.com/get-bb/bb).
- **ToolHunt target:** `mac` / `Development` (queued 2026-12-22).

---

## Which tools did the 2026-12-23 run publish?

The 2026-12-23 run published three tools checked against `daily-tools/tracker.json`: a Rust headless browser from Dragos bookmarks, a Tern sidebar plugin from the same bookmarks page, and a self-hosted IP address manager from the r/selfhosted weekly top list.

### 1. Obscura (`obscura`, best for agent browsing with no Chromium process)

![Obscura](./screenshots/obscura.png)

**Verdict:** Headless browser engine in Rust on V8 (`42.7k` GitHub stars, `Apache-2.0`) with no Chromium process, CDP on port `9222` for Puppeteer and Playwright, and a Docker image at about `57 MB` compressed.

- **Best for:** Agent and scraping work that pays for a full Chrome process per page and wants one small container with a CDP endpoint.
- **Strengths:** `obscura fetch` dumps HTML, links, assets as NDJSON, or raw bytes, plus `--eval` inside the page. Release archives bundle `obscura-worker` for parallel scrape runs across Linux, macOS, Windows, and Nix.
- **Trade-offs:** Standard archives carry no WebGL. Stealth source builds need CMake, Clang, and libclang. Obscura Cloud stays on a waitlist.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/h4ckf0r0day/obscura).
- **ToolHunt target:** `sh` / `AI Infrastructure` (alternative to `Headless Chrome`, published 2026-12-23).

---

### 2. IPMaze (`ipmaze`, best for homelab IP records with drawn switch panels)

![IPMaze](./screenshots/ipmaze.png)

**Verdict:** Self-hosted IP address manager (`127` GitHub stars, `AGPL-3.0`) in one Docker container on SQLite by default, with a web UI, a REST API, and network drawings for sites, hosts, switches, WiFi, VIPs, clusters, and VPNs.

- **Best for:** Homelabbers who track subnet allocations in a spreadsheet and want switch ports, hosts, and site VPNs recorded in one workspace.
- **Strengths:** Address maps show usage, DHCP pools, and reservations with the next free address one click away. The REST API ships OpenAPI docs, static tokens, an Ansible inventory export, and an `ssh_config` generated from a label.
- **Trade-offs:** Registration stays open by default until an operator closes it after the first account. At 127 stars the project stays young next to NetBox.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/amaze-labs/IPMaze).
- **ToolHunt target:** `sh` / `Server Management` (alternative to `NetBox`, published 2026-12-23).

---

### 3. Tern Projects (`tern-projects`, best for one sidebar across six agent harnesses in Tern)

![Tern Projects](./screenshots/tern-projects.png)

**Verdict:** Rust sidebar plugin for Tern (`57` GitHub stars, `MIT`, v0.2.25) that indexes OMP, Claude Code, Codex, Pi, OpenCode, and Cursor chats and searches all six histories through SQLite FTS5.

- **Best for:** Tern users who run several agent CLIs across local folders and remote machines and lose track of chats between tabs.
- **Strengths:** Open chats show Working, Needs you, Done, or Failed with one-click focus. Hybrid projects mix local folders with SSH and Tailscale hosts. PR chips from `gh` ride along on chats and projects.
- **Trade-offs:** The plugin needs Tern itself. At v0.2.25 the project stays young, and the in-app installer pauses while permanent chat deletion stays active.
- **Pricing:** Free and open source (`MIT`, https://github.com/thegeneralist01/tern-projects).
- **ToolHunt target:** `mac` / `Development` (published 2026-12-23).

---

## Which tools did the 2026-12-24 run publish?

The 2026-12-24 run published three tools checked against `daily-tools/tracker.json`: a Rust editor from the GitHub GPUI and Rust queries, a Swift usage notch from the GitHub Swift query, and the local mode of Firecrawl from X Search.

### 1. Winc (`winc`, best for large files in a native Rust editor)

![Winc](./screenshots/winc.png)

**Verdict:** Desktop editor in Rust on CPUI, the DEEIX UI toolkit (`6.2k` GitHub stars, `GPL-3.0-or-later`). Cold start to first frame takes `95 ms` on macOS, a `100 MB` file stays in `35 MB` of memory, and a `3.9 GB` file with `41 million` lines opens in `154 ms`.

- **Best for:** Developers who open huge logs, generated files, and monorepo folders and wait on Electron editors to scroll.
- **Strengths:** LSP completions, hover, diagnostics, inlay hints, and code actions from built-in or project-selected servers. Multi-repository Git covers worktrees, word-level diffs, hunk staging, and blame. Live-editable Markdown and Mermaid previews sit beside the source.
- **Trade-offs:** GPL-3.0-or-later terms apply to forks. DEEIX develops mainly on macOS. CPUI and the editor both stay young at the 0.3.x line.
- **Pricing:** Free and open source (`GPL-3.0-or-later`, https://github.com/DEEIX-AI/Winc).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-24).

---

### 2. CodeNotch (`codenotch`, best for coding assistant limits at the screen edge)

![CodeNotch](./screenshots/codenotch.png)

**Verdict:** Swift macOS app (`3.2k` GitHub stars, `MIT`) that pins each coding assistant's usage to a black notch on the screen edge. Rings cover Claude Code, Codex, Cursor, Copilot, and more than `20` providers. Hover shows reset times, and a pulsing amber ring flags a session that waits on you.

- **Best for:** Developers who run Claude Code, Codex, and Cursor side by side and check `/usage` in each CLI before a long task.
- **Strengths:** Claude reads borrow Claude Desktop's cached response, the installed `claude` command's `/usage`, or the login keychain OAuth token. Codex shows 5-hour and weekly windows from the local sign-in. The phone app mirrors the same data over local Wi-Fi only after a single-use QR code that expires in `5 minutes`.
- **Trade-offs:** The Mac app needs macOS `15` or later. DeepSeek, MiniMax, and QianwenAI need an explicit sign-in inside Codenotch's own WKWebView.
- **Pricing:** Free and open source (`MIT`, https://github.com/vinzdg/codenotch).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-24).

---

### 3. Firecrawl Local (`firecrawl-local`, best for agent web access with no server stack)

![Firecrawl Local](./screenshots/firecrawl-local.png)

**Verdict:** One-binary Rust mode of Firecrawl (`223k` repo stars, `AGPL-3.0`) that scrapes, crawls, and maps sites from your own machine with no database, queue, or container. `firecrawl-local init` registers an MCP server with six agent tools, and `serve` answers the Firecrawl v2 API on localhost port `3002`.

- **Best for:** Agent pipelines that need Markdown from many pages and still run the full self-hosted Firecrawl server stack or pay per crawl in the cloud.
- **Strengths:** JavaScript pages render in the Chrome already installed on the machine. PDF and Office documents parse locally. Firecrawl measured a `100`-page crawl in `550 ms` at `9x` lower peak memory than its self-hosted server. `FIRECRAWL_CLOUD=off` keeps every call on the machine.
- **Trade-offs:** Structured JSON, screenshots, browser actions, Agent, and Alexandria stay in Firecrawl Cloud. Install compiles Rust from crates.io and needs a C compiler. A failed local scrape falls back to Cloud by default.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/firecrawl/firecrawl).
- **ToolHunt target:** `sh` / `AI Infrastructure` (alternative to `Firecrawl Cloud`, published 2026-12-24).

---

## Which tools did the second 2026-12-24 run publish?

The second 2026-12-24 run published three tools checked against `daily-tools/tracker.json`: a Rust terminal network monitor from r/selfhosted, a GPUIX Git client from X Search, and a SwiftUI API client from r/macapps.

### 1. RustNet (`rustnet`, best for tying live connections to processes in the terminal)

![RustNet](./screenshots/rustnet.png)

**Verdict:** Terminal network monitor in Rust on Ratatui (`5,926` GitHub stars, `Apache-2.0`) that matches live TCP, UDP, and QUIC connections to processes and containers, then inspects TLS, DNS, SSH, HTTP, and QUIC traffic passively.

- **Best for:** Developers and homelab operators who debug stuck connections and want the process name beside the remote address without a packet capture file.
- **Strengths:** Attribution runs on eBPF under Linux, PKTAP under macOS, and ETW under Windows. Docker, Podman, LXC, and Kubernetes flows carry container labels. Headless mode streams versioned JSON and JSONL deltas for scripts.
- **Trade-offs:** Startup needs capture privileges, then drops them with Landlock or Seatbelt sandboxing. The screenshot uses demo traffic at mirror.demo.test.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/domcyrus/rustnet).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-24).

---

### 2. 1git (`1git`, best for worktrees across local folders and SSH hosts)

![1git](./screenshots/1git.png)

**Verdict:** Native Git client for macOS 13 and Apple Silicon (`138` GitHub stars, `MIT`) with a GPU-rendered interface, repository tabs, Spaces, and worktrees across local and SSH repositories.

- **Best for:** Developers who keep parallel worktrees on a laptop and remote hosts and commit with file-level and line-level diff selection.
- **Strengths:** Commit graph spans branches, tags, and multiple stashes. GitHub and GitLab accounts ride along with pull and merge requests. AI commit drafts route through OpenCode, Claude Code, Codex, ChatGPT, or any API, sending only selected changes.
- **Trade-offs:** Beta builds stay unsigned, so Gatekeeper needs an Open Anyway click on first launch. Intel Macs cannot run it.
- **Pricing:** Free and open source (`MIT`, https://github.com/1bye/1git).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-24).

---

### 3. Relay (`relay`, best for API work in git-synced flat files)

![Relay](./screenshots/relay.png)

**Verdict:** Native SwiftUI API client for macOS (`49` GitHub stars, `MIT`) that sends REST, GraphQL, SSE, and WebSocket requests from flat-file workspaces with Keychain-backed secrets and a local MCP server.

- **Best for:** API developers on macOS 26 who want Postman-grade requests without an account, plus an agent sidebar pointed at their own provider and key.
- **Strengths:** Workspaces save as flat files for git sync. Secret variables stay encrypted locally with keys in the Keychain. OpenAPI 3 import joins Postman and Bruno OpenCollection exchange in both directions.
- **Trade-offs:** macOS 26 or later cuts older machines out. The repo opened in December 2026, so rough edges remain.
- **Pricing:** Free and open source (`MIT`, https://github.com/Triplane/Relay).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-24).

---

## Which tools did the 2026-12-25 run publish?

The 2026-12-25 run published three tools checked against `daily-tools/tracker.json`: a Zig coding agent and a Zig headless browser from the GitHub Zig query, plus a Blood database GUI from X Search Live.

### 1. fx (`fx`, best for scrollback agent runs from tmux and CI)

![fx](./screenshots/fx.png)

**Verdict:** Coding agent CLI from Vercel Labs in one Zig binary (`4,416` GitHub stars, `Apache-2.0`, `7.54 MiB`) that prints into terminal scrollback, runs commands in your login shell, and checks risky actions in auto permission mode.

- **Best for:** Developers who live in tmux, script agent runs from CI, and want transcript lines they can search and copy after the run.
- **Strengths:** `fx ask --json` returns `final_output` for scripts with a nonzero exit on failure. `fx acp` serves editors over stdio, and libfx embeds the core in JavaScript apps. Sessions under `~/.fx/sessions` resume with `fx -c` after compaction.
- **Trade-offs:** The site labels v0.0.21 experimental. Background update checks run by default, so locked down machines should switch them off first.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/vercel-labs/fx).
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-25).

---

### 2. Lightpanda (`lightpanda`, best for agent page loads without a Chromium fleet)

![Lightpanda](./screenshots/lightpanda.png)

**Verdict:** Headless browser written from scratch in Zig (`43,840` GitHub stars, `AGPL-3.0`) for AI agents and automation, with peak memory at `123 MB` over `100` pages against `2 GB` for headless Chrome in the project benchmark.

- **Best for:** Agent fleets and scrapers that open thousands of pages and pay for a full Chromium process on every load.
- **Strengths:** `lightpanda fetch` dumps HTML, Markdown, PNG, PDF, or structured_data in one command. `serve` answers CDP on `127.0.0.1` port `9222` for Puppeteer. `lightpanda mcp` exposes tools over stdio or HTTP port `9223` with a separate session per connection. `lightpanda agent` saves PandaScript replays that rerun at zero model cost.
- **Trade-offs:** A from scratch engine carries compatibility gaps against years of Chrome behavior. Windows runs through WSL2 only. Benchmark numbers come from the project over `933` real pages.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/lightpanda-io/browser).
- **ToolHunt target:** `sh` / `AI Infrastructure` (alternative to `Headless Chrome`, published 2026-12-25).

---

### 3. BloodQL (`bloodql`, best for big Postgres tables with an agent on tap)

![BloodQL](./screenshots/bloodql.png)

**Verdict:** Database GUI written in Blood (`29` GitHub stars, `MIT`) for PostgreSQL, MySQL, SQLite, and ClickHouse, with its slowest open measured at `73 ms`, memory at `104 MB`, and an MCP server that asks before an agent changes a row.

- **Best for:** Developers on Apple Silicon Macs who scroll large tables daily and want agent drafted SQL with a Deny button in the app.
- **Strengths:** A million row scroll and a `640` table diagram at `62 ms` in project recordings. The MCP server ships `49` tools and shows SQL plus row counts before edits land. Paranoid mode masks emails and phones, locks after `5` minutes idle, and the slow query panel tries a missing index before undoing it.
- **Trade-offs:** The repo opened on December 23, 2026, and the Blood language underneath it stays young. Manual macOS downloads stay unsigned and need one Open Anyway click. Speed figures come from the project race in `docs/SPEED.md`.
- **Pricing:** Free and open source (`MIT`, https://github.com/UrosNikolic/bloodql).
- **ToolHunt target:** `mac` / `Development` (alternative to `Beekeeper Studio`, `Free`, published 2026-12-25).

---

## Which user-added tools did the 2026-12-25 addendum publish?

Dragos flagged SubQ Savant from a browser tab and supplied `https://trychop.dev/` during the 2026-12-25 run. The tracker check returned NEW for Savant and KNOWN (discarded) for `trychop`, whose earlier discard had checked the parked `trychop.com` domain. The addendum published both tools and ran the `unslop-seo` pass over the nine entries from the 2026-12-24 and 2026-12-25 runs (0 hits, no edits needed there).

### 1. SubQ Savant (`savant`, best for whole-repo reasoning in one request)

![SubQ Savant](./screenshots/savant.png)

**Verdict:** Hosted reasoning model from Subquadratic (launched December 2, 2026; the homepage now leads with Savant 1.5) with a 4 million-token context window, SSA sparse attention, and an OpenAI-compatible API.

- **Best for:** Agentic coding and document teams who feed whole repositories, full agent histories, or hundreds of documents per request and want to drop retrieval plus summarization pipelines.
- **Strengths:** `92.6%` RULER retrieval at 4M tokens, `84.5` on AA-LCR, `66.4` on DeepSWE, and `386` output tokens per second in launch measurements. SSA scales linearly, at `575` times fewer FLOPs per attention layer than dense at 4M tokens.
- **Trade-offs:** Hosted API only, with no weights or self-host path in the launch post. First token takes `45.00` seconds at 4M tokens. Fin-RATE scores `52.2` against Sonnet 5.5 at `64.8`.
- **Pricing:** Pay-as-you-go, `$0.10` input and `$0.50` output per million tokens, cached input `$0.01` (https://subq.ai/pricing).
- **ToolHunt target:** `tools` / `Utilities` (published 2026-12-25, user-added).

---

### 2. Chop (`trychop`, best for editing videos through a Claude Code or Codex subscription)

![Chop](./screenshots/trychop.png)

**Verdict:** Free video editor for Mac that runs edits through Claude Code or Codex. Describe a cut in words or leave frame-accurate comments, and Chop cuts the timeline and exports MP4.

- **Best for:** Creators who already pay for Claude Code or Codex and want launch videos, captions, or motion graphics without cutting a timeline by hand.
- **Strengths:** Reusable styles bundle titles, captions, pacing, and name tags recalled with `#`. Chop builds motion graphics from a description with no footage, keeps imported media in a local library on the Mac, and exports MP4.
- **Trade-offs:** Needs a Claude Code or Codex plan, with no local-model path listed. Release v0.1.1 ships arm64 builds only, from a releases-only repo with no source code. Accounts and public styles sync through Convex.
- **Pricing:** Free download (https://trychop.dev); provider subscription covers agent usage (https://github.com/ReedG20/chop-releases).
- **ToolHunt target:** `mac` / `Design` (`Free`, alternative to `CapCut`, published 2026-12-25, user-added).

---

## Which tool did a user request add on 2026-12-25?

Dragos supplied `https://github.com/Fluxdeskk/FluxDesk` after the regular 2026-12-25 run. The tracker check returned NEW, so the run published it the same day with a UI frame from the repo demo GIF.

### 1. FluxDesk (`fluxdesk`, best for code-paired remote access with a relay you host)

![FluxDesk](./screenshots/fluxdesk.png)

**Verdict:** Free remote desktop app in C++ (`75` GitHub stars, `AGPL-3.0`) for Windows, macOS, and Linux that pairs two computers with a 12-digit code and no account over TLS 1.3 end-to-end encryption.

- **Best for:** Remote support and homelab access where the host approves each new device and a blind relay you run yourself covers networks with no direct path.
- **Strengths:** Direct connections first, relay second. One session carries screen control across several monitors, virtual screens, drag-and-drop files, clipboard, sound, SSH terminals and tunnels, and unattended access. MCP control for Claude Code, Codex, and Cursor ships off until you enable it.
- **Trade-offs:** v1.0.1 tests Windows hosts the most. macOS and Linux screen sharing plus the Android viewer sit in preview. The repo opened on 2026-12-23.
- **Pricing:** Free under AGPL-3.0 with additional terms (https://github.com/Fluxdeskk/FluxDesk). The name and logo stay reserved trademarks.
- **ToolHunt target:** `sh` / `Server Management` (alternative to `AnyDesk`, published 2026-12-25, user-added).

---

## Which tools did the 2026-12-26 run publish?

The 2026-12-26 run checked 45 candidate slugs and repo URLs against `daily-tools/tracker.json`, then published three tools. HarnessRouter and open-compute came from the GitHub self-hosted query. Cra came from the Swift macOS query. Bookmarks carried no new pick today.

### 1. HarnessRouter (`harnessrouter`, best for products that swap agent harnesses per task)

![HarnessRouter](./screenshots/harnessrouter.png)

**Verdict:** Self-hosted Apache-2.0 gateway (`4,827` GitHub stars) that runs Codex, Claude Code, OpenCode, Hermes, and Pi behind one OpenAI Responses compatible API with persistent sessions and streaming progress.

- **Best for:** Agent products that keep rewriting harness integrations and want one API that survives a backend swap.
- **Strengths:** Full Unified Harness Protocol conformance. Docker runs on loopback port `3000` with a named volume for the database, files, installed harness CLIs, and workspaces. `HR_BACKENDS` installs only the harnesses you use.
- **Trade-offs:** First launch installs enabled harness CLIs, near `12` minutes on a `4` vCPU VM in the docs. You still fund each provider subscription or key behind the harness.
- **Pricing:** Free Community Edition under Apache-2.0 (https://github.com/HarnessRouter/harnessrouter). A managed Cloud tier sits at harnessrouter.ai.
- **ToolHunt target:** `sh` / `AI Infrastructure` (alternative to `LiteLLM`, published 2026-12-26).

---

### 2. open-compute (`open-compute`, best for Workers code on one machine you own)

![open-compute](./screenshots/open-compute.png)

**Verdict:** Self-hosted Cloudflare Workers platform in one Rust binary (`4,579` stars, `Apache-2.0`) with a pinned, checksum verified workerd fork, SQLite metadata, and local or S3 object storage.

- **Best for:** Developers who already write module workers and want the same binding names on a lab box or one VPS.
- **Strengths:** `2,256` stable API members in the compatibility inventory. KV, D1, R2, Durable Objects, Queues, Workflows, Cron, and Static Assets ship inside `ocd`. `ocd capabilities --json` reports the live surface.
- **Trade-offs:** Single machine scope with one object authority per instance. General Workers AI inference sits on the not yet list. The compatibility guide lists single-node differences from Cloudflare.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/elliothux/open-compute).
- **ToolHunt target:** `sh` / `Platform as a Service` (alternative to `Cloudflare Workers`, published 2026-12-26).

---

### 3. Cra (`cra`, best for Arc users before the December 2026 shutdown)

![Cra](./screenshots/cra.png)

**Verdict:** Free native macOS browser (`1,874` GitHub stars, `MIT`) in Swift AppKit and SwiftUI on Chrome's framework, with spaces, pinned tabs, split view, Little Windows, and one go Arc sidebar import.

- **Best for:** Arc users whose pinned tabs and spaces hold daily work and who need a signed native replacement before Arc ends on 22 December 2026.
- **Strengths:** macOS `14` and later on Apple silicon and Intel, with signed and notarized DMGs plus `brew install --cask cra`. Today tabs auto-archive and the command bar searches everything.
- **Trade-offs:** The Chromium engine carries full browser weight under the Swift shell. The repo opened in October 2026, so daily use will still surface rough edges.
- **Pricing:** Free and open source (`MIT`, https://github.com/crabrowser/cra).
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Arc`, `Free`, published 2026-12-26).

---

## Which tools did the 2026-12-27 run publish?

The 2026-12-27 run checked 43 candidate slugs and repo URLs against `daily-tools/tracker.json`, then published three tools. MangoDisk came from the GitHub Rust query. Nod and Agent Autoloop came from the GitHub self-hosted query. Bookmarks carried AI video clips only today.

### 1. MangoDisk (`mango-disk`, best for caches and build leftovers across three desktop systems)

![MangoDisk](./screenshots/mango-disk.png)

**Verdict:** Free disk cleaner and space analyzer (`7,684` GitHub stars, `GPL-3.0`) with a Rust core in Tauri 2 for macOS, Windows, and Linux. Deep cleanup names caches, Xcode data, Docker build caches, project artifacts, and local AI model files before you delete.

- **Best for:** Developers whose drives fill with Xcode builds, Docker layers, package caches, and downloaded models.
- **Strengths:** Cleanup lists show freed space up front. Duplicate cleanup compares contents and keeps one copy per group. Treemap and sunburst views plus a two-scan compare view account for growth. Operation history records each cleanup.
- **Trade-offs:** GPL-3.0 terms bind forks. Local model deletion has no undo in the app. Windows gets extra context menu tooling that macOS lacks.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/harry0703/MangoDisk).
- **ToolHunt target:** `mac` / `Utilities` (alternative to `DaisyDisk`, `Free`, published 2026-12-27).

---

### 2. Nod (`nod`, best for errands that need a browser of their own)

![Nod](./screenshots/nod.png)

**Verdict:** Open-source personal agent from n8n (`8,080` GitHub stars, `Apache-2.0`, research preview) that works inside its own computer and browser sandbox on macOS 14 and later. It drafts replies and briefs, then waits for your approval before it sends.

- **Best for:** Operators who chase invoices, prep calls, and cancel trials across Gmail, Calendar, Slack, Notion, and the web.
- **Strengths:** Policy lives in the server with a Vault and spending limits. Keys stay out of the sandbox. Memory notes stay visible and editable with their source message. Project evals report 98% tasks finished over 226 errands and 0 unsafe actions in 678 runs.
- **Trade-offs:** Research preview status. You fund the model provider per run, or sign in with ChatGPT Plus or Pro. Usage data sharing stays on by default until you switch it off in Settings.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/n8n-io/nod) plus your model provider bill.
- **ToolHunt target:** `mac` / `AI` (alternative to `OpenClaw`, `Free`, published 2026-12-27).

---

### 3. Agent Autoloop (`agent-autoloop`, best for agents that keep working after you close the lid)

![Agent Autoloop](./screenshots/agent-autoloop.png)

**Verdict:** MIT background kernel (`7,649` GitHub stars) for Claude Code, Codex, and other CLI agents on macOS, Windows, and Linux. Rules in `rules.json` dispatch cron and GitHub events to an agent and a folder, the agent exits at 0 tokens while it waits for your card answer, then resumes the same chat.

- **Best for:** Developers who babysit CLI agents in terminal windows and lose runs when they walk away.
- **Strengths:** Zero runtime dependencies in the kernel. Event sourcing rebuilds state from a log. Code and data split keeps issue text out of prompts and folders. A hop breaker stops chains past 8 hops. Cards reach Feishu, DingTalk, WeCom, Slack, Discord, or desktop notifications.
- **Trade-offs:** CLI output and default notification strings still ship in Chinese. No web dashboard ships in the box. You still fund each agent subscription behind it.
- **Pricing:** Free and open source (`MIT`, https://github.com/KKKKhazix/agent-autoloop).
- **ToolHunt target:** `sh` / `AI Infrastructure` (alternative to `n8n`, published 2026-12-27).

---

## Which tool did a user request add on 2026-12-27?

Dragos supplied `https://detourssh.com/` after the regular 2026-12-27 run. The tracker check returned NEW for both the slug and the URL, so the run published it the same day with a UI frame from the repo demo GIF.

### 1. Detour (`detour`, best for an SSH vault that syncs through your own Git repo)

![Detour](./screenshots/detour.png)

**Verdict:** Open-source SSH client (`68` GitHub stars, `AGPL-3.0`) for macOS, Windows, Linux, iOS, and Android that syncs hosts and credentials through Git or shared folders, encrypted end to end with no Detour account.

- **Best for:** Termius users who refuse a vendor cloud vault and want Git history as the audit trail for hosts, keys, snippets, and tunnels.
- **Strengths:** Terminal tabs and splits with an SFTP panel below, `-L`/`-R`/`-D` tunnels, jump chains, and saved SOCKS5/HTTP/WireGuard/VLESS proxies. `age` encryption with Ed25519-signed changes and per-device hash chains detects tampering and rollback. The `detour` CLI covers headless servers, and the desktop MCP server scopes Claude Code, Codex, and Cursor to allowed hosts and time windows without exposing passwords or keys.
- **Trade-offs:** Android sits in closed beta while the project gathers 12 testers over 14 days. The Linux Flatpak does not update itself. At 68 stars the project stays young.
- **Pricing:** Free under AGPL-3.0 with additional terms (https://github.com/INotSleep/Detour).
- **ToolHunt target:** `mac` / `Development` (`Free`, alternative to `Termius`, published 2026-12-27, user-added).

---

## Which tools did the 2026-12-28 run publish?

The 2026-12-28 run checked 40 candidate slugs and repo URLs against `daily-tools/tracker.json`, then published three tools. Octron came from Dragos's X bookmarks. Hex came from the GitHub Rust macOS query. Vorssaint came from the GitHub Swift macOS query.

### 1. Octron (`octron`, best for several agents on one task in one workspace)

![Octron](./screenshots/octron.png)

**Verdict:** Free desktop harness from Quattrobit that puts Maya 1.0, Claude Code, Codex, Antigravity, and Grok on one task. The crew panel switches Solo, Hybrid, and Team modes while the chat shows every file read and command run.

- **Best for:** Developers paying for two or three agent subscriptions who keep copying context between separate agent windows.
- **Strengths:** Shared project context in per-project folders. A built-in browser keeps sign-ins between launches. Voice input sits next to the keyboard in the message box. The desktop stays free forever with no subscription required.
- **Trade-offs:** The source code is not public. The public repo holds issues and release notes only. Mobile apps are coming soon, not shipped. Windows and Linux builds carry a beta label.
- **Pricing:** Freemium. Desktop free forever on Apple silicon and macOS 15 or later. Maya 1.0 credits start at $20 per month for 2,000 credits (https://www.octron.ai/pricing).
- **ToolHunt target:** `mac` / `Development` (alternative to `Orca`, `Freemium`, published 2026-12-28).

---

### 2. Hex (`hex`, best for dictation that never leaves the machine)

![Hex](./screenshots/hex.png)

**Verdict:** MIT dictation app from Anomaly (12,194 GitHub stars) for Mac, Windows, and Linux. Hold a key, speak, and Hex pastes text at the cursor with a model that runs on your device.

- **Best for:** People who dictate all day and want offline transcription with a model per language instead of a cloud subscription.
- **Strengths:** Parakeet Unified English streams text while you talk. Whisper, Qwen3-ASR, and Cohere Transcribe 2 cover other languages. Output steps clean text per app. Meetings record locally with no bot in the call. `hex transcribe` and a read-only MCP server expose the same engine to scripts and coding agents.
- **Trade-offs:** The Mac build needs Apple silicon and macOS 15 or later. The first run downloads a speech model before offline dictation starts. Screenshot capture and Annotate sit in Labs as experimental settings.
- **Pricing:** Free and open source (`MIT`, https://github.com/anomalyco/hex). Install with `brew install --cask anomalyco/tap/hex`.
- **ToolHunt target:** `mac` / `AI` (alternative to `Wispr Flow`, `Free`, published 2026-12-28).

---

### 3. Vorssaint (`vorssaint`, best for 37 menu bar utilities behind one icon)

![Vorssaint](./screenshots/vorssaint.png)

**Verdict:** GPL-3.0 Swift menu bar toolkit (40,313 GitHub stars) for macOS 14 on Apple silicon. One icon holds 37 modules you install one at a time, from a per-app volume mixer to agent limit tracking in the Dynamic Island.

- **Best for:** Mac users paying for separate volume, clipboard, window, and monitor micro apps who want one signed app with switches per module.
- **Strengths:** Uninstalled modules stop loading. Permissions attach to features, with warnings for granted permissions no active feature uses. The mixer boosts quiet audio past 100 percent with no audio driver. Claude, Codex, OpenCode, Copilot, and Cursor limits show in the Dynamic Island.
- **Trade-offs:** Apple silicon only, with no Intel build. Fan Control stays in beta. Several modules ask for Accessibility or Screen Recording permission before they work.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/vorssaint/vorssaint-utils). Install with `brew install --cask vorssaint`.
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Bartender`, `Free`, published 2026-12-28).

---

## Which tools did the 2026-12-29 run publish?

The 2026-12-29 run checked 51 candidate slugs against `daily-tools/tracker.json`, then published three tools. Obelisk and Blood Browser came from X Search Live. DBDelve came from the GitHub GPUI query. X Bookmarks held the published Octron post and AI video clips only.

### 1. Obelisk (`obelisk`, best for agents that read every other agent's history)

![Obelisk](./screenshots/obelisk.png)

**Verdict:** AGPL-3.0 memory layer (1,055 GitHub stars) that indexes transcripts from 17 coding agents into one local SQLite and FTS5 store at `~/.obelisk/obelisk.sqlite`. The `/obelisk <question>` skill runs millisecond JS and SQL queries over past sessions from any agent.

- **Best for:** Developers who run Claude Code, Codex, OMP, or OpenCode and keep re-explaining decisions an earlier agent already made.
- **Strengths:** One archive covers Antigravity, Claude Code, Codex, Copilot, DeepSeek Harness, Devin, Hermes Agent, Kiro, Kimi Code, OMP, OpenCode, Pi, and ZCode. The first index build takes about 5 seconds for 100 sessions. Humans approve durable memories before agents store them. `obelisk serve` syncs machines over Tailscale or LAN. `obelisk trace` exports USF v1, Harbor ATIF 1.8, and Hugging Face STS traces.
- **Trade-offs:** The desktop app is Electron, so the CLI stays the daily driver. The sync token grants query access to the hub machine. Index quality depends on each harness transcript format.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/tommy0103/obelisk). Install with `npm install --global @obelisk-apps/cli` on Node 22.13 or later.
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-29).

---

### 2. Blood Browser (`blood-browser`, best for crawls and agent browsing at 29 MB of RAM)

![Blood Browser](./screenshots/blood-browser.png)

**Verdict:** MIT headless browser (4,449 GitHub stars) from Context.dev, written from scratch in Blood with no Chromium inside. One 26 MB binary crawls 933 pages in 3.8 seconds using 29 MB of RAM in the project benchmark.

- **Best for:** Scraping fleets and MCP-driven agents (Claude Code, Codex, Cursor) that burn a gigabyte of RAM per headless Chromium worker.
- **Strengths:** `serve --cdp` runs Playwright and Puppeteer scripts unchanged. `serve --webdriver` runs Selenium. `blood-browser mcp` starts a built-in MCP server. CLI commands cover `html`, `markdown`, `links`, `extract`, `eval`, `screenshot`, and `pdf`. Launch to picture on a small page measured 20 ms against 144 ms for headless Chromium.
- **Trade-offs:** The engine is days old. Version 0.1.12 shipped on 28 December 2026, three days after the first release. The project states the gap shrinks on heavy pages and Chrome wins some races. Linux and Windows builds need AVX2 class CPUs.
- **Pricing:** Free and open source (`MIT`, https://github.com/context-dot-dev/blood-browser). Try it with `npx -y @context-dot-dev/blood-browser html example.com`.
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-29).

---

### 3. DBDelve (`dbdelve`, best for developers tired of JVM database clients)

![DBDelve](./screenshots/dbdelve.png)

**Verdict:** GPL-3.0 database client (3,037 GitHub stars) in Rust and GPUI with no Electron and no JVM. It browses 14 engine families and idled at 133 MB in the project benchmark against DBeaver at 606 MB.

- **Best for:** Developers who bounce between Postgres in Docker, a local SQLite file, and a Redis instance all day.
- **Strengths:** Launch measured 1.1 seconds against DBeaver at 5.2 seconds on the same M1 Pro class machine. A 1,000-row query took 0.21 seconds against 1.96 seconds. Connections import from DBeaver and TablePlus with passwords and SSH settings. CSV, Excel, JSON, and Parquet files open in DuckDB as editable queries. Schema diagrams export as SVG, PNG, or Mermaid.
- **Trade-offs:** The macOS app is not notarized, and the Homebrew cask clears the quarantine flag for it. Nightly builds land daily, so production pins should use a tagged release. GPL-3.0 terms bind forks.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/ShayanAbbas1/dbdelve). Install with `brew install --cask ShayanAbbas1/dbdelve/dbdelve`.
- **ToolHunt target:** `mac` / `Development` (alternative to `DBeaver`, `Free`, published 2026-12-29).

---

## Which tool did a user request add on 2026-12-30?

Dragos supplied `https://diri.sh/` during the 2026-12-30 session. The tracker check returned NEW for the slug and the URL, so the run published it the same day.

### 1. Diri (`diri`, best for your own CLI agents in one native app)

![Diri](./screenshots/diri.png)

**Verdict:** Native Odin and Metal app (`647` GitHub stars, `AGPL-3.0`) for macOS 14 and later that runs Claude Code, Codex, Gemini, and 18 more CLI agents on your own accounts, with native chats and real terminals side by side.

- **Best for:** Developers who run several CLI agents on their own subscriptions and lose runs when they close a terminal window.
- **Strengths:** Cold launch at about 80 ms, a chat open at 20-32 ms, and 114.5 MB at rest in project benchmarks on an M4 Max. A background daemon keeps agents running through quits and hot-swap updates, resumes a crashed agent on its own, and imports chats and worktrees from T3 Code, Rex, and herdr in one click.
- **Trade-offs:** AGPL-3.0 copyleft terms bind forks. The iPhone app sits in TestFlight beta, and Windows covers x86_64 only. Benchmark figures come from the project on one M4 Max.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/cristicretu/diri).
- **ToolHunt target:** `mac` / `Development` (alternative to `T3 Code`, `Free`, published 2026-12-30, user-added).

---

## Which tools did the second 2026-12-30 discovery run publish?

The second 2026-12-30 run checked about 48 candidate slugs against `daily-tools/tracker.json`, then published three tools. Tailguard and Bloodcast came from X Search Top. CPM-o Desktop came from X Search Live. X Bookmarks repeated the published Octron post and AI video clips. Reddit weekly tops repeated published, queued, and deferred items, with Navix taking a discard slot.

### 1. Tailguard (`tailguard`, best for three VPNs on one Mac at once)

![Tailguard](./screenshots/tailguard.png)

**Verdict:** Swift menu bar app (`111` GitHub stars, `MIT`, version `0.4.0`) for macOS 14 and later that runs WireGuard, Tailscale, and one Cisco, GlobalProtect, or Fortinet VPN at the same time. A helper daemon routes tailnet traffic to Tailscale, work ranges to their VPN, and the rest to WireGuard or an exit node.

- **Best for:** Developers and students whose Mac must hold a personal WireGuard tunnel, a tailnet, and a school or work VPN simultaneously.
- **Strengths:** Bundled wireguard-go, Tailscale, and openconnect programs stay unmodified. Privacy mode blocks internet traffic when WireGuard and the exit node both fail, while the local network stays reachable by default. Saved servers share through `presets.json` with no passwords inside, and logins can sit in the Keychain.
- **Trade-offs:** The app is not notarized. GlobalProtect, Fortinet, and Cisco password sign-in ran against stand-in servers in testing, and only one real Cisco server with web sign-in has been tried. VPNs that take all traffic or need IPv6 cannot use it.
- **Pricing:** Free and open source (`MIT`, https://github.com/JosTheDude/tailguard). Install with `brew install --cask JosTheDude/tap/tailguard`.
- **ToolHunt target:** `mac` / `Utilities` (`Free`, published 2026-12-30).

---

### 2. Bloodcast (`bloodcast`, best for a launcher whose clipboard never touches disk)

![Bloodcast](./screenshots/bloodcast.png)

**Verdict:** MIT launcher (`102` GitHub stars, version `0.1.4`) written in Blood for macOS 15 and Linux. The Mac zip weighs 6.5 MB. It opens apps, converts units and currency, moves windows, runs shell commands after `>`, and keeps clipboard history in memory only.

- **Best for:** Launcher users who copy sensitive text all day and want the last 60 copies kept in RAM with zero files written to disk.
- **Strengths:** Option+Space opens search in any app, Cmd+K lists row actions, and Cmd+1 through Cmd+9 run results directly. Clipboard entries pin up to 40 copies, images cap at 16 MB together, and settings can forget each copy after an hour, 8 hours, a day, or a week. Timers and alarms survive a quit and report misses at the next start.
- **Trade-offs:** The app is not notarized, so each download needs the Open Anyway step in System Settings. Liquid Glass rendering needs macOS 26, while the app itself runs on macOS 15. Action links such as `bloodcast://clipboard` display views only and never run anything.
- **Pricing:** Free and open source (`MIT`, https://github.com/ChloeVPin/Bloodcast). Install with `brew install --cask chloevpin/tap/bloodcast`.
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Raycast`, `Free`, published 2026-12-30).

---

### 3. CPM-o Desktop (`cpm-o-desktop`, best for talking to an agent while it runs tools)

![CPM-o Desktop](./screenshots/cpm-o-desktop.png)

**Verdict:** Apache-2.0 voice harness (`177` GitHub stars, version `0.2.75`) for MiniCPM-o 5.5 on macOS and Linux. A foreground voice model keeps listening and speaking while a background task model runs tools and sub-agents over an async message bus. You can interrupt mid-task and the correction reaches the running work.

- **Best for:** Developers who think out loud during long agent runs and lose follow-ups while a chat window finishes its turn.
- **Strengths:** Five voice endpoints cover MiniCPM-o, GPT-Live, MOSS Live, Gemini Live, and Qwen-Omni Realtime, each swap without touching the task model. The task side accepts any OpenAI-compatible endpoint plus plugins and MCP. Approval cards offer Once, This session, and Deny on timeout, and memory compression hands long sessions across the voice context limit. LivePilot operates the Mac by voice and stops on Esc or a mouse grab.
- **Trade-offs:** Local MiniCPM-o 5.5 Q4_K_M downloads about 23 GiB, wants about 50 GiB free for conversion, and the project recommends 32 GB of unified memory. Cloud endpoints bill through your own provider keys. Windows support stays experimental, and the repo started on 14 December 2026 at 177 stars.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/OpenBMB/CPM-o-Desktop). Run from source with Node.js 22.23.3 and pnpm, or download a release build.
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2026-12-30).

---

## Which tools did a user request add later on 2026-12-30?

Dragos supplied `https://anoma.ly/switchblade/` and `https://tinycast.dev` during the 2026-12-30 session. The tracker checks returned NEW for both slugs and both URLs, so the run published them the same day. Switchblade had sat deferred since 2026-12-29 at 85 stars, one day after its release. Tinycast had sat deferred for its macOS 26 floor and a blurred hero capture.

### 1. Switchblade (`switchblade`, best for typed answers, disk cleanup, and agent control in one launcher)

![Switchblade](./screenshots/switchblade.png)

**Verdict:** MIT launcher (`648` GitHub stars, version `0.1.16`) written in Blood for macOS 15, Windows 11, and Linux. The Mac build is signed, notarized, and auto-updates. Search ranks apps, files, settings, and commands by use, and Return copies typed answers.

- **Best for:** Raycast and Alfred users who want typed answers, clipboard queues, disk cleanup, and MCP control in one local binary with no account.
- **Strengths:** Sums, discounts, time zones, and temperature conversions copy straight from the search box. Clipboard history searches by app or day, queues several clips for one paste, stores clips in owner-only files, and skips password managers. macOS Storage and uninstall views sit beside text-file extensions, sandboxed WebAssembly plugins in Blood, `switchblade ctl`, and `switchblade mcp` for coding agents.
- **Trade-offs:** The repo opened on 28 December 2026, so releases move fast at version 0.1.16. The Mac download table lists Apple silicon only. Deep Clean runs Homebrew `--zap` and can delete data outside the reviewed list. Pull requests stay limited to collaborators.
- **Pricing:** Free and open source (`MIT`, https://github.com/anomalyco/switchblade). Install with `brew install --cask anomalyco/tap/switchblade`.
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Raycast`, `Free`, published 2026-12-30, user-added).

---

### 2. Tinycast (`tinycast`, best for a free Raycast palette under 100 MB of RAM)

![Tinycast](./screenshots/tinycast.png)

**Verdict:** AGPL-3.0 Swift launcher (`11,223` GitHub stars) for macOS 26 on Apple silicon. SwiftUI and AppKit carry the app with zero dependencies and no telemetry. The project states memory stays under 100 MB however long it runs.

- **Best for:** Mac users on macOS 26 who want Raycast shape and history with no subscription and no Electron runtime.
- **Strengths:** Inline calculator converts math, units, and currencies while you type. Clipboard history is unlimited and stored only on your Mac, with search across copied text and images. Dictation runs on a model on your Mac. Quick AI uses your own provider key, Quick Actions rewrite selected text, and Settings, Backup imports a Raycast `.rayconfig` export.
- **Trade-offs:** Current builds need macOS 26 or newer on Apple silicon, so older Macs stay on the version 0.19.1 Intel release or another launcher. AGPL-3.0 copyleft terms bind forks.
- **Pricing:** Free and open source (`AGPL-3.0`, https://github.com/abue-ammar/tinycast). Install with `brew install --cask tinycast`.
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Raycast`, `Free`, published 2026-12-30, user-added).

---

## Which tool did a user request add next on 2026-12-30?

Dragos supplied `https://www.usemono.dev/` later on 2026-12-30. The tracker checks for `mono` and `monocode` returned NEW, so the run published MonoCode the same day.

### 1. MonoCode (`monocode`, best for many installed agents in one desktop window)

![MonoCode](./screenshots/monocode.png)

**Verdict:** MIT desktop GUI (`4,598` GitHub stars) for the coding agents already installed on your machine: Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, Pi, omp, fx, Hermes Agent, and Devin. Tabs are sessions organized by project, split panes run side by side, and a Changes panel reviews diffs and commits.

- **Best for:** Developers who run two or more CLI agents on their own subscriptions across project folders and Git worktrees.
- **Strengths:** No token sales and no model account of its own. Separate worktrees support parallel tasks. A message starting with `/operator` lets an agent open sessions and manage worktrees and notes. Experimental Monos keep memory across projects and run scheduled tasks.
- **Trade-offs:** Production v1 is React on Tauri. The Rust and GPUI v2 native preview shares the same database, so testing it needs a backup with the app closed and no editing the same conversations in both builds. Remote sessions and Monos carry experimental labels.
- **Pricing:** Free and open source (`MIT`, https://github.com/hardbeat920/monocode). Builds ship for macOS Apple silicon and Intel, Linux, and Windows, with iOS in public beta.
- **ToolHunt target:** `mac` / `Development` (alternative to `Orca`, `Free`, published 2026-12-30, user-added).

---

## Which tool did a user request add next after MonoCode on 2026-12-30?

Dragos supplied `https://davish.app/` later on 2026-12-30. The tracker check for `davish` returned NEW, so the run published it the same day.

### 1. Davish (`davish`, best for a whole server desktop over plain SSH)

![Davish](./screenshots/davish.png)

**Verdict:** GPL-3.0 SSH client (`1,018` GitHub stars, version `1.20.0`) in Go and Svelte 5 that gives Linux servers an OS-like desktop over plain SSH. Nothing installs on the server: `sshd` plus the SFTP subsystem carry everything.

- **Best for:** Operators who run several Linux servers and keep bouncing between a terminal, file manager, Docker, and a hosting panel.
- **Strengths:** Destructive actions show the exact command before running, and the command log exports every change as a rerunnable shell script. Sudo passwords stay in memory only and forget after 15 minutes idle, while passwords and passphrases live in the OS keychain. Hosts import from `~/.ssh/config` and Ansible inventories, bastions included, and each server keeps its own Cmd+1 through Cmd+9 workspace with a Touch ID app lock. Claude Code, Codex, and Cursor get read-only MCP access to allowed servers.
- **Trade-offs:** The Mac app is not signed yet and needs the Open Anyway step. Android runs as a preview APK outside Google Play, and iOS needs a self-signed IPA. Services and Logs need systemd on the server, Docker needs the `docker` CLI, and GPL-3.0 terms bind forks.
- **Pricing:** Free and open source (`GPL-3.0`, https://github.com/2hjaito/davish). Install with `brew install --cask daeviz/davish/davish` on macOS 12 or later.
- **ToolHunt target:** `mac` / `Development` (alternative to `Termius`, `Free`, published 2026-12-30, user-added).

---

## Which tools did the 2026-12-31 discovery run publish?

The 2026-12-31 run checked about 35 candidate slugs against `daily-tools/tracker.json`, then published three tools. jcode and Gocker came from X Search. RemoveMacAI came from the GitHub Swift query. X Bookmarks repeated the published Octron post and AI video clips. Reddit weekly tops repeated published and deferred items, with Bloodstream taking a discard slot from X Home.

### 1. jcode (`jcode`, best for parallel agents in one repo on one daemon)

![jcode](./screenshots/jcode.png)

**Verdict:** MIT Rust coding agent harness (`24,301` GitHub stars, version `1.12.0`) that hosts parallel sessions on one shared background daemon. Ten headless sessions used `62 MiB` total in the December 2026 test, about `0.67 MiB` per extra session. The October snapshot measured `19.1 ms` to first input against `1,047.9 ms` for OpenCode.

- **Best for:** Developers who run several agents against one repo on Claude or Codex OAuth and watch a process pile up per session.
- **Strengths:** Same-repo swarms message each other, the server flags edits under a reader's feet, and a parent agent spawns its own workers as a coordinator. Self-dev mode edits jcode's source, retests it, and reloads the binary into live sessions. Inline images, LaTeX, and video frames render in the terminal.
- **Trade-offs:** December memory figures come from Linux runs, so Mac numbers will differ. Windows prerelease builds stay limited to Linux x86_64. Conflict notices flag stale reads and never merge competing edits.
- **Pricing:** Free and open source (`MIT`, https://github.com/1jehuang/jcode). Install with `curl -fsSL https://jcode.sh/install | bash`.
- **ToolHunt target:** `mac` / `Development` (alternative to `OpenCode`, `Free`, published 2026-12-31).

---

### 2. Gocker (`gocker`, best for a Coolify or Dokploy server that idles small)

![Gocker](./screenshots/gocker.png)

**Verdict:** Apache-2.0 self-hosted PaaS (`368` GitHub stars, version `0.7.19`) in Go that converts a Coolify, Dokploy, or Kamal server in place. It idled at `47 MB` PSS with zero containers of its own. Dokploy idled at `354 MB` and Coolify at `649 MB` in the same December 2026 test.

- **Best for:** Operators whose panel eats more RAM than their apps and who want a conversion path that leaves the old panel untouched until cutover.
- **Strengths:** One-click rollback after conversion, Git or folder deploys across nine stacks with no Dockerfile needed, 44 catalogue apps, PR previews, and canary copies. The panel answers on localhost by default behind a WireGuard tunnel, with passkey sign-in and scoped API keys for assistants.
- **Trade-offs:** Version 0.7.19 shipped on 31 December 2026, so the release history is short next to Dokploy. Container apps need Docker or Podman on the host. Benchmarks cover idle panels, and builds plus traffic add load on every panel.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/boracomet/gocker). Install with `curl -fsSL https://github.com/boracomet/gocker/releases/latest/download/install.sh | sudo sh`.
- **ToolHunt target:** `sh` / `Platform as a Service` (alternative to `Dokploy`, `Free`, published 2026-12-31).

---

### 3. RemoveMacAI (`removemacai`, best for deleting Apple Intelligence models you can audit)

![RemoveMacAI](./screenshots/removemacai.png)

**Verdict:** MIT Swift app and CLI (`7,054` GitHub stars, version `1.7.0`) that turns off Apple Intelligence and deletes its downloaded models. The `2.1 MB` zip is notarized, and changes preview before they run with one Undo view holding every past change.

- **Best for:** Mac owners who want Apple Intelligence off the disk, not just toggled faint in Settings, with a restore path for every flip.
- **Strengths:** App and `removemacai` CLI share one undo history. Optional passes cover analytics, ads, pop-ups, background updaters, snapshots, and dead simulators. The Overview counts settings changed and reclaimable space before you commit.
- **Trade-offs:** A macOS update can restore Apple Intelligence defaults. Pro at `$49` once reapplies your settings, and monthly keys confirm online through Polar.
- **Pricing:** Free core under `MIT` (https://github.com/omlahore/RemoveMacAI), Pro at `$49` once or `$19` a year. Install with `brew install --cask removemacai`.
- **ToolHunt target:** `mac` / `Utilities` (`Freemium`, published 2026-12-31).

---

## Which tool did a user request add later on 2026-12-31?

Dragos supplied `https://trysorta.app/` later on 2026-12-31. The tracker checks for `sorta` and `trysorta` returned NEW, so the run published Sorta the same day.

### 1. Sorta (`sorta`, best for a Downloads folder sorted by rules you can read)

![Sorta](./screenshots/sorta.png)

**Verdict:** MIT desktop app and CLI (`26` GitHub stars, version `0.21.0`) in Rust on Rune for macOS, Windows, and Linux. Pick a folder, preview every move, untick the keepers, then move the rest. History undoes a whole change or one file.

- **Best for:** Anyone whose Downloads folder collects installers, duplicates, and `(1)` suffixes faster than they file them.
- **Strengths:** Per-folder rules in `.sorta/config` YAML with templates and top-rule-wins ordering. Sorts by type, name, age, size, origin site, Finder tags, and file contents, receipt photos included. Renames from photo, song, and PDF contents. Watch mode sorts arrivals from the menu bar or tray.
- **Trade-offs:** Version 0.21.0 at 26 stars, so the config format still moves. The macOS disk image carries no Apple signature, and the first open needs the Privacy and Security allow step.
- **Pricing:** Free and open source (`MIT`, https://github.com/electr1fy0/sorta). Install with `curl -fsSL https://get.trysorta.app | sh`, or grow the CLI alone with `cargo install --git https://github.com/electr1fy0/sorta sorta-cli`.
- **ToolHunt target:** `mac` / `Utilities` (`Free`, published 2026-12-31, user-added).

---

## Which tools did the 2027-01-01 discovery run publish?

The 2027-01-01 run checked about 30 candidate slugs against `daily-tools/tracker.json`, published 3 tools (2 to `mac`, 1 to `sh`), and rejected 2 tools in [daily-tools/discarded.md](./discarded.md). Motty came from GitHub `topic:self-hosted`. Designer came from Reddit `r/macapps`. Bloodmail came from X Search.

### 1. Motty (`motty`, best for SSH sessions that stay in one window)

![Motty](./screenshots/motty.png)

**Verdict:** Apache-2.0 SSH client (`6,528` GitHub stars, version `0.5.23`) in Go on the Viva toolkit with no webview. Terminal, SFTP, port forwards, VNC, and RDP share one window, and a Docker browser build serves the same session to a NAS or headless host.

- **Best for:** Operators who jump between a shell, its files, its tunnels, and a remote desktop on the same host and bounce between three apps today.
- **Strengths:** SFTP panel beside the shell, transfer centre for running and failed transfers, host groups with tags and colors, dashboard charts across hosts. The AI assistant reads the same scrollback and answers from command output, and MCP exposes the session to Claude Code and Codex.
- **Trade-offs:** No cloud sync for hosts and keys. A second machine means a second setup, and team vaults stay with Termius.
- **Pricing:** Free and open source (`Apache-2.0`, https://github.com/t8y2/motty). Desktop builds for macOS, Windows, and Linux, plus `t8y2/motty-web` on Docker Hub for linux/amd64 and linux/arm64.
- **ToolHunt target:** `sh` / `Server Management` (`Free`, published 2027-01-01).

---

### 2. Designer (`designer`, best for a local Figma file your agent can edit)

![Designer](./screenshots/designer.png)

**Verdict:** MIT Swift design app (`53` GitHub stars, version `0.2.0`) for macOS 26 on Apple silicon. Frames, auto layout, components, and variables save as `.design` files in `~/Documents/Designer`, and MCP agents propose edits on the same live layers with a separate undo stack.

- **Best for:** Designers who hit Figma free plan file limits and want Claude Code or Codex to work on real layers they can inspect, accept, or discard.
- **Strengths:** Signed and notarized DMG plus a Homebrew cask. Imports Figma `.fig` files as editable designs. Exports PNG, JPG, HEIC, TIFF, PDF, and SVG, plus layers as React with CSS or SwiftUI. Named versions live in the local file.
- **Trade-offs:** Version 0.2.0 on a macOS 26 floor at 53 stars. No multiplayer editing and no plugin ecosystem yet.
- **Pricing:** Free and open source (`MIT`, https://github.com/fayazara/Designer). Install with `brew install --cask fayazara/tap/designer`.
- **ToolHunt target:** `mac` / `Design` (`Free`, published 2027-01-01).

---

### 3. Bloodmail (`bloodmail`, best for mail where your OAuth client stays yours)

![Bloodmail](./screenshots/bloodmail.png)

**Verdict:** Local-first mail and calendar client in Blood (`25` GitHub stars, version `1.0.4`) for Gmail, Outlook, Microsoft 365, and custom IMAP/SMTP. You bring your own Google Desktop OAuth client, indexes stay encrypted in the OS vault, and MCP agents send or delete with a review switch in Settings.

- **Best for:** Mail heavy operators who run Claude Code or Codex against the inbox and want approval before an agent sends or deletes anything.
- **Strengths:** Native AppKit, Win32, and X11 hosts from one Blood codebase. IMAP IDLE live updates, ⌘1 to ⌘9 account switching, background indexing on first unlock, offline demo with no account. The updater verifies signed archives and swaps the app atomically with rollback.
- **Trade-offs:** Version 1.0.4 at 25 stars, and the repo carries no LICENSE file yet, so treat the public source as source-available until the author adds terms.
- **Pricing:** Free download (https://github.com/DeepanshuMishraa/bloodmail). macOS 15 or later on Apple silicon via DMG, Windows x64 and Linux x86-64 zip builds.
- **ToolHunt target:** `mac` / `Productivity` (`Free`, published 2027-01-01).

---

## Which tools did the 2027-01-02 discovery run publish?

The 2027-01-02 run checked about 40 candidate slugs against `daily-tools/tracker.json`, published 3 tools (all to `mac`), and rejected 2 tools in [daily-tools/discarded.md](./discarded.md). Clove came from X Search. Darkline and OpenBoard came from GitHub Rust searches.

### 1. Clove (`clove`, best for a Mac where three coding agents load hundreds of skills)

![Clove](./screenshots/clove.png)

**Verdict:** MIT Swift app (`39` GitHub stars, version `4.4`) for macOS 26 that inventories every `SKILL.md` across Claude Code, Codex, and Cursor. Cleanup prices skills unused for 30 days, 90 days, or six months by the tokens they load into every session.

- **Best for:** Developers who run Claude Code, Codex, and Cursor on one Mac and lose track of which skills each agent loads.
- **Strengths:** Finds skills in `~/.cursor`, `~/.claude`, plugins, project folders, and dotfiles-linked locations. Installs skills.sh skills into `.agents/skills` linked into chosen agents. The Running page lists live sessions, MCP servers, dev servers, and Docker containers with per-process memory. The home screenshot counts 259 skills, 20 instruction files, 13 MCP servers, and 47 unused items loading 5,749 tokens per session.
- **Trade-offs:** Version 4.4 at 39 stars on a macOS 26 floor. A young project surface will move.
- **Pricing:** Free and open source (`MIT`, https://github.com/keshav-exe/clove). Install with `curl -fsSL https://github.com/keshav-exe/clove/releases/latest/download/install.sh | bash`.
- **ToolHunt target:** `mac` / `Development` (`Free`, published 2027-01-02).

---

### 2. Darkline (`darkline`, best for PDF work an agent can repeat from the CLI)

![Darkline](./screenshots/darkline.png)

**Verdict:** Apache-2.0 or MIT Rust PDF reader and editor (`2,425` GitHub stars, version `1.11.0`) on Rune. GPU tiles, in-place content stream edits, permanent redaction, offline OCR, and PAdES signing ship with a CLI and an opt-in MCP server.

- **Best for:** Mac owners who mark up, redact, fill, and sign PDFs and want scripts or coding agents to repeat the same jobs.
- **Strengths:** `READER_GPU=0` switches rendering to CPU tiles. Redaction deletes text, vector paths, and raster pixels under the mark. Export covers Markdown, plain text, DOCX, XLSX, and `reader.flow/1` JSON. Certificates load from PKCS#12 files, PEM, OS key stores, and PKCS#11 smart cards. Version 1.11.0 shipped 2 January 2027 with macOS, Windows, and Linux builds.
- **Trade-offs:** No built-in AI features. Version 1.11.0 at 2,425 stars ships releases daily, and the repo carries no UI screenshot, so the capture comes from the web app sample PDF at 125%.
- **Pricing:** Free and open source (`Apache-2.0` or `MIT`, https://github.com/anomalyco/darkline). Install the macOS DMG from the release, or run `curl -fsSL https://anoma.ly/release/darkline/cli/stable/install-sh | sh` for the CLI.
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Adobe Acrobat`, `Free`, published 2027-01-02).

---

### 3. OpenBoard (`openboard`, best for solo project boards that stay in one SQLite file)

![OpenBoard](./screenshots/openboard.png)

**Verdict:** MIT project manager (`2,436` GitHub stars, version `0.3.0`) with a Rust core and one SQLite file. The 8.0 MB Mac app idled at 52 MB on a MacBook Air M1 with sample data. Agents claim cards over CLI and MCP so two agents never take the same item.

- **Best for:** Solo builders who want Kanban history and Git commit links without a cloud workspace account.
- **Strengths:** Work item ids, four types, five priorities, labels, modules, due dates, and per-change History. JSON export and import, daily backups, and 100 MB attachments. `openboard repository WEB /path/to/repo` with `--commit-id` stores the full hash and exact committer timestamp. S3 Sync encrypts boards into a bucket you own.
- **Trade-offs:** The DMG carries no notarization, so first open needs the Open Anyway step. Updates arrive by DMG replacement until auto-update ships.
- **Pricing:** Free and open source (`MIT`, https://github.com/igorsyrbu/openboard). Download `OpenBoard.dmg` from the version 0.3.0 release on macOS 15 or later.
- **ToolHunt target:** `mac` / `Productivity` (alternative to `Notion`, `Free`, published 2027-01-02).

---

## Which tool did a user request add on 2027-01-02?

Dragos supplied `https://menuminimal.melvynx.dev/` during the 2027-01-02 session. The tracker checks for the slug `menuminimal` and the URL returned NEW, so the run published it the same day.

### 1. MenuMinimal (`menuminimal`, best for menu bar icons that outgrew one row)

![MenuMinimal](./screenshots/menuminimal.png)

**Verdict:** Free menu bar organizer (`MIT`, SwiftUI and AppKit) for macOS 26 and Apple silicon that stacks menu bar icons on two rows. Favorites stay on top, the rest sit behind one click on the ellipsis item, and version 2.0 ships as a 1.6 MB ZIP.

- **Best for:** MacBook owners whose menu bar icons crowd past the notch and who want daily icons always visible.
- **Strengths:** Right-click the ellipsis item for layout settings, drag icons between rows, hit Apply. An icon in use pops to the top row while its menu stays open. Option-click temporarily exposes the original items.
- **Trade-offs:** macOS 26 and Apple silicon only. The app needs Accessibility and Screen Recording permission. Custom menus and items behind the notch can hit limits, and the repo opened on 1 January 2027.
- **Pricing:** Free and open source (`MIT`, https://github.com/Melvynx/menuminimal).
- **ToolHunt target:** `mac` / `Utilities` (alternative to `Bartender`, `Free`, published 2027-01-02, user-added).
