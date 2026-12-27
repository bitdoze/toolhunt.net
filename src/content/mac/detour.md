---
title: "Detour: SSH client that syncs hosts through Git"
publishedDate: 2026-12-27
logo: "/images/mac/detour-logo.png"
uiImage: "/images/mac/detour-ui.png"
description: "Open-source SSH client for macOS, Windows, Linux, iOS, and Android with terminal, SFTP, and tunnels. Hosts and credentials sync through Git or shared folders, encrypted end to end with no Detour account."
keyFeatures: [
  "Terminal with tabs, split panes, search, and themes",
  "SFTP panel under the terminal with folder transfers and cancel",
  "Local, remote, and SOCKS tunnels plus jump host chains",
  "Vault syncs through Git or a shared folder, encrypted with age",
  "Per-person team access with full change history and rollback",
  "detour CLI for headless servers and a scoped desktop MCP server"
]
category: "Development"
pricing: "Free"
alternativeTo: "Termius"
checkItUrl: "https://detourssh.com"
---

[Detour](https://detourssh.com) (68 GitHub stars, AGPL-3.0) is an open-source SSH client for macOS, Windows, Linux, iOS, and Android. Terminal, SFTP, and tunnels share one encrypted vault that syncs through Git or a shared folder, with no Detour account.

## How does Detour compare to Termius?

Termius syncs hosts and credentials through its own cloud account. Detour keeps that vault in a Git repository or shared folder you control, encrypts every record with `age`, and signs each change so tampering or rollback surfaces on every member device.

## Work in the terminal with files below it

- **Terminal with tabs and splits.** Search scrollback, switch themes, and split panes side by side or stacked. Plain output gets color on the prompt, paths, addresses, sizes, and status words. Copy with your system terminal habits or Termius habits.
- **SFTP in the same window.** Open the file panel below the terminal and move files or whole folders with progress and cancel. Set permissions, open a terminal in the current folder, and trust a failed transfer to leave no half-written file.
- **Tunnels and proxies.** Forward local (`-L`), remote (`-R`), and SOCKS (`-D`) ports. Chain jump hosts with `-J`, set a jump host or proxy for a whole host group, and save SOCKS5, HTTP, WireGuard, or VLESS proxies. WireGuard traffic stays inside Detour with no system VPN. Import proxies from a `vless://` link or a `.conf` file.
- **Keys, certificates, and imports.** Store Ed25519 and RSA keys with passphrases, use ssh-agent and agent forwarding, and log in with OpenSSH user certificates. Detour warns before a certificate expires. Import `~/.ssh/config` with `Include`, patterns, and `ProxyJump`, plus `known_hosts`, PuTTY, KiTTY, MobaXterm, SecureCRT, and Termius CSV exports.

## Sync a vault through Git with no Detour server

Create the vault in a Git repository on any SSH or HTTPS remote, or in a shared folder on Syncthing, Dropbox, OneDrive, or SMB. A new device joins with a one-time code. Encryption runs on `age` (X25519 and scrypt), ChaCha20-Poly1305, and Ed25519 signatures over per-device hash chains. The stack under the window is russh and rustls. A leaked repository yields ciphertext only: names, addresses, logins, members, and access rules stay encrypted. Altered, reordered, hidden, or rolled-back changes alert every member. Removing a teammate rekeys the team, so later writes stay unreadable to that person. A master password seals the vault and an idle lock closes it. Updates must carry the project signature. Detour sends nothing except traffic to servers, repositories, and folders you set up, plus an optional GitHub update check. No telemetry ships in the build.

## Share hosts with a team and keep every version

Grant access per host, key, and snippet, per person. A teammate sees one host and signs in with a personal key or certificate, or also receives the shared password or key for that host. Every change lands in history with the author, the device, and every prior version of the host, key, snippet, or tunnel. Roll back from that history when a change breaks something. A changed server host key stops the connection before any password or key leaves your machine.

## Run the CLI and scope MCP agent access

The `detour` command does everything the app does from a terminal, including on servers without a desktop. Releases carry a standalone `detour-cli` archive for those servers. Installers put `detour` on your PATH. Homebrew installs with `brew install --cask inotsleep/tap/detour`. The desktop MCP server lets Claude Code, Codex, and Cursor work on servers you allow, for the time you allow. Agents never see a password or key, cannot accept a new server key unless you allow it, and keep their files in a folder of their own. A `.mcpb` bundle targets Claude Desktop and the MCP Registry.

## What it costs and where it falls short

Detour is free under AGPL-3.0 with additional terms at [github.com/INotSleep/Detour](https://github.com/INotSleep/Detour). Use it at work at no cost. Distributing a modified version or running one as a network service means publishing your source, crediting Based on Detour, and picking another name. The Android build sits in closed beta on Google Play while the project gathers 12 testers over 14 days, the gate Google sets for public release. The Linux Flatpak release does not update itself. iPhone and iPad builds ship on the App Store with Face ID unlock, and macOS builds cover Apple silicon and Intel. At 68 stars the project is young.

## Who should install Detour

Install Detour if Termius sync works for you and a vendor cloud vault does not. Your Git history becomes the audit trail, your team shares hosts without a Detour server, and the same vault opens on your Mac, your phone, and a headless server through the CLI. Docs live at [detourssh.com/docs](https://detourssh.com/docs/).
