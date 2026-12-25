---
title: "FluxDesk: open-source remote desktop with a self-hosted relay"
publishedDate: 2026-12-25
logo: "/images/sh/fluxdesk-logo.png"
uiImage: "/images/sh/fluxdesk-ui.png"
description: "Free remote desktop for Windows, macOS, and Linux with a 12-digit code and no account. TLS 1.3 encryption, a self-hosted relay, SSH, file transfer, and MCP agent control in one C++ app."
keyFeatures: [
  "12-digit code pairing with no account on either side",
  "TLS 1.3 end-to-end encryption with host approval per device",
  "Direct connections first, blind relay only when needed",
  "SSH terminals, files, and tunnels inside the same app",
  "Self-hosted Teams server with members, policies, and audit log",
  "MCP control for Claude Code, Codex, and Cursor, off by default"
]
category: "Server Management"
alternativeTo: "AnyDesk"
checkItUrl: "https://fluxdeskk.github.io"
---

[FluxDesk](https://fluxdeskk.github.io) (75 GitHub stars, AGPL-3.0) is a free remote desktop app for Windows, macOS, and Linux. You connect with a 12-digit code and no account, over TLS 1.3 end-to-end encryption with host approval for each new device.

## How does FluxDesk compare to RustDesk?

RustDesk centers a Rust ID and relay server with file transfer and clipboard. FluxDesk puts the session, SSH, files, sound, and virtual screens in one C++ app, then adds a self-hosted Teams server and MCP agent control that stays off until you enable it.

## Connect with a code, with no account

- **Show the code on the host.** Open FluxDesk on both computers. The machine you want to reach picks **Show code** and displays 12 digits.
- **Type the code and allow.** The other computer types the code and picks **Connect**. Both sides check the same digits, then the host picks **Allow**.
- **Come back anytime.** Save a computer for unattended access and skip the code on later visits. Unattended hosts survive restarts. Windows hosts answer before anyone signs in.
- **Choose who only watches.** Grant view-only access per session when a helper should look and point instead of typing.

## Screen, files, sound, and SSH in one session

- **Sharp screen, low delay.** Text stays readable on slow links across several monitors. Add a virtual screen on the host when no spare display sits attached.
- **Files and clipboard move both ways.** Drag files across the windows and copy here, paste there. Hear the other computer, talk on the microphone, and use the built-in chat.
- **SSH rides along.** Open terminals, move files, and tunnel ports to saved computers through the same app, even when no port sits open on the far side.
- **Hardware lends across the wire.** Print on a home printer, borrow USB devices and gamepads, and drive a Windows host with pens or HDR output.

## Run your own relay and Teams server

Computers connect directly whenever the network allows it. A relay passes encrypted data it cannot read when a direct path fails, and you can run that relay yourself. Teams adds a workspace server with members, policies, and an audit log for managed access. Anonymous usage statistics stay off unless you opt in. The app speaks 22 languages and follows your system language.

## Let agents operate FluxDesk

Claude Code, Codex, and Cursor can operate FluxDesk over MCP after you turn agent access on. The switch ships off, so a fresh install exposes no agent surface. Docs at [fluxdeskk.github.io/docs/ai-agents](https://fluxdeskk.github.io/docs/ai-agents/) cover the setup.

## Full Setup Guide

Install FluxDesk on both computers from [fluxdeskk.github.io/download](https://fluxdeskk.github.io/download/), pair with the 12-digit code, and allow the first connection. For a private path, run your own relay or Teams server from the [self-hosted server docs](https://fluxdeskk.github.io/docs/self-hosted-server/). Put the server behind TLS on your VPS. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for services like this.

## What it costs and where it falls short

FluxDesk is free under AGPL-3.0 with additional terms at [github.com/Fluxdeskk/FluxDesk](https://github.com/Fluxdeskk/FluxDesk). Use it at work as-is. Publish your source if you hand out a changed version or offer it as a service, and credit FluxDesk. The name and logo stay reserved trademarks of TLK Industries. State of v1.0.1: Windows hosts receive the most testing. Screen sharing from macOS and Linux sits in preview, and the Android viewer sits in preview too. The repo opened on 2026-12-23, so at 75 stars the project is days old.

## Who should install FluxDesk

Install FluxDesk if you support family or lab machines and want code-based pairing, a blind relay you host, and SSH in the same window. Compare tables live at [fluxdeskk.github.io/compare](https://fluxdeskk.github.io/compare/).
