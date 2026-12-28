# Discarded tools log (`daily-tools/discarded.md`)

Thirty-six tools failed our platform, license, or security filters and are locked as `"status": "discarded"` in `daily-tools/tracker.json`. Fourteen came from the 2026-12-21 runs. Three came from the 2026-12-22 run (`murmur`, `jillcli`, and `huhdept-winrust`). Two came from the 2026-12-23 run (`rexplugins` and `cli-kit`). Two came from the first 2026-12-24 run (`arego` and `all-uncensored-ai`). Four came from the second 2026-12-24 run (`conductor`, `larecomp`, `rustyrar`, and `pectin`). Two came from the 2026-12-25 run (`mona` and `maxq`). Three came from the 2026-12-26 run (`hermes-ipa`, `scrollio`, and `torque`). Three came from the 2026-12-27 run (`smooth`, `nx2apple`, and `status-trio`). Three came from the 2026-12-28 run (`turbo-fieldfare`, `sill`, and `shell-rs`). `trychop` was discarded earlier on 2026-12-25 for the parked `trychop.com` domain, then reinstated and published the same day when Dragos supplied the live `trychop.dev` product site. Future discovery runs skip every slug and repository listed here automatically.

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

Fourteen candidates from X, Reddit, and GitHub were rejected on 2026-12-21 after checking their target OS, source code, and repository status. The last five rows came from the afternoon run. Three rows from the 2026-12-22 run follow, two rows from the 2026-12-23 run follow, and two rows from the 2026-12-24 run close the table.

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
| `orbit` | **Orbit** | X Search (`@geekbb`) | https://github.com/Yasine8710/orbit | `windows-only` | Rust AI helper that sits at your cursor on Windows over WebView2. No macOS or Linux build exists. |
| `nekodrop` | **Nekodrop** | GitHub (`topic:gpui`) | https://github.com/zheznanohana/nekodrop | `windows-only` | Receives AirDrop files on a Windows laptop through its Wi-Fi card. The host OS is Windows, so ToolHunt macOS and Linux readers cannot run it. |
| `tenken` | **PeakOSS Tenken** | X Home (`@peaklabs_dev`) | https://github.com/peakoss/tenken | `niche-mismatch` | Go security and architecture linter built for Laravel shops, with plain Go support still coming. The audience sits outside ToolHunt developer, macOS, and homelab niches. |
| `limen` | **Limen** | X Search (`@_overment`) | https://github.com/overment/limen | `low-signal` | Personal setup repo where an agent manages GitHub and Linear and triggers pi agents. A config dump for one workstation, not a distributable tool. |
| `notesy` | **Notesy** | Reddit (`r/macapps`) | https://old.reddit.com/r/macapps/top/?sort=top&t=week | `low-signal` | Yet another notes app post at 95 points. The thread gives no repo, homepage, or mechanism to evaluate. |
| `murmur` | **Murmur** | X Home (`@dipxsyy`) | https://murmur.dipxsy.app | `low-signal` | Paid $5.99 lifetime animated gradient and shader maker where an agent picks wallpapers over MCP. Single-purpose micro-utility with no developer workflow. |
| `jillcli` | **jillcli** | X Search (`@slash1sol`) | https://github.com/openai/jillcli | `low-signal` | OpenAI demo that wrote a full JavaScript engine in safe Rust (375k lines from 88 messages). Novelty build, not an installable developer tool. |
| `huhdept-winrust` | **WinRust (HuhDept)** | X Search (`@rustaceans_rs`) | https://github.com/HuhDept/WinRust | `windows-only` | Windows shell replacement in Rust (taskbar, file manager, NTFS search) shipped as one installer exe. No macOS or Linux build; same discard class as `winrust`. |
| `rexplugins` | **Rex Plugins Directory** | X Bookmarks (`@b4b4r07`) | https://rexplugins.dev/ | `low-signal` | Directory site listing 50+ public GitHub repos carrying the `rex-plugin` topic. A browsable index of third-party plugins, with no installable binary or mechanism of its own. |
| `cli-kit` | **CLI Kit** | X Search (`@benjix`) | https://github.com/benjilx/cli-kit | `low-signal` | Component library with 24 loading states and 23 spinners for Python, Node, and terminal apps. A thin wrapper class with no agent, macOS, or homelab workflow depth. |
| `arego` | **Arego** | X Bookmarks (`@lassejlv`) | https://x.com/lassejlv/status/2135072821395042676 | `low-signal` | Rust on Rune design canvas with a local MCP server and pure HTML and CSS on the GPU, per the bookmark post. No public repo or installable build surfaced under the account in the 2026-12-23 or 2026-12-24 bookmark checks. Nothing to install, evaluate, or screenshot. |
| `all-uncensored-ai` | **all-uncensored-ai** | GitHub (`topic:self-hosted`) | https://github.com/51bodila/all-uncensored-ai | `low-signal` | One command script (`8.5k` stars, MIT) reads GPU, RAM, and disk, picks an Ollama model from ranked lists, then installs and tunes it. A model picker wrapper for consumer chat installs, with no agent harness, macOS app, or homelab service to run. |
| `conductor` | **Conductor** | X Home (`@charlieholtz`) | https://conductor.build | `closed-saas` | Cloud agent fleets on Firecracker microVM workspaces with a mobile app. The site lists bring your own subscription keys and no public source repo or free local mode for ToolHunt readers to install. |
| `larecomp` | **LARecomp** | X Search (`@mzzvxm`) | https://github.com/mzzvxm/LARecomp | `niche-mismatch` | Static recompilation of Midnight Club: Los Angeles for Windows and Linux in C++ (`622` stars, `GPL-3.0`). A game port outside developer, macOS, and homelab workflows. |
| `rustyrar` | **RustyRAR** | X Search (`@ElsiomX`) | https://github.com/Sujalx77/Rustyrar | `windows-only` | Rust WinRAR alternative for Windows and Linux in the source post. No macOS build exists, so macOS readers cannot run it. |
| `pectin` | **Pectin** | X Search (`@maccosmo`) | https://github.com/Cosmo/pectin | `niche-mismatch` | macOS booted directly on a Raspberry Pi, reaching 120 fps in the demo video. A platform porting project with no installable desktop tool for ToolHunt. |
| `mona` | **Mona** | X Search Live (`@himself65`) | https://github.com/himself65/Mona | `low-signal` | macOS version of a cat cursor app that meows on volume change and other actions. A single purpose personality utility with no developer, agent, or homelab workflow. |
| `maxq` | **MaxQ** | X Search Live (`@maxloffgren`) | https://x.com/maxloffgren | `low-signal` | Post pitched a Rust database for agent traces at 1 byte per token with 1 ms warm keyword search over S3. No public repo surfaced under MaxQ in GitHub search during the 2026-12-25 check, so nothing exists to install or screenshot. |
| `hermes-ipa` | **Hermes (IPA decryptor)** | X Search Live (`@rn4jd`) | https://github.com/majd/hermes | `security-risk` | CLI decrypts licensed IPA app packages on macOS, Linux, and Windows. A circumvention utility with no developer, agent, or homelab workflow for ToolHunt readers. |
| `scrollio` | **Scrollio** | Reddit (`r/macapps`) | https://old.reddit.com/r/macapps/top/?sort=top&t=week | `low-signal` | Free macOS mouse scrolling app the poster built on top of Mos, at 143 points in the weekly top. A single purpose micro utility with no engineering depth. |
| `torque` | **Torque** | X Home (`@ryanvogel`) | https://x.com/ryanvogel | `low-signal` | Post pitches an engine that lets agents create motion keyframes, with a 9 second demo video. No public repo surfaced in the post or the account check, so nothing exists to install or screenshot. |
| `smooth` | **Smooth** | X Search 1 Top (`@vexkern`) | https://github.com/fursonek/smooth | `windows-only` | Rust shell for Windows 11 only (6,854 stars, GPL-3.0): taskbar, Start menu, Alt+Tab, and quick settings in one exe. No macOS, Linux, or Docker build exists for ToolHunt readers. |
| `nx2apple` | **NX2Apple** | GitHub (`language:Swift`) | https://github.com/LNPANDY/NX2Apple | `niche-mismatch` | macOS and Windows builder (11,040 stars, MIT) that packages Switch games for iPhone and iPad on a bring-your-own-game basis. Game sideloading sits outside developer, macOS utility, and homelab workflows. |
| `status-trio` | **Status Trio** | GitHub (`language:Swift`) | https://github.com/lingyired/status-trio | `low-signal` | Swift menu bar app (2,578 stars, Apache-2.0) that merges Wi-Fi, battery, and volume into one status icon. A single purpose micro utility with negligible daily engineering value. |
| `turbo-fieldfare` | **Turbo Fieldfare** | GitHub (`language:Swift`) | https://github.com/drumih/turbo-fieldfare | `niche-mismatch` | Swift runtime (7,510 stars, Apache-2.0) runs Gemma 4 26B-A4B inference in about 2 GB of RAM on M-series Macs. An inference engine with no desktop workflow for ToolHunt readers. |
| `sill` | **Sill** | GitHub (`language:Swift`) | https://github.com/Saffsanity/sill | `low-signal` | Swift app (5,676 stars, Apache-2.0) streams any Mac window live to iPhone or iPad with touch and Apple Pencil input. A single purpose companion viewer with no developer or homelab workflow. |
| `shell-rs` | **Shell.rs** | GitHub (`language:Rust terminal`) | https://github.com/since2006/shell-rs | `duplicate` | Rust and GPUI SSH client (1,002 stars, GPL-3.0) with host manager, terminal, SFTP, and port forwarding. Detour, published 2026-12-27, covers the same SSH, SFTP, and tunnel class on macOS with encrypted Git sync. |
