# Gemma

Dark cyberpunk / anime-culture Hugo blog theme — neon cyan/purple/pink on
void black, scanlines, hologram hero, news ticker. Ported 1:1 from the
NEURALWAVE static design. Zero JavaScript.

![Gemma theme](images/screenshot.png)

## Install

```sh
# In an existing Hugo site (Hugo >= 0.112):
git submodule add https://example.com/gemma-theme.git themes/gemma
# or just copy the gemma/ folder into themes/
```

Then set `theme = "gemma"` in your `hugo.toml`. Start from
`exampleSite/hugo.toml` — it documents every param. Tested on Hugo
0.128.0 and 0.171.0 extended. Posts embedding raw HTML need
`[markup.goldmark.renderer] unsafe = true` (see `FEATURES.md`).

## Run the demo

```sh
cd themes/gemma/exampleSite
hugo server --themesDir ../..
# open http://localhost:1313
```

## Configuration

Everything site-specific lives in `[params]`:

| Param | Purpose |
|---|---|
| `logoIcon`, `logoText`, `logoAccent` | Nav/footer logo (`◈` + `NEURAL` + `WAVE`) |
| `avatar` / `remote_avatar` | Circular avatar in the nav — local path or URL (replaces the icon) |
| `socials` | `[{ icon, name, url }]` — inline-SVG icons in the nav: `github`, `x`/`twitter`, `youtube`, `rss`, `mail`; unknown icons get a link arrow |
| `rss_icon` | Adds an RSS icon after the socials (links to `/index.xml`) |
| `navBadge` | `{ on, text }` — pulsing LIVE badge in the nav |
| `hero` | `title`, `accent`, `suffix`, `sub`, `holoChar`, `eyebrow[]`, `ctas[]` |
| `tickerItems` | Marquee lines (rendered twice for the seamless loop) |
| `featuredTitlePlain` / `featuredTitleAccent` | Home "Featured **Articles**" heading |
| `categories` | Ordered list of `{ name, icon, color, desc }` — drives the home strip, the terms page, and all badge colors. Counts are computed from content |
| `sidebar.recentTitle`, `sidebarAbout` | Blog sidebar widgets |
| `newsletter` | `{ on, title, accent, sub, placeholder, button }` |
| `footer` | `tagline`, `columns[]`, `copyright`, `buildLabel`, `ticker[]` — unset, the footer auto-builds a Navigate column from your menus + `© year site.Title`; `ticker` overrides/disables the neon marquee strip |
| `authorName`, `modelVersion` | Post byline + "Model ver." spec row |
| `googleFontsURL` | Override the default Google Fonts (Orbitron/Rajdhani/JetBrains Mono/Inter) |
| `fonts` | Set to `"local"` to self-host the vendored latin woff2 fonts (no external requests) |
| `toc` | Post-sidebar table of contents — default on; per-post off with `toc = false` frontmatter; `tocTitle` renames the widget |
| `search` | Client-side fuzzy search (magnifier in nav, Ctrl+K). Requires `[outputs] home = ["HTML", "JSON"]` |
| `themeToggle` | Dark/light toggle in the nav; choice persists in `localStorage("gemma-theme")`. Light palette lives in `assets/css/light.css` |
| `tocTitle` | Rename the "On This Page" TOC widget |
| `lightbox` | Content-image zoom overlay (pure CSS, no JS) — default on; `lightbox = false` disables |
| `readProgress` | Neon reading-progress bar at the top of posts — default on |
| `breadcrumbs` | `Home / Section / Page` trail on posts and wiki pages — default on |
| `copyCode` | COPY button on fenced code blocks — default on |
| `backTop` | Floating back-to-top button after ~1.5 screens of scroll — default on |
| `codeFold` | Fold code blocks longer than 20 lines behind a SHOW ALL toggle — default on |
| `poweredBy` | "POWERED BY GEMMA" footer credit linking to the theme repo — default on; set `poweredBy = false` to remove |
| `og_image` | Fallback share image for posts without a cover |
| `favicon` | Site icon — defaults to the bundled neon ◈ `favicon.svg`; point at your own `/img/favicon.ico` to override |
| `twitter` | X handle → `twitter:site` meta (e.g. `twitter = "ragexca"`) |
| `comments` | `{ provider = "disqus" \| "giscus" \| "utterances", ... }` — off by default; disqus reads root `disqusShortname`, giscus/utterances take `[params.comments.giscus]` repo/repoId/etc. |
| `notFoundText` | 404 message |

Category `color` picks the accent: `cyan` · `purple` · `pink` · `yellow`.

**Navigation:** configure `[menus]` (`main`) as usual. With no menu
defined, the theme auto-builds the nav from your top-level content
sections, the `/about` page, and the categories taxonomy — so a bare
site still gets working links. The blog sidebar also shows a
"Browse Categories" widget whenever a `categories` taxonomy exists.

**Search wiring** (when `search = true`):

```toml
[outputs]
  home = ["HTML", "JSON"]
```

The index (`/index.json`) covers every page and section with content —
missing output just leaves the box inert, nothing breaks.

## Content

Post frontmatter keys (see `archetypes/posts.md`):

- `categories`, `tags` — real Hugo taxonomies; the first category becomes
  the card badge and drives the accent color
- `image` — cover image (page-bundle file → auto-resized 800×450 WebP for
  card + banner; a URL string also works; `cover`/`bannerImage` accepted
  as aliases). Without one, the gradient art mats render.
- `toc` — set `false` to hide the sidebar table of contents on this post
- `art` — card art variant `1`–`4` (gradient mat + decorative glyph)
- `glyph` — single-post banner glyph (default `◈ 脳 ◉`)
- `author` — per-post byline override
- `specs` — extra `About This Article` sidebar rows (`{ key, val }`)
- `series` — `"Docker"` or `["Docker"]`; posts in a series get a numbered
  series box at the end (publish order, current post highlighted)

The About page uses `layout = 'about'` with frontmatter for the spec table,
stats grid, hologram label, and a centered `mission[]` paragraph list —
see `exampleSite/content/about.md`.

Blog list page (`content/posts/_index.md`) accepts `eyebrow`,
`listTitlePlain`, `listTitleAccent`, `listSub`.

## Pages

- **Home** — hero, ticker, featured grid (1 large + 3 stacked), "Browse by
  Category" strip, numbered recent rows, newsletter. The strip uses
  `params.categories` when set; otherwise it derives cards from the
  categories taxonomy (by count) or, if no taxonomy is registered, from
  post frontmatter (links go live once `categories = 'categories'` is
  added under `[taxonomies]`).
- **Blog** — paginated horizontal cards + sidebar (tag cloud / recent / about)
- **Single post** — post hero, gradient banner, content, tags, related-posts
  and spec sidebar
- **Archives** — every post grouped by year with a totals line; create
  `content/archives.md` with `layout: archives` and add it to your menu
- **Categories** — terms page with description cards and live counts
- **About**, **404** — via the shared design system

## Credits

- Visual design ported from [NEURALWAVE](https://web.ragex.ca/project/gemma/)
- Structure inspired by the [Poison](https://github.com/lukeorth/poison)
  theme (organization only — no code). MIT licensed.
