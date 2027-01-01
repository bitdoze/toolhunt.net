---
title: "Motty: SSH, SFTP, and remote desktop in one window"
publishedDate: 2027-01-01
logo: "/images/sh/motty-logo.png"
uiImage: "/images/sh/motty-ui.png"
description: "Apache-2.0 SSH client (6,528 GitHub stars) in Go and Viva with no webview. Terminal, SFTP, port forwards, VNC and RDP, and an MCP assistant share one window, and the same build runs in a browser from Docker."
keyFeatures: [
  "Apache-2.0 license, free and open source, 6,528 GitHub stars at version 0.5.23",
  "Terminal, SFTP panel, port forwards, VNC, and RDP in one native window with no webview",
  "AI assistant reads the same terminal output in the window and runs tools with approval",
  "MCP server exposes the session to Claude Code, Codex, and other local agents",
  "Browser build runs from Docker on linux/amd64 and linux/arm64 for a NAS or headless host",
  "Signed and notarized macOS builds for Apple silicon and Intel in version 0.5.23"
]
category: "Server Management"
pricing: "Free"
alternativeTo: "Termius"
checkItUrl: "https://github.com/t8y2/motty"
---

[Motty](https://github.com/t8y2/motty) (6,528 GitHub stars, Apache-2.0) is a desktop SSH client written in Go on the Viva toolkit. No webview sits under the window. Version 0.5.23 shipped 31 December 2026 with macOS, Windows, and Linux installers plus Docker images.

## How does Motty compare to Termius?

Termius sells sync, snippets, and an AI tier behind a subscription. Motty puts the terminal, files, tunnels, remote desktops, and the assistant in one local window under Apache-2.0. You skip the account. You also skip cloud sync for hosts and keys, so a second machine means a second copy of the setup. Team vaults stay with Termius. Single operator servers stay simpler in Motty.

## One window for the whole session

The terminal, SFTP panel, and port forward table share one window. Open a host and the files sit beside the shell. Drag a build artifact up without a second app. The transfer centre keeps running uploads, downloads, waiting items, and failures in one list, so a failed push does not hide behind a closed tab.

Remote desktops ride along. VNC and RDP open inside the same window, next to the shell that manages the box. A host list with groups, tags, and colors keeps a fleet readable. The dashboard charts CPU, memory, and network across hosts.

## An assistant that reads the same screen

The AI assistant panel reads the terminal in the same window. Ask it to check the last deploy log and it reads the scrollback, runs a log command, and answers from the output. In the hero screenshot it counts 38 log lines, flags two warnings, and offers the next check. Ask mode answers only. Agent mode can run commands, with approval cards before it acts.

MCP closes the loop the other way. Local agents such as Claude Code and Codex connect to the Motty session and read hosts, files, and terminal state through the same window you watch. Nothing leaves the machine for the assistant to see your screen. You point it at a provider key.

## Run it on a NAS without installing anything

A browser build ships as `t8y2/motty-web` on Docker Hub and `ghcr.io/t8y2/motty` on GitHub Container Registry, for linux/amd64 and linux/arm64. Run the container on a NAS or headless server and open the session in a browser. The desktop builds cover macOS arm64 and amd64 as signed and notarized DMG and zip files, Windows amd64 and arm64 installers, and Linux deb, rpm, tarball, and AppImage packages.

## Full Setup Guide

For the Docker patterns behind a browser build on a home server, read the [Docker containers on a home server](https://www.bitdoze.com/docker-containers-home-server/) walkthrough. It covers Compose stacks and published ports on one host, which maps to how the Motty web container exposes its session port.
