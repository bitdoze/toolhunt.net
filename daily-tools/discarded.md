# Discarded tools log (`daily-tools/discarded.md`)

Nine tools evaluated on 2026-12-21 (`pamba`, `argus`, `arke`, `winrust`, `edgewarn-core`, `foldicon`, `faux-pause`, `dsh-our-free-model`, and `bytebot`) failed our platform, license, or security filters and are locked as `"status": "discarded"` in `daily-tools/tracker.json`. Future discovery runs skip every slug and repository listed here automatically.

---

## Why do tools get rejected from the ToolHunt discovery queue?

We reject tools that target Windows exclusively, lock core usage behind closed SaaS paywalls, duplicate an existing free entry on [ToolHunt.net](https://toolhunt.net), harvest user session tokens, or sit archived upstream. Each rejected entry receives one of seven standardized reason codes below.

| Code | Rejection rule |
| --- | --- |
| `windows-only` | Builds only for Windows (`Win32` or `WinUI`) with no macOS, Linux, Docker, or web build. |
| `closed-saas` | Paid, closed-source marketing or growth SaaS with no self-hosted or local-first developer mode. |
| `duplicate` | Duplicates an existing tool already published on ToolHunt without a technical advantage. |
| `low-signal` | Single-purpose paid micro-utility or thin wrapper with negligible daily engineering value. |
| `security-risk` | Grey-market token/cookie scraping, account-sharing router, or botted GitHub star manipulation. |
| `archived` | Upstream GitHub repository is marked as a public archive with no maintained successor. |
| `niche-mismatch` | Specialized scientific or industrial software outside developer, macOS, AI, and homelab workflows. |

---

## Which tools were discarded during the 2026-12-21 discovery run?

Nine candidates from X, Reddit, and GitHub were rejected on 2026-12-21 after checking their target OS, source code, and repository status.

| Slug | Name | Source | URL / Repo | Reason code | Detailed mechanism and rejection note |
| --- | --- | --- | --- | --- | --- |
| `pamba` | **Pamba** | X Home (`@karolzdeb`) | https://pamba.app | `closed-saas` | Closed-source paid SaaS for automating 50 TikTok and Instagram accounts on phone farms; zero self-hosted or developer utility. |
| `argus` | **Argus** | GitHub (`topic:gpui`) | https://github.com/Ray-lea/Argus | `windows-only` | Written in Rust and GPUI (`30.3k` stars), but compiles strictly as a Windows Task Manager replacement with no macOS or Linux target. |
| `arke` | **Arke** | GitHub (`topic:gpui`) | https://github.com/Koimsurai/Arke | `windows-only` | Written in Rust and GPUI (`22.2k` stars), but targets Windows exclusively; cross-platform macOS and Windows Rust/GPUI file management is covered by `rustyfiles`. |
| `winrust` | **WinRust** | X Search (`@rustaceans_rs`) | https://github.com/Lemxy/WinRust | `windows-only` | Replaces Windows shell internals in Rust; does not run on macOS or Linux servers. |
| `edgewarn-core` | **EdgeWARN-Core** | Reddit (`r/selfhosted`) | https://old.reddit.com/r/selfhosted/comments/1yl4nco/ | `niche-mismatch` | Self-hosted severe weather radar analysis pipeline; too specialized for a developer and homelab software directory. |
| `foldicon` | **Foldicon** | Reddit (`r/macapps`) | https://old.reddit.com/r/macapps/comments/1yo2665/ | `duplicate` | Paid lifetime macOS folder-icon utility that duplicates the open-source [IconizeFolder](https://toolhunt.net/mac/iconize-folder/) entry already published on ToolHunt. |
| `faux-pause` | **Faux Pause** | Reddit (`r/macapps`) | https://old.reddit.com/r/macapps/comments/1yljt3q/ | `low-signal` | Paid single-purpose webcam freeze app for video calls; lacks developer or power-user depth. |
| `dsh-our-free-model` | **dsh-our-free-model** | GitHub (`topic:self-hosted`) | https://github.com/Ebony-Vinyl/dsh-our-free-model | `security-risk` | Grey-market router (`100.5k` botted stars) that hijacks local client login cookies across 170+ model providers. |
| `bytebot` | **Bytebot** | `tool-list.md` audit | https://github.com/bytebot-ai/bytebot | `archived` | Containerized Linux desktop agent repository is archived upstream and no longer receives security or maintenance commits. |
