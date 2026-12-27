---
title: "Agent Autoloop: background loop for CLI coding agents"
publishedDate: 2026-12-27
logo: "/images/sh/agent-autoloop-logo.png"
uiImage: "/images/sh/agent-autoloop-ui.png"
description: "MIT background kernel for Claude Code, Codex, and other CLI agents. Rules in rules.json dispatch work by schedule or GitHub event, the agent exits and spends 0 tokens while it waits for your answer, then resumes the same chat."
keyFeatures: [
  "MIT license, one kernel with zero runtime dependencies on macOS, Windows, and Linux",
  "Any CLI agent that takes a prompt and prints a final reply plugs in with one config line",
  "rules.json routes cron schedules and GitHub events to an agent and a working folder",
  "Zero-cost wait: the process exits during your decision and resumes the same conversation",
  "Event sourcing rebuilds state from a log, and a hop breaker stops chains past 8 hops",
  "Approval cards reach Feishu, DingTalk, WeCom, Slack, Discord, or desktop notifications"
]
category: "AI Infrastructure"
alternativeTo: "n8n"
checkItUrl: "https://github.com/KKKKhazix/agent-autoloop"
---

[Agent Autoloop](https://github.com/KKKKhazix/agent-autoloop) (7,649 GitHub stars, MIT) turns CLI coding agents into a background loop on your own machine. A deterministic kernel takes events, dispatches them by your rules, and exits the agent after each round. Nobody babysits a terminal.

## How does Agent Autoloop compare to n8n?

n8n chains apps and APIs through node wiring, plus glue code at the joints. Autoloop routes work to a CLI agent you already run, then parks the conversation at zero token cost until you answer. You write rules in JSON, not a canvas of nodes.

## How a piece of work flows

A 9:00 AM schedule, a new GitHub issue, or a production alert becomes a standard event. Your rules pick the agent and the working folder. Duplicate events for the same subject merge into one round while work sits in the queue.

The agent finishes a round and puts its result in its final message. The process exits. Sensitive steps like deleting data, stopping a service, spending money, or messaging people trigger a card instead. The card lands on Feishu, DingTalk, WeCom, Slack, Discord, or a desktop notification. Your answer resumes the original conversation and the agent finishes the job.

Work the agent handles alone skips you entirely. It finishes outright, or it books a follow-up check 30 minutes later and wakes itself up.

## The kernel rules underneath

Event sourcing logs every step, so a crash rebuilds state from the log with no migrations. Code and data stay split: issue text never enters prompts and never alters the working directory or access rights. A hop breaker stops agent chains past 8 hops before quota burns away.

Each side swaps as a plugin. Event sources, agents, notification channels, and the code delivery pipeline (review, checks, merge, deploy, verify live) all plug into the center. Connect a new agent with one config line. No SDK to adopt, no agent source to fork.

## Full Setup Guide

Install on macOS or Linux with one command. You need Node 24 or newer, Git, curl, and a CLI agent already signed in on the machine.

```bash
curl -fsSL https://raw.githubusercontent.com/KKKKhazix/agent-autoloop/main/install.sh | sh
agent-autoloop try
```

The `try` run sends one test event through your rules. The agent answers with a question, exits, and waits. Pick an option in the terminal, or answer from a non-interactive shell with `agent-autoloop answer 1 2`. Then run `agent-autoloop status` and watch the same conversation resume. Status also totals rounds, tokens, and cost for today and the past 7 days.

Daily work runs from `~/.agent-autoloop/rules.json`. One rule states the trigger, the agent, and the folder:

```json
{
  "name": "Morning brief",
  "when": { "cron": "0 9 * * *" },
  "to": "codex",
  "cwd": "~/notes",
  "prompt": "Summarize yesterday's notes and commits into today's brief."
}
```

Swap the cron trigger for a GitHub source with `issues.opened`, set `parallel` to 3, and each new issue lands on Codex in your repo folder. The installer and `agent-autoloop update` both pull the newest release that passed every check. [BitDoze](https://www.bitdoze.com/) covers always-on small servers and Docker hosting patterns for services like this.

## What it costs and where it falls short

Autoloop is free and open source under MIT. It runs on one machine with no cloud server and no inbound ports to open. CLI output and default notification strings still ship in Chinese, with the English README translating its sample output. You still fund the agents behind it, Claude Code or Codex subscriptions included. A dead laptop pauses every loop on it.

## Who should run Agent Autoloop

Run Agent Autoloop if your CLI agents stop the moment you close the terminal lid. Rules pick up the work, cards bring you only the calls that need a human, and the meter stops while you think.
