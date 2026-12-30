---
title: "Davish: a desktop for your Linux servers over SSH"
publishedDate: 2026-12-30
logo: "/images/mac/davish-logo.png"
uiImage: "/images/mac/davish-ui.png"
description: "GPL-3.0 SSH client (1,018 GitHub stars) in Go and Svelte 5 that gives Linux servers a desktop over plain SSH, with nothing installed on the server. Terminal, Files, Docker, services, logs, cron, nginx, databases, and git in one app."
keyFeatures: [
  "GPL-3.0 license, free and open source, written in Go with Wails and Svelte 5",
  "Agentless by design: only sshd and the SFTP subsystem on the server, nothing copied or installed there",
  "Every destructive action shows the exact command first, and the command log exports changes as a runnable shell script",
  "Passwords and passphrases live in the OS keychain, while sudo passwords stay in memory and forget after 15 minutes idle",
  "Imports hosts from ~/.ssh/config, Ansible INI inventories, PuTTY, Tabby, Voltius, and FinalShell, bastions included",
  "Builds for macOS 12 and later, Windows 10 and later, Linux, plus Android and iOS previews"
]
category: "Development"
pricing: "Free"
alternativeTo: "Termius"
checkItUrl: "https://davish.app"
---

[Davish](https://davish.app) (1,018 GitHub stars, GPL-3.0) turns a Linux server into a desktop over plain SSH. Open it and you land on the last server you used, on its desktop, with your SSH key. Nothing extra listens on the server, so no new port opens up.

## How does Davish compare to Termius?

Termius gives you a polished SSH terminal and SFTP client with a cloud vault. Davish goes one layer deeper: the server gets a desktop. Terminal, Finder-style Files, Services, Docker, Logs, cron, nginx, ports, disk trees, databases, git history, and a browser for sites on the server sit in one OS-like window. Everything runs from your machine over SSH and SFTP. Nothing installs on the server and nothing stays behind. Davish also shows every destructive command before it runs and logs each command it executed, then exports that log as a shell script you can read and rerun. Termius keeps the simpler client. Davish replaces the web panel habit on every box you own.

## One desktop per server, secrets in the keychain

Each server is a workspace on Cmd+1 through Cmd+9, and the workspace remembers its own windows. Drag files between servers to copy them. Tag servers `prod` or `staging`, group them into folders, and a red `prod` tag stays visible while you work. Passwords and passphrases live only in the OS keychain. A sudo password never saves: Davish asks once per session, keeps it in memory, hands it to sudo on stdin, and forgets it after 15 minutes unused. The app lock adds its own password plus Touch ID on macOS, locks on wake and idle, and stops all server traffic until you unlock. Sessions keep running behind the lock.

Setup imports hosts from `~/.ssh/config` and Ansible INI inventories, keys, ProxyJump, and ProxyCommand included, one whole Ansible group at a time. PuTTY, Tabby, Voltius, and FinalShell imports work too. Bastion chains connect hop by hop with a host key check at each step and reconnect on their own. Export servers, groups, and tags to one `.davish` file sealed with a passphrase. Passwords and private keys never enter that file, and import previews every add, update, and removal first.

## Apps on the server, agents with a leash

The Terminal renders on the GPU with tabs, color schemes, and an optional powerline prompt. Saved commands type into Terminal in one click, or after a `;` at the prompt. Files searches names and contents on the server and copies between servers by drag and drop. SFTP-only hosting accounts open Files with no shell at all. Services and journal Logs need systemd, Docker needs the `docker` CLI in your group, and cron needs `crontab` on the box. Web server panels cover nginx sites, plus Apache and Caddy in test stages.

Coding agents get a read-only MCP door: Claude Code, Codex, or Cursor can read the servers you allow, and every command lands in the command log. The in-app Assistant chats about a server through your own Claude Code with the same read-only tools and no API key. Davish Access signs short-lived SSH certificates on your device to let someone view a server for a few hours, with no password or key shared.

## Install it and know the limits

Version 1.20.0 shipped on 29 December 2026 for macOS 12 or later, Windows 10 or later, and Linux. Self-updates download, verify their signature, and restart. The Mac app is not signed yet, so macOS blocks the first open until you click Open Anyway in System Settings, Privacy and Security. Android 8 and later runs as a preview APK outside Google Play. iOS 16 and later needs a self-signed IPA through a sideloading tool or an Xcode build. Root actions always print their command first, and actions that could lock you out stay in the terminal. GPL-3.0 copyleft terms bind forks.

```bash
brew install --cask daeviz/davish/davish
```

Homebrew 7 asks you to trust the third-party tap on first use: `brew trust daeviz/davish`.

## Who should install Davish

Install Davish if you run several Linux servers and keep bouncing between a terminal, a file manager, Docker, and a hosting panel. You get one desktop per server over plain SSH, a full command log, and agents that can read but never touch anything behind your back.
