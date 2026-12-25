---
name: "ToolHunt"
description: "A search-first app store for self-hosted apps, Mac software and online tools"
colors:
  page: "#08090a"
  surface: "#0f1012"
  raised: "#191a1e"
  line: "rgb(255 255 255 / 0.09)"
  line-strong: "rgb(255 255 255 / 0.19)"
  fg: "#f4f4f5"
  soft: "#c6c8ce"
  muted: "#969aa3"
  accent: "#82adff"
  action: "#ececee"
  on-action: "#0b0c0e"
  page-light: "#f7f7f8"
  surface-light: "#ffffff"
  raised-light: "#efeff1"
  line-light: "rgb(17 18 20 / 0.1)"
  line-strong-light: "rgb(17 18 20 / 0.2)"
  fg-light: "#141518"
  soft-light: "#3d4047"
  muted-light: "#5f636b"
  accent-light: "#1d5bd8"
  action-light: "#16171a"
  on-action-light: "#ffffff"
  logo-tile-light: "#f4f4f5"
  logo-tile-dark: "#1c1d21"
typography:
  display:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  section:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
  title:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.33
  body:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  card-body:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
rounded:
  chip: "6px"
  control: "8px"
  card: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "40px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.control}"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.control}"
    height: "44px"
  input-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.card}"
    height: "60px"
  card-tool:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.card}"
    padding: "16px"
  chip:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.soft}"
    rounded: "{rounded.chip}"
---

# Design System: ToolHunt

## Overview

**Creative North Star: "The App Store for Your Stack"**

People arrive knowing roughly what they want. They search, recognise a logo and a short name, and open it. The reference for craft is the Raycast Store: quiet neutral surfaces, compact rows and cards, and search as the largest control.

**Key Characteristics:**
- Search first: on the homepage the field is in the first screen and results open in place.
- Product logos supply the colour. The interface stays neutral.
- Lists lead with the short name; the tagline and description follow.
- Dark by default, with a matching light theme behind the header toggle.

## Colors

Tokens live in `src/styles/global.css` as `--th-*` variables and are exposed to Tailwind as `bg-page`, `bg-surface`, `bg-raised`, `border-line`, `text-fg`, `text-soft`, `text-muted`, `text-accent`, `bg-tint` and `bg-action`. The `-light` entries above are the values of the same tokens in the light theme.

- **Neutrals** (`page`, `surface`, `raised`, `line`): ground, cards, hover and hairlines.
- **Text** (`fg`, `soft`, `muted`): names, reading copy, metadata.
- **Accent** (`accent`, `tint`): the blue of the ToolHunt mark, for focus, links in text and the selected search result.
- **Action** (`action`): the single primary button on a view is near-white on dark, near-black on light.

**The Logo Colour Rule.** Don't add category hues or decorative colour. If a screen needs colour, it comes from the tools.

## Typography

Inter Variable only, self-hosted. Sentence case everywhere. No condensed, uppercase or monospace display type; monospace is for code blocks.

## Layout

A `max-w-6xl` container (`.th-container`). Tool grids are one column on phones, two from `sm`, three from `lg` (listing pages with a filter sidebar: three from `xl`). Listing pages put title, then search, then filters beside results; on phones the filters collapse behind a button. Detail pages pair the screenshot and article with a 17rem sidebar of key features and facts. Sections are 56px apart.

## Elevation & Depth

No shadows. Depth is one step of surface tone plus a 1px line. The header is translucent with a backdrop blur because content scrolls under it. The only glow is a faint accent wash behind the homepage search.

## Shapes

6px chips, 8px controls, 12px cards and the search field. Logo tiles use a radius of 24% of their size.

## Components

- **Tool card** (`ToolCard.astro`): logo, short name, collection and category, two lines of description, pricing and alternative chips. The whole card links to the tool; the arrow button goes to the official site.
- **Logo tile** (`ToolLogo.astro`, `src/lib/logo.ts`): each logo is measured at build time. Opaque logos fill the tile; dark artwork gets a light tile and light artwork a dark one, so every logo reads in both themes.
- **Titles** (`src/lib/title.ts`): `Name - Tagline` and `Name: tagline` split so the name leads. Keep writing content titles in that form.
- **Search palette** (`SearchBar.astro`, `global-search.js`): `/` or Cmd/Ctrl+K focuses, arrows move, Enter opens, Escape clears. Selected row uses `tint`.
- **Buttons:** `.th-btn` with `-primary` or `-secondary`; `.th-icon-btn` for icon-only; `.th-pill` for navigational chips; `.th-chip` for labels.
- **Prose:** `prose th-prose`. Embedded tool cards inside prose sit in `not-prose`.

## Do's and Don'ts

### Do:
- **Do** keep search as the most prominent control on the homepage.
- **Do** use `ToolLogo` for any logo and `ToolCard` for any tool in a grid.
- **Do** keep targets at 44px on touch and visible focus rings.
- **Do** keep every tool row in the static HTML.

### Don't:
- **Don't** use coloured header or hero bands, large condensed headlines or date stamps.
- **Don't** add eyebrow labels above headings.
- **Don't** add gradient text, card shadows or side-accent stripes.
- **Don't** introduce Workers, SSR or server-only runtime dependencies.
