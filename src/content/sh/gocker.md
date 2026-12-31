---
title: "Gocker: a Coolify and Dokploy panel that idles at 47 MB"
publishedDate: 2026-12-31
logo: "/images/sh/gocker-logo.png"
uiImage: "/images/sh/gocker-ui.png"
description: "Apache-2.0 self-hosted PaaS (368 GitHub stars) in Go that converts a Coolify, Dokploy, or Kamal server into one panel. It idled at 47 MB PSS against 354 MB for Dokploy and 649 MB for Coolify in the December 2026 test."
keyFeatures: [
  "Apache-2.0 license, free and open source, one Go binary for Linux, macOS, Windows, and FreeBSD",
  "Converts a Coolify, Dokploy, or Kamal server in place, apps and certificates included, with one-click rollback",
  "Idled at 47 MB PSS with zero containers of its own, against 354 MB for Dokploy and 649 MB for Coolify",
  "Builds apps from Git or a folder upload, with or without a Dockerfile, across nine language stacks",
  "44 catalogue apps and databases, plus your own Docker Compose files and private registry images",
  "Stores state in one SQLite file by default, with PostgreSQL as an option and daily encrypted backups"
]
category: "Platform as a Service"
pricing: "Free"
alternativeTo: "Dokploy"
checkItUrl: "https://gocker.org"
---

[Gocker](https://gocker.org) (368 GitHub stars, Apache-2.0) puts apps online from one web panel and converts Coolify, Dokploy, or Kamal servers in place. It idled at 47 MB PSS in the December test. Dokploy idled at 354 MB and Coolify at 649 MB on the same fresh machines.

## How does Gocker compare to Dokploy?

Dokploy and Coolify run their own stacks of containers beside your apps. Gocker runs as one Go binary and needs zero containers for itself. Disk after install measured 52 MB, against 2.1 GB for Dokploy and 1.8 GB for Coolify. The trade is age: Dokploy has a longer release history, and Gocker 0.7.19 shipped on 31 December 2026.

## Conversion instead of a rebuild weekend

Point Gocker at a Coolify or Dokploy address with a panel key. It reads apps, databases, variables, and addresses, then shows what it can bring across. Nothing changes on the old panel during the read. Add the old machine as a server and Gocker copies the data too. On a shared machine, one conversion moves apps, databases, data, addresses, and certificates, deletes nothing old, and rolls back in one click. Kamal 2 servers convert the same way, from their running containers, with no `deploy.yml` and no secrets read.

## Deploys without a Dockerfile

Connect GitHub once and pick a repo, or take all of them. GitLab, Gitea, Forgejo, and GitHub Enterprise work with a token or a deploy key. Submodules and Git LFS files come along. Drop a folder or a zip into the browser instead, or run `gocker create blog .`. Gocker spots Go, Node, Python, PHP, Ruby, Rust, Java, .NET, Deno, and plain HTML on its own. Your Dockerfile still works, and a `gocker.yaml` file can carry settings with the code. A version that fails to start never replaces the one serving traffic, and one click goes back.

The catalogue holds 44 ready apps and databases such as PostgreSQL, MySQL, Redis, WordPress, and n8n. Your own Compose files run too. Add a second copy of a busy app and visitors split across copies. A new version can go to a few visitors first. Idle apps stop and wake on the next visit.

## One panel for several machines

Add a server with its address and a password. Gocker needs SSH and Docker there, spreads apps with their data across machines, and can move the panel itself. A second Gocker instance can stand by and take over when its machine fails. Renting a server happens from the panel through your own cloud account at Hetzner, DigitalOcean, Amazon, Google, Azure, or nine other providers. The provider bills you direct.

Domains get free certificates with self-renewal. One name can route `shop.example.com` to one app and `shop.example.com/api` to another. A pull request gets a preview address until the request closes. The panel answers on the machine itself by default, and a built-in WireGuard tunnel lets your own devices in. Passkey sign-in, OIDC groups, per-app API keys, and role-scoped access cover the team side. Claude and other assistants can run Gocker through scoped API keys, and `gocker guide` prints one page about the tool for them.

## Full Setup Guide

For the underlying Docker patterns on a VPS, read the [Dokploy Docker Compose apps](https://www.bitdoze.com/dokploy-docker-compose-app/) walkthrough. It covers Compose stacks, SSL, and app data on one host, which maps to how Gocker places apps behind its panel.

## Install it and know the limits

Version 0.7.19 published on 31 December 2026. Release binaries weigh about 52 MB to 56 MB per platform. Container apps need Docker or Podman on the host. Without Docker, apps run direct on the machine on systems such as FreeBSD. The memory table covers idle panels with ten minutes of rest and five minutes of samples on two machines per product, so builds and traffic add load on every panel.

```sh
curl -fsSL https://github.com/boracomet/gocker/releases/latest/download/install.sh | sudo sh
```

Leave out `sudo` on your own computer and the panel runs only for you. Gocker prints an address with a one-time setup code. Everything sits in one SQLite file unless you switch it to PostgreSQL. Daily backups can encrypt copies to S3, WebDAV, or a second machine over SFTP.

## Who should run Gocker

Run Gocker if your Coolify or Dokploy box spends more RAM on the panel than on your apps. You keep the panel shape, lose the sidecar containers, and gain a conversion path that leaves the old panel untouched until you cut over.
