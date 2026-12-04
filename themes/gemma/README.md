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
`exampleSite/hugo.toml` — it documents every param.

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
| `footer` | `tagline`, `columns[]`, `copyright`, `buildLabel` |
| `authorName`, `modelVersion` | Post byline + "Model ver." spec row |
| `googleFontsURL` | Override the default Google Fonts (Orbitron/Rajdhani/JetBrains Mono/Inter) |
| `notFoundText` | 404 message |

Category `color` picks the accent: `cyan` · `purple` · `pink` · `yellow`.

**Navigation:** configure `[menus]` (`main`) as usual. With no menu
defined, the theme auto-builds the nav from your top-level content
sections, the `/about` page, and the categories taxonomy — so a bare
site still gets working links. The blog sidebar also shows a
"Browse Categories" widget whenever a `categories` taxonomy exists.

## Content

Posts support these frontmatter keys (see `archetypes/posts.md`):

- `categories`, `tags` — real Hugo taxonomies; the first category becomes
  the card badge and drives the accent color
- `art` — card art variant `1`–`4` (gradient mat + decorative glyph)
- `glyph` — single-post banner glyph (default `◈ 脳 ◉`)
- `bannerImage` — replaces the gradient banner with a real image
- `author` — per-post byline override
- `specs` — extra `About This Article` sidebar rows (`{ key, val }`)

The About page uses `layout = 'about'` with frontmatter for the spec table,
stats grid, hologram label, and a centered `mission[]` paragraph list —
see `exampleSite/content/about.md`.

Blog list page (`content/posts/_index.md`) accepts `eyebrow`,
`listTitlePlain`, `listTitleAccent`, `listSub`.

## Pages

- **Home** — hero, ticker, featured grid (1 large + 3 stacked), category
  strip, numbered recent rows, newsletter
- **Blog** — paginated horizontal cards + sidebar (tag cloud / recent / about)
- **Single post** — post hero, gradient banner, content, tags, related-posts
  and spec sidebar
- **Categories** — terms page with description cards and live counts
- **About**, **404** — via the shared design system

## Credits

- Visual design ported from [NEURALWAVE](https://web.ragex.ca/project/gemma/)
- Structure inspired by the [Poison](https://github.com/lukeorth/poison)
  theme (organization only — no code). MIT licensed.
