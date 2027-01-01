---
title: "Bloodmail: local-first mail written in Blood"
publishedDate: 2027-01-01
logo: "/images/mac/bloodmail-logo.png"
uiImage: "/images/mac/bloodmail-ui.png"
description: "Local-first mail client written in Blood (25 GitHub stars, version 1.0.4) for Gmail, Outlook, Microsoft 365, and custom IMAP/SMTP. Bring your own OAuth client, keep indexes in the OS vault, and let MCP agents draft or send with review."
keyFeatures: [
  "Written in Blood with native AppKit, Win32, and X11 hosts at version 1.0.4",
  "Gmail, Outlook, Microsoft 365, and custom IMAP/SMTP mailboxes with IMAP IDLE live updates",
  "Bring your own Google Desktop OAuth client, so no shared credentials ship with the app",
  "Mail indexes, drafts, and caches stay encrypted in your OS credential vault",
  "MCP clients such as Claude Code and Codex can send mail, with per-change approval in Settings",
  "macOS 15 or later on Apple silicon, plus Windows x64 and Linux x86-64 builds"
]
category: "Productivity"
pricing: "Free"
alternativeTo: "Superhuman"
checkItUrl: "https://github.com/DeepanshuMishraa/bloodmail"
---

[Bloodmail](https://github.com/DeepanshuMishraa/bloodmail) (25 GitHub stars, version 1.0.4) is a local-first mail and calendar client written in Blood. It connects Gmail, Outlook, Microsoft 365, and custom IMAP/SMTP mailboxes. The inbox unlocks on the first page while older mail indexes in the background. Version 1.0.4 shipped 31 December 2026 for macOS, Windows, and Linux.

## How does Bloodmail compare to Superhuman?

Superhuman sells speed and an AI writing layer behind a subscription, with mail on its servers. Bloodmail keeps the speed claim local. You bring your own Google Desktop OAuth client, so the app ships with no shared credentials. Claude Code, Codex, and other MCP clients can read mail, send mail, and change events, and Settings lets you force approval on every change. Superhuman still wins on team features and polish. Bloodmail wins when the mailbox, the OAuth client, and the index stay yours.

## Your OAuth client, your vault

First launch asks for Google, Microsoft, or another mailbox. Google setup walks through a personal Desktop OAuth client and imports its JSON. Outlook and custom mail guides cover the same ground for the other providers. Indexes, drafts, and caches stay encrypted in the OS credential vault on disk.

Switch accounts with ⌘1 through ⌘9. IMAP IDLE keeps folders current while you work. The offline demo runs with no account at all: quit the app, then launch `./tools/run-macos.sh --demo` from a source build.

## Agents with a review switch

Ask Bloodmail runs on ⌘J. Draft for me runs on ⌘D. Apple Intelligence, OpenAI, Gemini, Anthropic, and local MCP clients can connect for labels, drafts, and event handling. By default an authorized MCP client can send mail, change events, and delete messages. Turn off Settings, Agents, Run without review and the client asks before each change.

Events arrive from Gmail invitations, bookings, and dated Google Meet links. Subscriptions, deliveries, and mailing lists get their own views next to the calendar.

## Install and updates

On Apple silicon with macOS 15 or later, open the DMG and drag Bloodmail to Applications. Windows and Linux ship as zip archives. The built-in updater streams the signed package to local storage, verifies it again at restart, and swaps the app atomically. A failed launch triggers a rollback attempt.
