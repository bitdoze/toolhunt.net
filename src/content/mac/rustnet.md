---
title: "RustNet: see which apps talk to the internet from your terminal"
publishedDate: 2026-12-24
logo: "/images/mac/rustnet-logo.png"
uiImage: "/images/mac/rustnet-ui.png"
description: "Rust network monitor for the terminal that ties every live TCP, UDP, and QUIC connection to the process behind it. It inspects TLS, DNS, SSH, and HTTP passively on macOS, Linux, Windows, and FreeBSD with no telemetry."
keyFeatures: [
  "Ratatui TUI with live connections, activity, graph, and health views",
  "Process attribution via eBPF on Linux, PKTAP on macOS, ETW on Windows",
  "Passive inspection of TLS SNI, DNS, SSH, HTTP, QUIC, MySQL, and Redis",
  "Health view flags failed handshakes, resets, zero-window stalls, and DNS failures",
  "Headless mode streams versioned JSON and JSONL deltas for scripts",
  "Drops capture privileges after start and sandboxes with Landlock or Seatbelt"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://github.com/domcyrus/rustnet"
---

[RustNet](https://github.com/domcyrus/rustnet) (5,926 GitHub stars, Apache-2.0) is a terminal network monitor written in Rust. It matches live TCP, UDP, and QUIC connections to the process that opened them, then inspects the protocols inside without sending a single probe packet.

## How does RustNet compare to Wireshark and lsof?

lsof lists sockets with no protocol detail. Wireshark decodes packets but leaves process attribution to you. RustNet sits between the two. One TUI keys each connection to a process and container, then unfolds the TLS, DNS, SSH, or HTTP traffic inside it.

## What RustNet shows on a live connection

- **Process and container attribution.** Linux uses eBPF at fentry, fexit, and kprobe points. macOS uses PKTAP. Windows uses ETW and IP Helper. FreeBSD uses sockstat. Docker, Podman, LXC, and Kubernetes pods map to connections with no daemon socket queries.
- **Protocol inspection in place.** Select a connection and read HTTP requests, TLS SNI and ALPN, QUIC, DNS answers, SSH banners, MySQL and Redis frames, WireGuard and OpenVPN sessions, MQTT topics, and VLAN tags. Nothing leaves the machine.
- **Filters you type as you watch.** Queries accept `process:`, `sni:`, `port:`, `state:`, and `container:` keys, plus `/regex/` searches. Narrowing live keeps a busy host readable.
- **Health checks per host.** The Health & Host view collects failed TCP handshakes, resets, zero-window stalls, DNS failures and timeouts, plaintext HTTP 4xx and 5xx answers, and legacy cleartext protocols.

## Run it over SSH and script the output

RustNet puts no packets on the wire. It captures passively, drops root and capture capabilities after startup, and applies Landlock on Linux or Seatbelt on macOS. Headless mode streams versioned JSON and JSONL deltas, so a cron job or a metrics exporter can consume the same data with lower privileges. Wireshark exports cover the packet-level follow-up when a flow needs full dissection.

Install the CLI from crates.io or a GitHub release binary:

```bash
cargo install rustnet-monitor
```

## What it costs and where it falls short

RustNet is free and open source under Apache-2.0 at [github.com/domcyrus/rustnet](https://github.com/domcyrus/rustnet). It starts with capture privileges on macOS through PKTAP, then drops them. The screenshot above uses demo traffic at mirror.demo.test, so live hosts show your own process names and addresses instead.

## Who should install RustNet

Install RustNet if you debug stuck connections on a Mac or a server and want the process name beside the remote address. Container hosts gain the most, since each flow already carries its container or pod label.
