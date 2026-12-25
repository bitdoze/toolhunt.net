---
name: "ToolHunt"
description: "A static software catalog presented as a current developer-conference program"
colors:
  primary: "#2563eb"
  program-cobalt: "#17233c"
  program-cobalt-light: "#223252"
  program-coral: "#ff5a36"
  program-coral-hover: "#e94f2b"
  program-coral-ink: "#b83a22"
  program-yellow: "#ffd84d"
  program-paper: "#f4f7fb"
  program-ink: "#101828"
  dark-surface: "#0f172a"
  dark-page: "#020617"
  light-surface: "#ffffff"
  border-light: "#e2e8f0"
  border-dark: "#334155"
  text-muted: "#64748b"
  brand-green: "#16a34a"
  brand-purple: "#9333ea"
  brand-indigo: "#4f46e5"
  brand-pink: "#ec4899"
typography:
  display:
    fontFamily: "'Oswald Variable', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Oswald Variable', 'Arial Narrow', sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
  title:
    fontFamily: "'Oswald Variable', 'Arial Narrow', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "normal"
  body:
    fontFamily: "'Inter Variable', Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  metadata:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.025em"
  article:
    fontFamily: "'Inter Variable', Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "normal"
rounded:
  sm: "0px"
  md: "0px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  3xl: "48px"
  4xl: "64px"
  5xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.program-coral}"
    textColor: "{colors.program-cobalt}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.program-coral-hover}"
    textColor: "{colors.program-cobalt}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.program-cobalt}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  input-search:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.program-cobalt}"
    rounded: "{rounded.sm}"
    padding: "16px 48px 16px 44px"
    height: "60px"
  card-tool:
    backgroundColor: "transparent"
    textColor: "{colors.program-ink}"
    rounded: "{rounded.sm}"
    padding: "16px 0"
  badge-date:
    backgroundColor: "{colors.program-coral}"
    textColor: "{colors.program-cobalt}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
    height: "32px"
---

# Design System: ToolHunt

## Overview

**Creative North Star: "The Conference Program"**

ToolHunt reads like a current developer-conference program rather than a generic SaaS card catalog. A committed cobalt shell, condensed uppercase headlines, coral date stamps, and dense track rows make the catalog feel curated. Standard navigation, search inputs, links, and semantic lists keep the work familiar.

Cool paper grounds long scanning sessions while cobalt frames discovery. Coral marks latest items and primary actions, yellow carries emphasis and active states, and blue carries links on light grounds. Real tool logos supply the only incidental color.

**Key Characteristics:**
- **Committed cobalt shell** across the header, discovery hero, and closing band.
- **Condensed program typography** with Inter for reading and monospace only for data.
- **Fixed-column program rows** that respond to their container instead of the viewport.
- **Date-ordered latest tools** with real logos, collection labels, and direct links.
- **Square structural rules** instead of rounded card shells and pill filters.
- **One authored Program Drop entrance** with an immediate reduced-motion final state.

## Colors

The palette assigns every accent a job. Cobalt owns the shell, coral owns newness and action, yellow owns emphasis and state, and blue owns light-ground links.

### Primary
- **Program Cobalt** (`var(--th-program-cobalt)`): Header, hero, closing band, strong section rules, and text on coral or yellow.
- **Link Blue** (`var(--th-color-primary)`): Text links, underlines, and focus rings on light grounds.

### Secondary
- **Signal Coral** (`var(--th-program-coral)`): Latest date stamps and primary actions. Coral Hover handles interaction; Coral Ink preserves contrast for small text on light grounds.
- **Program Yellow** (`var(--th-program-yellow)`): Headline emphasis, active navigation, counts, keyboard focus, and selected rows on dark grounds.
- **Cobalt Raised** (`var(--th-program-cobalt-light)`): Hover surfaces, mobile-menu separators, and subtle boundaries inside the cobalt shell.

### Tertiary
- **Category Green, Purple, Indigo, and Pink** (`var(--th-color-brand-green)`, `var(--th-color-brand-purple)`, `var(--th-color-brand-indigo)`, `var(--th-color-brand-pink)`): Small collection identifiers only. Text labels always accompany color.

