# Gemma Theme — Feature Summary & Documentation

Cyberpunk NEURALWAVE design system as a reusable Hugo theme.
Verified on Hugo **0.128.0 extended** and **0.171.0 extended** (the CI pin
as of this writing — the current latest release); declares
`min_version = 0.112.0`. No Sass required, zero CDN dependencies — every
script and font is vendored.

```
Copy `themes/gemma/` into your site and set `theme = "gemma"`.
No config edits required: the theme falls back to Poison-style params
(brand, brand_image, github_url, socials, footer) so existing sites work as-is.
```

---

## Configuration reference (`params`)

| Param | Default | Documentation |
|---|---|---|
| `brand` / `brand_image` | — | Logo text and nav avatar. Falls back to Poison's `brand` / `brand_image` params, then `site.Title` / `avatar.html` |
| `github_url`, `twitter_url`/`x_url`, `youtube_url`, `email_url` | — | Social icons in the nav; auto-derived when `params.socials` is unset |
| `categories` | taxonomy | Ordered list of `{ name, icon, color, desc }` driving the home strip, terms page and badge colors. Unset, it derives cards from your content's frontmatter |
| `toc` | `true` | "On This Page" TOC in the post sidebar (Hugo `.Fragments`) |
| `tocTitle` | `"On This Page"` | Rename the TOC widget |
| `search` | `false` | Client-side fuzzy search. Requires JSON output: `[outputs] home = ["HTML", "JSON"]`. Hotkey `Ctrl+K`, `esc` closes |
| `themeToggle` | `false` | Dark/light toggle in the nav. Choice persists in `localStorage("gemma-theme")`. Light palette: `assets/css/light.css` |
| `fonts` | `"google"` | Set `"local"` to self-host the 12 vendored latin woff2 fonts (Inter, Orbitron, Rajdhani, JetBrains Mono — ~300 KB, zero external requests) |
| `comments` | off | `{ provider = "disqus" \| "giscus" \| "utterances", ... }` — disqus reads the root `disqusShortname`; giscus/utterances take `[params.comments.giscus] repo/repoId/category…` or `[params.comments.utterances] repo/issueTerm/theme` (a flat `repo` next to `provider` also works). Utterances additionally needs the [utterances app](https://github.com/apps/utterances) installed on a public repo |
| `footer` | auto | `{ tagline, columns[], copyright, buildLabel }`. Unset, the footer auto-builds a **Navigate** column from your menus + `© year site.Title` + description tagline |
| `readProgress` | `true` | Neon reading-progress bar (2px cyan→purple→pink) fixed to the top of posts |
| `breadcrumbs` | `true` | `Home / Section / Page` trail on posts and wiki pages; resolves the top-level section so nested date folders don't clutter it |
| `copyCode` | `true` | COPY / COPIED ✓ button on every fenced code block (clipboard API with `execCommand` fallback) |
| `backTop` | `true` | Floating ◈ back-to-top button, appears after ~1.5 screens of scroll |
| `lightbox` | `true` | Pure-CSS `:target` image zoom overlay — no JS. Click image to open, click anywhere to close |
| `og_image` | — | Fallback share image for posts without a cover |
| `mermaid` | `false` | Render ```mermaid fenced blocks as diagrams (loads mermaid.js from CDN) |
| `tabs` | `true` | Tabbed-panel shortcode support; set `false` to skip loading `js/tabs.js` |
| `twitter` | — | X handle → `twitter:site` meta (e.g. `twitter = "ragexca"`) |
| `notFoundText` | default | 404 page message |

Any feature can be disabled per site (`lightbox = false`) — posts/pages
also accept per-page overrides where noted below.

---

## Content frontmatter reference

```toml
+++
title = "My Post"
date = 2025-06-02
description = "Used for card summaries + og:description meta"

# Cover image — a file in the page bundle; resized to 800×450 WebP
# for the card grid and the single-post banner (gradient art otherwise)
image = "cover.jpg"

# Single-post banner aesthetics
art = 3                # gradient mat index (fallback when no cover)
glyph = '◈ ▣ ◉'       # decorative glyphs in the banner
author = "NEURALWAVE-9"

# TOC — hide on this page only / rename the widget
toc = true
tocTitle = "Contents"

# Sidebar extra rows ("About This Article")
[[specs]]
  key = "Runtime"
  val = "6 min"

# Series — string OR list; puts the post in a numbered series box
# (publish order, current post marked "◂ you are here")
series = "Docker"          # or series = ["Docker"]

categories = ["Homelab"]
tags = ["docker", "vpn"]
+++
```

**Archives page** — create `content/archives.md`:

```markdown
---
title: "Archive"
layout: "archives"
---
```

Renders all regular pages grouped by publish year with a
`TOTAL ARCHIVE: N transmissions · W words` header; undated pages group
under "Undated".

---

## Shortcodes

**`details`** — collapsible block (drop-in Poison replacement):

```markdown
{{</* details summary="System requirements" */>}}
Markdown body hidden until expanded…
{{</* /details */>}}
```

**`gallery`** — responsive image grid with the lightbox; positional
arguments are image paths (page-bundle resources or remote URLs):

```markdown
{{</* gallery "screenshots/01.jpg" "screenshots/02.jpg" "https://example.com/x.jpg" */>}}
```

**`callout`** — accent-boxed notice for docs/guides. Types: `info`
(cyan), `tip` (yellow), `warn` (pink), `danger` (red), `note` (muted);
second argument overrides the label:

```markdown
{{</* callout warn >}}Double-check the firewall rules first.{{</* /callout */>}}
{{</* callout danger "Read this" >}}Irreversible operation ahead.{{</* /callout */>}}
```

**`tabs` + `tab`** — tabbed panels for OS-specific or alternate steps.
The button bar is built by `js/tabs.js` (degrades to stacked panels
without JS):

```markdown
{{</* tabs >}}
  {{</* tab "Linux" >}}`apt install hugo`{{</* /tab */>}}
  {{</* tab "Windows" >}}`winget install Hugo.Hugo.Extended`{{</* /tab */>}}
{{</* /tabs */>}}
```

**Mermaid diagrams** — any ```mermaid fenced block renders as a diagram
(graph, sequence, flowchart…). Opt-in: `params.mermaid = true` loads
mermaid.js from CDN (the only external script in the theme; everything
else is vendored). Blocks still degrade to plain preformatted text with
the flag off.

**`youtube`** — privacy-friendly lazy embed (nocookie domain, neon frame):

```markdown
{{</* youtube "VIDEO_ID" >}}          or with a title:
{{</* youtube "VIDEO_ID" "My video title" */>}}
```

**Docs knowledge-base layout** — automatic: a section named `docs`
renders with the `// KNOWLEDGE BASE` hero, subsection group headers and
the standard card grid (no frontmatter needed — don't set `layout:` on
`docs/_index.md`). Section `description` + body content render in the hero.

**Footer ticker** — a neon marquee strip above the footer, on by default
with flavor lines. Override the items or disable:

```toml
[params.footer]
  ticker = ["◈ LINE ONE", "◉ LINE TWO"]   # or ticker = false to disable
```

**SEO extras** — the theme ships `robots.txt` (Allow all + sitemap
pointer) and a `sitemap.xml` template (home 1.0 / sections 0.8 / pages
0.6, lastmod from gitInfo). Exclude a page with `sitemapExclude = true`
in its frontmatter.

**Mobile TOC** — below 1024px (where the sidebar hides) a collapsible
"▾ CONTENTS" panel appears at the top of the post, listing the same
heading anchors.

**`spoiler`** — blur-until-reveal box, pure CSS (hover, tap or keyboard
focus):

```markdown
{{</* spoiler >}}The culprit was the butler.{{</* /spoiler */>}}
```

**`rating`** — neon star rating for reviews; second arg = label:

```markdown
{{</* rating 4.5 >}}
{{</* rating 3 "Good, not essential" */>}}
```

**Mobile hamburger nav** — below 640px the nav links collapse into a
burger; the slide-down panel lists the same menu entries (or the
auto-built nav fallback), closes on link tap or `esc`.

**Resume transmission** — the home page shows a "RESUME TRANSMISSION"
chip linking to the last post you were reading (localStorage; dismiss ×
clears it).

**Wiki backlinks** — docs pages automatically list "LINKED FROM · N"
with every other page whose markdown links to them.

**Term page content** — a `_index.md` inside `content/tags/<tag>/` (or
any taxonomy term) renders its body as a banner on the term page.

**Series index** — `/series/` gets a dedicated landing: one card per
series with part count, description, last-updated date and a READ n/m
progress bar (tracked client-side from your visits).

**Responsive content images** — bundle images render with `srcset`
(400/800/1200px + original, generated at build) and `sizes`, plus
intrinsic `width`/`height` (no CLS). GIFs/SVGs pass through unresized.

**YouTube facade** — the `youtube` shortcode renders a thumbnail + play
button; the iframe loads only on click (nocookie domain). No JS → the
facade degrades to a plain link to the embed page.

**Code-block collapse** — fenced blocks over 20 lines fold with a
"SHOW ALL · N LINES" toggle (`params.codeFold = false` to disable).

**Series next-unread** — the series box gains a "NEXT UNREAD →" button
that jumps to the first part you haven't read (client-tracked); when
done it flips to "SERIES COMPLETE ✓" linking to `/series/`.

**Activity heatmap** — the archives page opens with a 52-week
GitHub-style posting grid (tooltip per cell, build-time date).

**Status cards** — homelab service cards with a pulsing status dot:

```markdown
{{</* status "Vaultwarden" "https://vault.example.com" >}}
{{</* status "Backup" "https://backup.example.com" "warn" */>}}
```

States: `up` (green, default) · `warn` (yellow) · `down` (red) ·
`maintenance` (purple). Static indicator — set it yourself.

**Auto social cards (OG images)** — pages without a cover publish a
1200×630 neon card (`og-card.svg`) built from the title/category/glyph.
`og:image` points at the converted `og-card.png`. The SVG→PNG conversion
needs librsvg in CI — a complete, tested GitHub Pages workflow (Hugo
0.171.x, dart-sass, librsvg + Orbitron font, conversion loop) ships in
`docs/ci-github-pages.yml`; drop it in at `.github/workflows/hugo.yml`.
Disable with `ogCards = false`; cover images always win over generated
cards.

---

## Built-in automation

| Feature | How it works |
|---|---|
| **SEO / social meta** | `og:title/type/url/description/image`, `article:published_time`/`modified_time`/`article:tag`, `twitter:card` (large when an image exists), plus **JSON-LD `BlogPosting` schema** on every post (author, publisher, dates, keywords). `og:image` priority: page cover → `og_image` → none |
| **Favicon** | Ships a neon ◈ `favicon.svg`; override with `params.favicon = "/img/favicon.ico"` |
| **Font preloads** | With `fonts = "local"`, the four headline weights (Inter 400, Orbitron 700, Rajdhani 600, JetBrains Mono 400) are preloaded with `crossorigin` — no swap flash |
| **Code-block language label** | Fenced blocks show their language (`bash`, `yml`, …) top-left, mono uppercase, next to the COPY button |
| **Anchor scroll offset** | Heading anchors from the TOC land 90px below the sticky nav (`scroll-margin-top`) |
| **Skip-to-content** | Keyboard-focusable "Skip to content" link (a11y), first element in `<body>`, jumps to `<main id="main">` |
| **Related posts** | Theme ships a `[related]` config (tags ×80, categories ×60, newer included). Sidebar widget falls back to same-category, then most recent |
| **Prev / next nav** | Bottom of every post; labels derive from real dates ("← Previous" / "Next →"), immune to Hugo's direction semantics |
| **Last-modified stamp** | "Updated …" in the post meta when lastmod ≠ date. For real dates add `enableGitInfo = true` and CI checkout `fetch-depth: 0` |
| **Category strip** | 3-tier fallback: curated `params.categories` → live `categories` taxonomy (top 8 by count, needs `categories = 'categories'` under `[taxonomies]`) → frontmatter-derived cards |
| **Auto socials / footer** | No `params.socials` → icons from `github_url`/`twitter_url`/`youtube_url`/`email_url`. No `params.footer` → Navigate column from menus + auto copyright |
| **404** | Themed 404 page with return link (`notFoundText` to customize) |

---

## JavaScript inventory (all vendored, vanilla)

| File | Purpose | Loads when |
|---|---|---|
| `js/fuse.min.js` | Fuse.js 7.1.0 | `params.search` |
| `js/search.js` | Overlay, Ctrl+K/esc, weighted scoring (title 3 / tags 2 / summary 1 / content 0.5) | `params.search` |
| `js/theme.js` | Dark/light toggle + persistence | `params.themeToggle` |
| `js/toc.js` | TOC scroll-spy (`.toc-active` highlight) | TOC rendered |
| `js/copy.js` | Code-block copy buttons (event delegation) | default; `copyCode = false` to disable |
| `js/tabs.js` | Builds the button bar for `tabs`/`tab` shortcode panels | default; `tabs = false` to disable |
| mermaid.js (CDN) | Renders ```mermaid blocks — the only external script | `params.mermaid = true` |

Progress bar, back-to-top and the lightbox are inline/CSS — zero extra
requests.

## Fonts

12 vendored latin woff2 (~300 KB): **Inter** 300/400/500 · **Orbitron**
400/700/900 · **Rajdhani** 400/500/600/700 · **JetBrains Mono** 400/600.
Enable with `fonts = "local"`; otherwise the Google Fonts URL loads
(`googleFontsURL` to override). Preloading is on the roadmap.

## Minimum configuration for a new site

```toml
baseURL = "https://example.org/"
locale = "en-US"          # languageCode is deprecated since Hugo 0.158
title = "My Site"
theme = "gemma"
enableGitInfo = true      # real "Updated" dates (with CI fetch-depth: 0)

[params]
  themeToggle = true
  fonts = "local"
  search = true

[outputs]
  home = ["HTML", "JSON"]   # required by the search index
```

…and `[taxonomies] categories = 'categories'` if you want live category
links in the home strip.

## Migrating from older Hugo / other themes

Two Goldmark traps that silently eat content when moving a site to
Hugo ≥ 0.158 (or a config written before them):

```toml
# Raw HTML in markdown posts is DROPPED unless this is set:
[markup]
  [markup.goldmark]
    [markup.goldmark.renderer]
      unsafe = true
```

TOML gotcha: keys placed after a `[table]` header belong to that table —
root keys (`title`, `theme`, …) must come **before** any table block, and
new tables belong at the end of the file. A mis-placed `[markup]` makes
Hugo "find no layout file" for every kind (the theme appears missing).
