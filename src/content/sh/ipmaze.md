---
title: "IPMaze: self-hosted IP address management for homelabs"
publishedDate: 2026-12-23
logo: "/images/sh/ipmaze-logo.png"
uiImage: "/images/sh/ipmaze-ui.png"
description: "Self-hosted IP address manager for homelabs and small networks. One container defaults to SQLite and tracks sites, networks, hosts, switch ports, Wi-Fi, VIPs, clusters, and VPNs with a REST API."
keyFeatures: [
  "One Docker container with SQLite by default, PostgreSQL optional",
  "Address maps per network with usage, DHCP pools, and reservations",
  "Switch front panels drawn with patched ports, LAGs, and PoE",
  "Network drawings export to PNG, SVG, or Excalidraw",
  "REST API with OpenAPI docs, static tokens, and Ansible inventory",
  "Local accounts with TOTP or OIDC SSO and three workspace roles"
]
category: "Server Management"
alternativeTo: "NetBox"
checkItUrl: "https://ipmaze.net"
---

[IPMaze](https://ipmaze.net) (127 GitHub stars, AGPL-3.0) is a self-hosted IP address manager for homelabs and small networks. One Docker container defaults to SQLite and tracks sites, networks, hosts, switches, Wi-Fi, VIPs, clusters, and VPNs.

## How does IPMaze compare to NetBox?

NetBox models a datacenter-grade inventory on a heavier Python and PostgreSQL stack. IPMaze ships one container on SQLite by default, draws each switch front panel with its patched ports, and puts the next free address one click away in the network address map.

## What IPMaze records about a network

- **Address space at a glance.** Each network shows usage, DHCP pool, and gateway beside an address map. Reserve an address in one click and the map keeps it aside. The home view counts sites and address space on one screen.
- **Hosts and virtual machines.** Record physical hosts, virtual machines, and the hypervisor nodes under them. Interfaces, bonds, bridges, labels, roles, and high-availability placement sit on the same record.
- **Switches and access points.** The front panel draws the ports as built. Mark what plugs into each port, plus LAGs, PoE draw, and uplinks. Routers and access points get the same treatment.
- **Drawings of the cabling.** Build a cabling drawing per site, a logical Layer 3 view with routers and site VPNs, and a path-to-Internet trace. Print an IP sheet for the rack, or export drawings to PNG, SVG, or Excalidraw.

## Automate from the API

- **REST API with OpenAPI docs.** Generate clients from the spec, authenticate with static API tokens, and script changes from your own tooling.
- **Ansible inventory.** Export the workspace as an Ansible inventory and feed provisioning from the same records.
- **Generated ssh_config.** Print an `ssh_config` from a host label and connect by name.
- **Workspace export and import.** Move the full JSON workspace between instances, or restore from a backup under Settings, then Data.

## Run one container

Save the Compose file, create the secret, and start the stack:

```yaml
services:
  ipmaze:
    image: ghcr.io/amaze-labs/ipmaze:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:8000:8000"
    env_file: .env
    volumes:
      - ipmaze-data:/data
```

```bash
echo "SECRET_KEY=$(openssl rand -hex 32)" > .env
docker compose up -d
```

Open `http://localhost:8000` and register the first account. Registration stays open by default for this first run. Set `REGISTRATION_ENABLED=false` in `.env` and restart the stack. Local accounts support optional TOTP. OIDC single sign-on works too, with admin, manager, and viewer roles plus an audit log. The installable PWA still reads the workspace when the server goes down.

## Full Setup Guide

The Compose file above is the whole install. One container, one data volume, SQLite by default. Put port 8000 behind your reverse proxy with TLS. [BitDoze](https://www.bitdoze.com/) covers VPS and Docker hosting patterns for self-hosted services like this.

## What it costs and where it falls short

IPMaze is free and open source under AGPL-3.0 at [github.com/amaze-labs/IPMaze](https://github.com/amaze-labs/IPMaze). Maze Labs, a two-person homelab project, has built it since March 2024. At 127 stars the project stays young next to NetBox. Close registration after the first account, since the default keeps sign-up open.

## Who should install IPMaze

Install IPMaze if a spreadsheet tracks your subnet allocations and you want switch ports, hosts, and VPNs in one place with an API. Docs and screenshots live at [ipmaze.net](https://ipmaze.net).