### Neutral
- **Cool Paper** (`var(--th-program-paper)`): Light page ground.
- **Program Ink** (`var(--th-program-ink)`): Primary text on light grounds.
- **Dark Page and Dark Surface** (`var(--th-page)` and `var(--th-surface)` in dark mode): Dark reading grounds.
- **Light Surface** (`var(--th-surface)` in light mode): Search fields and logo plates.
- **Muted Slate** (`var(--th-muted)`): Secondary text, metadata, scrollbars, and placeholders.
- **Light and Dark Borders** (`var(--th-border)`): Structural dividers.

### Named Rules
**The Color With a Job Rule.** Coral means latest or action, yellow means emphasis or state, and blue means a light-ground link. Color never carries meaning without a text label.
**The Real Logo Rule.** Real product logos supply incidental color. Decorative gradients and multicolor ornament do not belong to the system.

## Typography

**Display Font:** Oswald Variable, with Arial Narrow and sans-serif fallbacks
**Body Font:** Inter Variable, with system sans-serif fallbacks
**Label/Mono Font:** ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace

**Character:** Condensed, uppercase display type gives the catalog a program rhythm. Inter keeps descriptions and documentation quiet and readable. Monospace is reserved for dates, counts, track codes, pricing, and other tabular data. Both variable fonts are self-hosted with `font-display: swap` and unicode-range subsetting.

### Hierarchy
- **Display**: Hero and closing headlines. Large screens use three intentional lines; smaller screens fluidly preserve the same phrase order without orphaned words.
- **Headline**: Section titles and collection track names, set in uppercase Oswald with balanced wrapping.
- **Title**: Tool names in cards, search results, and latest rows. Wide rows favor one line; phone latest rows may use two. Full titles remain in the DOM and in a `title` attribute when visually truncated.
- **Body**: Descriptions, filters, and documentation prose, capped at 65–75ch for reading.
- **Label**: Dates, counts, track codes, and other compact uppercase data labels.
- **Metadata**: Collection, category, pricing, and alternative metadata in small monospace type.
- **Article**: Long-form blog reading with generous line height.

### Named Rules
**The Condensed Display Rule.** Oswald is for display and tool titles, Inter is for reading, and monospace is for data—not a decorative technical costume.
**The Intentional Line Rule.** Display line breaks are authored and measured against the actual column, not left to accidental wrapping.
**The Balanced Line Rule.** H1–H3 use `text-wrap: balance` while intentional display spans preserve phrase order.

## Layout

The container is a centered `max-w-7xl` grid with responsive horizontal padding. The header, discovery hero, and closing band are full-bleed cobalt; reading content stays on cool paper or the dark page ground.

At `lg`, the hero places headline and search on the left and five date-ordered latest rows on the right. Below `lg`, headline, search, latest rows, and catalog tracks stack in that order. Track links repack from two columns to three to five, with the final phone cell spanning the row.

Tool cards use container queries at `42rem` and `56rem`, not viewport breakpoints. Narrow related cards stack logo, title, description, and actions; wide homepage rows restore the fixed program columns. Category filters and tool rails use semantic rows and standard links rather than nested card containers.

Sections use a consistent bottom rhythm, with tighter metadata groups and larger separation between program tracks. Every tool row renders in static and full-page output; `content-visibility: auto` is not used.

### Named Rules
**The Container Before Viewport Rule.** Card columns respond to the space the card actually has, preventing related-grid overflow.
**The Static Render Rule.** Every tool remains present in static HTML, print, and full-page captures without requiring scroll-triggered rendering.

## Elevation & Depth

The system is flat by default. Depth comes from full-width cobalt bands, structural rules, tonal row backgrounds, and date stamps—not fuzzy card shadows. Card rest and card hover shadows are both `none`.

Box shadows are reserved for functional focus and selection: the search focus ring uses a four-pixel yellow alpha wash, and the selected search result uses an inset two-pixel yellow ring. Clear-button hover uses a low-alpha cobalt wash. These are state indicators, not decoration.

### Shadow Vocabulary
- **Card Rest** (`none`): Flat structural rows.
- **Card Hover** (`none`): Color and border changes carry interaction.
- **Search Focus** (`0 0 0 4px rgb(255 216 77 / 0.22)`): Visible keyboard focus on the search field.
- **Selected Result** (`inset 0 0 0 2px var(--th-program-yellow)`): Keyboard-selected search row.

