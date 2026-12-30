---
title: "Tailguard: every VPN on your Mac, on at the same time"
publishedDate: 2026-12-30
logo: "/images/mac/tailguard-logo.png"
uiImage: "/images/mac/tailguard-ui.png"
description: "Swift menu bar app (MIT, 111 GitHub stars) that runs WireGuard, Tailscale, and one Cisco, GlobalProtect, or Fortinet VPN at once on macOS 14 and later. A helper daemon routes each traffic class to its own tunnel."
keyFeatures: [
  "MIT license, free and open source in Swift for macOS 14 and later on Apple silicon",
  "WireGuard, Tailscale, and one other VPN stay connected at the same time from one menu bar panel",
  "A background helper sends tailnet addresses to Tailscale, work addresses to their VPN, and the rest to WireGuard or an exit node",
  "Privacy mode blocks internet traffic when WireGuard and the exit node both go down, while the local network stays reachable",
  "Bundles unmodified Tailscale, openconnect, and wireguard-go programs to carry each tunnel",
  "Installs with brew install --cask JosTheDude/tap/tailguard"
]
category: "Utilities"
pricing: "Free"
checkItUrl: "https://github.com/JosTheDude/tailguard"
---

[Tailguard](https://github.com/JosTheDude/tailguard) (111 GitHub stars, MIT) runs WireGuard, Tailscale, and one work VPN at once on macOS 14 and later. One menu bar panel holds all three toggles. A helper daemon does the routing behind it.

## How does Tailguard compare to opening each VPN app yourself?

Stock VPN apps fight over the default route. Turn one on and another tunnel loses its traffic. Tailguard splits traffic by destination instead: tailnet addresses go to Tailscale, your school or work ranges go to their VPN, and everything else leaves through WireGuard or a Tailscale exit node. Each tunnel carries only its own traffic, so all three stay up together.

## The panel and the helper

The panel you see is only controls. A small helper runs in the background, starts each connection, and tells macOS which traffic goes where. It bundles the official Tailscale and openconnect programs plus wireguard-go, unmodified. Your saved network settings never change. Quit Tailguard and every connection turns off. Crash the app and the connections plus any traffic block stay up.

The icon reports five states: Connected, Partly connected, Connecting, Blocked, and Off. Tailguard checks that each connection really works before it claims the green state.

## Privacy mode and exit nodes

Turn on privacy mode in Settings and the Mac blocks internet traffic whenever neither WireGuard nor an exit node is working. Tailnet devices, the work VPN, and (by default) your local network stay reachable. Hotel sign-in pages cannot load while the block is on, so you turn privacy mode off, sign in to the captive portal, then turn it back on.

An exit node takes the WireGuard slot. Pick a home device in the Exit node menu and your public traffic leaves through it instead. Privacy mode covers both cases. Local traffic keeps working either way.

## Work VPNs, tailnets, and saved servers

One special VPN runs at a time next to WireGuard and Tailscale. Tailguard supports Cisco Secure Client, plus GlobalProtect and Fortinet SSL VPN in beta. Fortinet IPsec does not work. Sign-in happens on the server page or with a password and a second code. Saved servers can keep their name and password in your Keychain, so only the Duo prompt remains. The server list lives in `~/Library/Application Support/Tailguard/presets.json` with no passwords inside, so you can hand the file to a coworker or edit it by hand.

Several tailnets at once sits in beta. Log in to each tailnet under its own login, choose one as the main tailnet, and only the main one can offer an exit node or admin-only MagicDNS names. A duplicate device address resolves to the main tailnet. Headscale servers work through Settings, Tailscale.

## What it costs and where it falls short

Tailguard is free under MIT. The Mac build is not notarized, so a direct download needs the Open Anyway step in System Settings. Homebrew casks dodge that step. Only one real Cisco server with web sign-in has been tried so far. GlobalProtect, Fortinet, and Cisco password sign-in ran against stand-in servers in testing. Tailguard cannot carry VPNs that take all traffic or need IPv6, Cisco servers on a custom port, or Cisco servers that check your device. Treat the work VPN half as early software and keep your old app installed until your server proves itself.

## Install it

You need Apple silicon and macOS 14 or later:

```bash
brew install --cask JosTheDude/tap/tailguard
```

Open Tailguard, quit the other VPN apps, choose Install Helper from the shield menu, then import your WireGuard `.conf` file and sign in to Tailscale. A beta cask tracks pre-releases:

```bash
brew install --cask JosTheDude/tap/tailguard@beta
```

## Who should install Tailguard

Install Tailguard if your Mac has to hold a personal WireGuard tunnel, your tailnet, and a school or work VPN at the same time. You get one panel, one routing rule set, and a privacy mode that fails closed when the tunnel drops.
