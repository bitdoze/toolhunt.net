---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Homepage and site surface brief

Scope: `/` and the shared visual system used by every page; Operate mode. Developers, sysadmins, and self-hosters arrive knowing roughly what they want: search, recognise, open. Static Cloudflare Pages deploy (Node `26.15.1` via `.nvmrc`), no SSR or Workers. Preserve content, URLs, static rendering, keyboard search, filters, and reduced-motion support.

## Direction contract

THESIS: ToolHunt is a search-first app store for software. It refuses the editorial or "program" homepage and the hero-then-scroll landing page.

OWN-WORLD: Near-black neutral ground, hairline-bordered surfaces, 12px cards, 8px controls, Inter only, sentence case. Colour comes from product logos; white is the primary action; the blue of the ToolHunt mark is focus and selection. The light theme mirrors it.

STORY: The visitor searches or picks a collection, recognises a tool by logo and short name, opens it, then visits the official site or an alternative.

FIRST VIEWPORT: 64px header; centred headline; a large search field as the dominant control with its `/` key; collection switcher with counts; the first rows of recently added tools visible at 1440x900. Signature move: results open in place as a command-palette list driven by arrows and Enter.

FORM: Pinned by the user's answers, reference "Raycast Store": "Compact, polished app list where logos and search lead"; homepage job "Search". seed: none (pinned)

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