### Named Rules
**The Flat Program Rule.** Do not add ambient card shadows or hard offset shadows; structure and tone carry depth.
**The Focus With Purpose Rule.** Alpha washes appear only for focus, hover, or selection and always have a visible non-color state cue.

## Shapes

Cards, buttons, inputs, navigation items, and date stamps use square corners (`0`). Fully round geometry is limited to small status dots. Structural borders are one or two pixels, with stronger two-pixel rules at the start of tool rows and section groups.

Clip-path is used only in the one-time Program Drop entrance. Reduced-motion mode removes the clip, transform, filter, and animation so the final row is immediately visible.

## Components

### Buttons
- **Shape:** Square, minimum 44px target height, 8px 16px padding.
- **Primary:** Coral background with cobalt text; hover moves to Coral Hover and lifts by one pixel.
- **Secondary:** Transparent background, cobalt border and text on light grounds; yellow hover fill.
- **Ghost:** Underlined text link with a contrasting hover color rather than a button shell.
- **Focus:** Two-pixel visible ring with offset; yellow on cobalt and dark surfaces.

### Chips & Badges
- **Style:** Square, compact monospace uppercase labels; no pill filters.
- **Date Stamp:** Coral with cobalt text; hover and keyboard focus invert to yellow.
- **Category Identifier:** Small text label or status dot paired with an explicit collection name.

### Cards / Containers
- **Corner Style:** Square with a strong top rule instead of a rounded container.
- **Background:** Transparent on the page ground; cobalt-raised or low-alpha white only for interaction.
- **Shadow Strategy:** None at rest or hover.
- **Internal Padding:** Sixteen pixels vertically, with grid gaps determined by the container query.

### Inputs / Fields
- **Style:** White field, two-pixel light border, square corners, 60px height, and high-contrast placeholder text.
- **Focus:** Yellow border plus a four-pixel alpha ring; the `/` hint uses a yellow key cap on the program hero.
- **Clear:** A 44px target with a low-alpha cobalt hover wash.
- **Results:** A single-column semantic listbox with stable option IDs, keyboard selection, empty-state recovery, and Escape/clear restoration.

### Navigation
- **Style:** Solid cobalt header with a white-backed real logo and Oswald wordmark.
- **Default / Hover:** Light slate links with cobalt-raised hover surfaces.
- **Active:** Yellow background with program-ink text and `aria-current="page"`.
- **Mobile:** Solid cobalt menu, square links, explicit expanded state, and no translucent text bleed.

### Latest Program Rows
Five date-ordered links with coral date stamps, real logos from `sm` upward, collection/category metadata, and direct tool URLs. Program Drop staggers rows once in date order; hover or keyboard focus inverts the date stamp. Reduced motion renders every row in its final state immediately.

### Tool Cards
Real logo, Oswald title, monospace metadata, description, pricing, alternative text, detail link, and optional official-site action. Container queries preserve readable title widths in related grids and fixed program columns in wide rails. External actions remain above the stretched detail link.

### Category Tracks
Track codes SH, AI, WEB, MAC, and ALT introduce standard underlined category links and a view-section action. Rows have no outer card and no pill chips; touch targets remain at least 44px high.

## Do's and Don'ts

### Do:
- **Do** maintain at least 4.5:1 contrast for body text, metadata, placeholders, and small labels in both themes.
- **Do** self-host variable fonts with swap and unicode-range subsetting.
- **Do** keep navigation, search, filters, and links as standard semantic web controls.
- **Do** preserve full tool names in the DOM and a `title` attribute when visual space requires truncation.
- **Do** use container queries for reusable cards and viewport media queries for page shells.
- **Do** render the final state immediately under `prefers-reduced-motion: reduce`.
- **Do** keep every tool row in static and full-page renders.
- **Do** deploy the static `dist/` output to Cloudflare Pages with the Node version pinned in `.nvmrc`.

### Don't:
- **Don't** use gradient text, decorative grid overlays, glass blur, or hard offset shadows.
- **Don't** add side-accent stripes, oversized pill cards, or nested card containers.
- **Don't** add eyebrow kickers or numbered markers unless the sequence itself carries information.
- **Don't** use monospace as decoration or category hues as primary-action colors.
- **Don't** use `content-visibility: auto` for tool rows; it removes content from static and full-page renders.
- **Don't** introduce Workers, SSR, or server-only runtime dependencies into this static catalog.
