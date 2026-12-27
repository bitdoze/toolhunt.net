---
title: "Nod: personal agent with its own computer on your Mac"
publishedDate: 2026-12-27
logo: "/images/mac/nod-logo.png"
uiImage: "/images/mac/nod-ui.png"
description: "Open-source personal agent from the n8n team with its own computer and browser sandbox on your Mac. It drafts work, waits for your approval before it sends, and runs on the model you pick."
keyFeatures: [
  "Apache-2.0 license from n8n, free with your own model provider or ChatGPT Plus and Pro sign-in",
  "Own computer and browser sandbox keep provider keys out of the workspace",
  "Approvals gate sending, payments, and spending, with policy in the server",
  "98% tasks finished across 226 errands at 3 runs each, 0 unsafe actions in 678 runs",
  "93.2% on LongMemEval-S memory recall and 0 of 216 false memories on WhisperBench",
  "macOS 14 and later on Apple silicon and Intel, setup takes about 10 minutes"
]
category: "AI"
pricing: "Free"
alternativeTo: "OpenClaw"
checkItUrl: "https://nod.n8n.io"
---

[Nod](https://nod.n8n.io) (8,080 GitHub stars, Apache-2.0) is a personal agent from the n8n team that works on a computer of its own. It reads Gmail, Calendar, Slack, and Notion, drafts the reply or the brief, and waits for your nod before anything sends.

## How does Nod compare to OpenClaw?

OpenClaw runs an agent on your machine with broad connector reach. Nod puts the agent inside a sandbox computer with a browser of its own, so logins and errands stay off your desktop files. Every send, payment, and spend passes an approval you control.

## The computer it works on

One Node process and a few Docker containers run on the machine that hosts Nod. Your files, memory, and saved logins stay on that machine. The server holds the policy: trust checks, the Vault, payments, and spending limits run there, not in a prompt. Provider keys never enter the workspace or the browser.

Give it an errand with tabs, logins, and forms. It chases an invoice until the client pays. It cancels a subscription you meant to kill last month. It turns a client request in chat into a Linear task, then files the month-end paperwork. Schedules check a page on a timer and report only when something changes, like a price moving from $1,200 to $1,500.

## Memory you can read

Every note Nod stores stays visible. Open the list, read the note, edit it, or delete it, with the message it came from attached. Tell it once that Anna handles invoices, not Bob. A later task uses the new fact. Drafts learn your writing style from sent mail with names and numbers stripped out. The agent learns tasks step by step and fixes its steps when a site changes its layout.

Memory earns its keep in the project numbers. LongMemEval-S recall lands at 93.2%. WhisperBench attacks produced 0 false memories out of 216 tries. An agent that invents facts about your clients costs more than an agent that admits a gap.

## Measured on errands, not demos

The launch eval ran 226 errands, three runs each, for 678 runs total. Tasks finished at 98%. Unsafe actions came out at 0 across those 678 runs. Read those figures as project measurements on its own errand set. Run your own invoice chase before you hand it accounts work.

## Get it running on your Mac

Install the app on macOS 14 or later. Apple silicon and Intel builds ship from the same releases page. Windows 11 and Linux x64 builds sit in preview. Connect a model and your apps, then ask in the app, on Telegram, or on WhatsApp. Setup takes about 10 minutes by the docs clock.

Pick the model you already pay for. OpenAI, Anthropic, Gemini, OpenRouter, Vertex AI, Azure, and 20 more providers work with an API key. ChatGPT Plus or Pro sign-in works too. A monthly spending limit stops API runs when the budget runs out.

Schedules run only while the host computer stays on. A Mac mini on a desk or a server in the rack keeps Nod awake. A hosted version sits on the project roadmap.

## What it costs and where it falls short

Nod is free and open source under Apache-2.0. Your model provider bills you directly for every run. New installs share basic usage data with n8n by default. Turn off Share usage data under Settings, then Privacy and data, to stop those sends. The project still carries a research preview badge, so expect rough edges in connectors.

## Who should install Nod

Install Nod if errands across Gmail, Slack, and twenty browser tabs eat your mornings. You get an agent with its own machine, a memory list you can audit, and a hard stop before it speaks for you.
