---
title: "Relay: native macOS API client with a local MCP server"
publishedDate: 2026-12-24
logo: "/images/mac/relay-logo.png"
uiImage: "/images/mac/relay-ui.png"
description: "Native SwiftUI API client for macOS that sends REST, GraphQL, SSE, and WebSocket requests with Keychain-backed secrets. Workspaces save as flat files for git, and a local MCP server plus agent sidebar connect your own AI provider."
keyFeatures: [
  "Native Swift and SwiftUI client for REST, GraphQL, SSE, and WebSocket",
  "Auth presets for OAuth, Digest, JWT, Bearer, and common formats",
  "Secret variables encrypted locally with keys in the macOS Keychain",
  "Workspaces as flat files that sync through your own git repo",
  "OpenAPI 3 import plus Postman and Bruno OpenCollection exchange",
  "Local MCP server and agent sidebar with a bring your own provider"
]
category: "Development"
pricing: "Free"
checkItUrl: "https://relayhttp.com"
---

[Relay](https://relayhttp.com) (49 GitHub stars, MIT) is a native macOS API client written in Swift and SwiftUI. It sends REST, GraphQL, SSE, and WebSocket traffic from flat-file workspaces you can sync through git, with secrets encrypted on disk and keys held in the Keychain.

## How does Relay compare to Postman and Bruno?

Postman centers on a cloud workspace and paid plans. Bruno stores requests as plain files and stops at a lean desktop client. Relay keeps the flat-file model, adds a local MCP server and agent sidebar for your own provider, and runs as a native SwiftUI app with no account.

## Send requests with environments and secrets

- **Four protocols in one composer.** Build HTTP and GraphQL calls, open SSE streams, and hold bidirectional WebSocket sessions from the same window. Responses land with headers, timing, and a pretty-printed body beside the raw view.
- **Auth presets.** OAuth, Digest, JWT, and Bearer formats sit ready-made. Environments swap base URLs and variables per workspace without touching saved requests.
- **Secrets in the Keychain.** Secret variables stay encrypted at rest. The decryption key lives in the macOS Keychain, so a synced workspace folder carries no readable credentials.
- **Scripts, tests, and timelines.** Run pre-request scripts and assertions in the app. A timeline pane breaks each call into phases, and test results report inline beside the response.

## Import, sync, and hand the workspace to an agent

- **Import your existing collections.** OpenAPI 3 specs import straight in. Postman collections and Bruno OpenCollection files move both directions, so a Bruno repo converts without a rewrite.
- **Git is the sync layer.** Workspaces save as flat files. Commit the folder and every machine pulls the same requests, environments, and variables.
- **MCP server and agent sidebar.** Agents call Relay through a local MCP server. The sidebar connects the provider you choose with your own API key, so request building stays inside the app.

Build it from source with Xcode 26 on macOS 26:

```bash
xcodebuild -project Relay.xcodeproj -scheme Relay -configuration Debug \
  -destination platform=macOS -derivedDataPath build/DerivedData \
  CODE_SIGNING_ALLOWED=NO build
```

## What it costs and where it falls short

Relay is free and open source under MIT at [github.com/Triplane/Relay](https://github.com/Triplane/Relay). It needs macOS 26 or later, which leaves older Macs on Postman or Bruno for now. The repo opened in December 2026 and holds 49 stars. Expect rough edges while the interface settles.

## Who should install Relay

Install Relay if you test APIs on a current Mac and want Postman-grade requests in a native app with git-synced files. Agent workflows gain a local MCP endpoint instead of a cloud connector.
