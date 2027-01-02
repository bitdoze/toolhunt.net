---
title: "OpenBoard: local project board your agents can claim tasks on"
publishedDate: 2027-01-02
logo: "/images/mac/openboard-logo.png"
uiImage: "/images/mac/openboard-ui.png"
description: "MIT project board (2,436 GitHub stars, version 0.3.0) with a Rust core and one SQLite file. The Mac app idles at 52 MB on an M1 MacBook Air, and agents claim cards over CLI and MCP so two agents never take the same item."
keyFeatures: [
  "MIT license, free and open source, Rust core with a native Swift Mac app, version 0.3.0",
  "One SQLite file plus attachments beside it, with JSON export, import, and daily backups",
  "Work items with ids, four types, five priorities, labels, due dates, modules, and full history",
  "CLI and MCP server let agents list, add, edit, move, archive, log time, and claim items",
  "Git commit links store the full hash and exact committer timestamp on a card",
  "8.0 MB installed app, 52 MB idle memory on a MacBook Air M1 with sample data, zero accounts"
]
category: "Productivity"
pricing: "Free"
alternativeTo: "Notion"
checkItUrl: "https://github.com/igorsyrbu/openboard"
---

[OpenBoard](https://github.com/igorsyrbu/openboard) (2,436 GitHub stars, MIT, version 0.3.0) is a local-first project manager from 29 December 2026. A Rust core writes one SQLite file on your disk. The Mac app takes 8.0 MB installed. It idled at 52 MB with sample data on a MacBook Air with 16 GB of RAM. Zero accounts to make.

## How does OpenBoard compare to Notion?

Notion keeps projects in a cloud workspace with multiplayer editing. OpenBoard keeps one SQLite file on your disk. Sync runs through a bucket you own, encrypted on your device, only if you turn it on. Agents get a claim lock on each card. Two agents never take the same item.

## One board per project, keyboard first

Work items carry ids such as `WEB-12`. Four types and five priorities sort the pile. Colored labels, due dates, modules, and notes stay on every card. Rename a title in place with `⇧⌘R`. Move a card across lanes with `⌘]` and `⌘[`. Mark it done with `⌘↩`. The task panel holds Details and History, one entry for every change with its time. Projects act as spaces with Overview, Board, Modules, and Labels. Home gathers every project as Day, Week, Focus, or Cards. `⌘K` searches titles, ids, notes, labels, and modules across projects. The screenshot board holds 49 items: 21 in To Do, 4 in In Progress, 2 in In Review, and 22 in Done.

## Your data stays one file

Data lives in `~/Library/Application Support/OpenBoard/OpenBoard.sqlite`. Attachments sit beside the database and take up to 100 MB each. Export everything or one project as JSON with `⇧⌘E` or `⌥⌘E`. Import merged or replacing with `⇧⌘I`. A daily backup copies the database with its attachments. Archive a work item and it leaves the board and search, history kept. Link a local Git tree in Project Settings and enter a commit ID on a task. Git supplies the full hash and the exact committer timestamp with timezone. The card shows seven characters. `⌥⌘C` copies the full hash.

## Agents claim cards through CLI and MCP

The `openboard` command and its MCP server give Claude, Codex, or any agent the same board you see. Agents list, add, edit, move, and archive work items. They log time and claim one item at a time. Cards show which agent holds the claim. The app shows each external change within a second. Connectors extend the board from separate programs. S3 Sync moves boards between devices through your own S3-compatible bucket, encrypted on your device. Inbox File turns lines from a text file into work items.

## Install

Download `OpenBoard.dmg` from the version 0.3.0 release and drag the app into Applications. The app needs macOS 15 or later. It carries no notarization yet, so the first open needs the Open Anyway step in Privacy and Security. Updates arrive by DMG for now: download the new file and replace the app. Your data stays where it is. A 0.3.0 release at 2,436 stars will move fast. Back up the SQLite file before big jumps.
