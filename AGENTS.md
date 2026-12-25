# ToolHunt Content Agent Notes

How to add and maintain content entries so updates stay consistent.

## Stack quick facts

- Astro 7 + Content Layer (`src/content.config.ts`)
- Static site; catalog filtering/search is client-side
- Shared helpers: `src/lib/content.ts`
- Category taxonomy: `src/data/categories.ts` (schemas enforce allowed values)
- Image component: `src/components/ToolImage.astro`
- Detail pages use `entry.id` and `render(entry)`
- Dynamic OG cards: `/og/{collection}/{id}.svg`
- Blog RSS: `/rss.xml`
- Alternatives SEO pages: `/alternatives/to/{slug}/`
- LLM catalog: `/llms.txt`

## Collections and paths

| Collection | Content | Assets | URL |
| --- | --- | --- | --- |
| `sh` | `src/content/sh/*.md` | `public/images/sh/*` | `/sh/{id}/` |
| `tools` | `src/content/tools/*.md` | `public/images/tools/*` | `/tools/{id}/` |
| `mac` | `src/content/mac/*.md` | `public/images/mac/*` | `/mac/{id}/` |
| `alternatives` | `src/content/alternatives/*.md` | `public/images/alternatives/*` | `/alternatives/{id}/` |
| `blog` | `src/content/blog/*.{md,mdx}` | `public/images/blog/*` | `/blog/{id}/` |

Cross-collection pages:

| Page | Source | URL |
| --- | --- | --- |
|AI tools|tools with category `AI`, `AI Development`, `AI Infrastructure`, etc.|`/ai/`|
|Latest tools|all collections sorted by `publishedDate` descending|`/latest/`|

## Scaffold a new entry

```bash
npm run new:sh -- my-tool --title "My Tool" --category "Automation"
npm run new:mac -- my-app --title "My App" --category "Utilities"
npm run new:tools -- my-online-tool
npm run new:entry -- alternatives my-alt --category "No-Code"
npm run new:entry -- blog my-post
```

This creates the content file and placeholder logo/UI images (except blog).

## Required frontmatter

### Self-hosted (`sh`)

- `title`, `publishedDate`, `logo`, `uiImage`, `description`, `keyFeatures`, `category`, `alternativeTo`, `checkItUrl`
- Optional: `youtubeId`
- `category` must be one of `SH_CATEGORIES` in `src/data/categories.ts`
- Body should include `## Full Setup Guide` with a `bitdoze.com` link

### Online tools (`tools`)

- Same base fields as `sh` without `alternativeTo`
- `category` from `TOOL_CATEGORIES`

### Mac apps (`mac`)

- Base fields + `pricing` (`Free` | `Paid` | `Freemium`) + `checkItUrl`
- Optional: `alternativeTo`
- `category` from `MAC_CATEGORIES`

### Alternatives (`alternatives`)

- Base fields + optional `alternativeTo`
- `category` from `ALTERNATIVES_CATEGORIES`

### Blog (`blog`)

- `title`, `publishedDate`, `description`, `author`, `tags`
- Optional: `image`

## Adding a new category

1. Add it to the correct array in `src/data/categories.ts`
2. Use the exact same string in frontmatter
3. Run `npm run content:check` and `npm run check`

Do not invent free-form category strings.

## Writing style

- Write titles as `Name - Tagline` or `Name: tagline`; lists show the name first (`src/lib/title.ts`). Visual rules are in `DESIGN.md`.
- Keep description natural and specific.
- Mention what the tool is best for.
- Use clear feature bullets.
- For `sh`, include a Full Setup Guide section with BitDoze tutorial link.

## URL and asset guidance

- `checkItUrl` must be a valid `http(s)` URL (official site/repo).
- Image paths start with `/images/...` and must exist under `public/`.
- Prefer PNG/WebP; keep names `{slug}-logo.*` and `{slug}-ui.*`.
- Keep UI screenshots reasonably sized. Run `npm run images:optimize` after adding large rasters.

## Search, filters, and SEO pages

- Homepage Fuse search supports keyboard navigation (arrows/enter/esc).
- Section pages filter by `q`, `category`, `alternativeTo`, pricing.
- Homepage category chips deep-link to section filters.
- Tools with `alternativeTo` automatically contribute to `/alternatives/to/{slug}/`.
- Detail pages show same-alternative related tools first, then same-category tools.
- OG image for tool pages is generated at `/og/{collection}/{id}.svg`.

## Daily Tools Discovery (`daily-tools/`)

When asked to search X, Reddit, or GitHub for new tools, or to check what tools Dragos likes / has already evaluated:

- Read `daily-tools/README.md` first for the taste profile, `ego-browser` search flow, mandatory screenshot rules, and publishing SOP.
- Check `daily-tools/tracker.json` via `npm run daily-tools -- check <slug-or-url>` before researching any candidate so already-published, found, or discarded tools are never repeated.
- Run a **humanizer** pass on every tool entry (practitioner cadence, active voice, concrete mechanisms) followed immediately by the **`unslop-seo`** skill pass (`skill://unslop-seo`) until `npm run daily-tools -- unslop` prints `0 hits`.
- Log accepted tools (with screenshots in `daily-tools/screenshots/<slug>.png`) in `daily-tools/found.md`, rejected tools in `daily-tools/discarded.md`, and run `npm run daily-tools -- verify`.
- The daily 09:00 Tern Carly schedule (task `ToolHunt Daily 3 Tools (OMP)`) pins `omp --model muse-code/muse-ember-1.1:max` and, after publishing 3 tools, commits only that run's files as `daily-tools: add <slug1>, <slug2>, <slug3>` and pushes to `origin main`. Manual runs: `npm run daily-tools -- run-now` (same model, override with `--model`).

## Scripts and verification

```bash
npm run daily-tools -- status  # summary of tracked, found, reference, and discarded tools
npm run daily-tools -- unslop  # run 20-point unslop-seo check across daily-tools/*.md (or pass file paths)
npm run daily-tools -- verify  # verify tracker.json, found.md, discarded.md, screenshots, and unslop-seo (0 hits)
npm run content:check          # frontmatter, assets, categories, URL format, sh guide warnings
npm run content:check:remote   # also HEAD/GET checkItUrl (optional, network)
npm run images:optimize        # compress oversized public/images rasters
npm run check                  # astro check
npm run build                  # production build
npm run ci                     # content:check + check + build
```

Checklist for every content PR:

1. Slug/content file exists in the right collection
2. Logo/UI assets exist and are non-empty
3. Category is from the taxonomy
4. `checkItUrl` is a valid URL
5. For `sh`, Full Setup Guide + bitdoze link present when possible
6. `npm run ci` passes

## Code conventions for agents

- Reuse `src/lib/content.ts` helpers; do not re-query collections ad hoc in many files.
- Use `ToolImage` for logos/UI previews.
- Keep catalog pages static (no SSR list pages).
- Theme/nav/search scripts rebind on `astro:page-load` (View Transitions).
- Keep Plausible only (no Litlyx). Analytics loads after interaction/idle.
- When adding categories or required fields, update both schema and `scripts/content-check.mjs` expectations.

## Optional future improvements

- Move hot images into `src/assets` and use `astro:assets` transforms where formats allow
- Promote Full Setup Guide checks from warnings to hard errors after content cleanup
- Auto-generate category taxonomy from content in a strict mode for drift reports only
