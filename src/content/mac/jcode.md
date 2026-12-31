---
title: "jcode: parallel coding agents on one shared daemon"
publishedDate: 2026-12-31
logo: "/images/mac/jcode-logo.png"
uiImage: "/images/mac/jcode-ui.png"
description: "MIT coding agent harness in Rust (24,301 GitHub stars) that runs parallel agents on one shared background daemon. Ten headless sessions cost 62 MiB total in the December 2026 test, about 0.67 MiB per extra session."
keyFeatures: [
  "MIT license, free and open source, written in Rust for macOS, Linux, and Windows",
  "One shared background daemon hosts every session, so extra headless sessions cost about 0.67 MiB each",
  "Spawns agents in one repo with server-managed messaging, conflict notices, and status tracking",
  "Signs in with Claude OAuth or Codex OAuth, plus a wide provider list and API keys",
  "Renders inline images, LaTeX math, and video frames inside the terminal",
  "Version 1.12.0 ships macOS tarballs for Apple silicon and Intel, installed with one curl command"
]
category: "Development"
pricing: "Free"
alternativeTo: "OpenCode"
checkItUrl: "https://jcode.sh"
---

[jcode](https://jcode.sh) (24,301 GitHub stars, MIT) runs parallel coding agents on one shared background process. Ten headless sessions used 62 MiB in the project's December 2026 test. Each extra session adds about 0.67 MiB.

## How does jcode compare to running OpenCode sessions side by side?

OpenCode starts a full process per session. The project's headless test put OpenCode at 637 MB for a first session and about 5.9 MB per extra session, against 71.3 MB first and about 3.3 MB per extra in an earlier jcode snapshot. The December scripted test tightened jcode to 0.67 MiB per extra headless session. You trade a familiar single-agent loop for a daemon that holds many sessions at once.

## One daemon, many sessions

Launch one session and the daemon stays behind it. Close the terminal and the session survives. Reopen jcode and the resume menu lists every session with a preview, as the screenshot shows with 683 sessions in one list. Fresh local terminals measured 86 MiB for the first session and about 6.55 MiB per extra terminal in the same December test.

Time to first input measured 19.1 ms across ten interactive launches in the October snapshot. OpenCode measured 1,047.9 ms in that run. The typed text lands while other agents already have no process of their own to boot.

## Swarms that manage their own conflicts

Spawn two agents in one repo and the server manages them. Agent A edits a file that Agent B already read, and the server notifies B to check the diff or drop the stale view. Agents DM each other, broadcast to the repo, and report completion status to the server. An agent can spawn its own team: the parent becomes a coordinator, the workers run tasks in parallel, and the group runs headed or headless.

Self-dev mode goes further. The agent edits jcode's own source, builds and tests the change, then reloads the binary and keeps working in live sessions. No restart step sits between the edit and the reload.

## Providers, OAuth, and media in the terminal

jcode signs in with Claude OAuth or OpenAI Codex OAuth, so your subscription covers the runs. A wider provider list and plain API keys cover the rest. Drop a video clip into the terminal or run `jcode run --video clip.mp4` with a question. GPT-6.3 Astra with an OpenAI key pulls frames and audio from the clip. A ChatGPT or Codex sign-in gets timestamped frames without audio. Inline images and LaTeX render in the pane instead of dumping file paths.

## Install it and know the limits

Version 1.12.0 published on 27 December 2026. macOS tarballs cover Apple silicon at about 61 MB and Intel at about 66 MB. Linux and Windows builds ship beside them.

```bash
curl -fsSL https://jcode.sh/install | bash
```

The project measures itself on Linux in the December test, so Mac memory figures will differ. Windows prerelease builds stay limited to Linux x86_64. The swarm conflict notices help agents avoid stale reads, and they do not merge two edits to the same lines for you.

## Who should install jcode

Install jcode if you run several agents against one repo and watch processes pile up. You get one daemon, cheap extra sessions, and agents that message each other when files move under them.
