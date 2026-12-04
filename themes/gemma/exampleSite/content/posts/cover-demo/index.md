+++
title = 'Neural Interface Cover Art: A Field Guide'
date = 2025-06-02T09:00:00-05:00
description = 'Demo post showcasing cover images — page-bundle images are auto-resized for cards and banners.'
categories = ['Tools & Demos']
tags = ['Demo', 'Cover Art']
image = 'cover.jpg'
glyph = '◈ ▣ ◉'
author = 'NEURALWAVE-9'
+++

This post demonstrates the theme's cover image support. The image lives in this page bundle (`cover.jpg`) and is referenced with `image = 'cover.jpg'` in the frontmatter.

![Cover art demo — click to zoom](cover.jpg)

<!--more-->

## How it works

The theme detects the page-bundle resource, resizes it to an 800×450 WebP for the card grid and the single-post banner, and falls back to the gradient art mats when no image is set.

Content images are wrapped in a pure-CSS lightbox — click the image above to zoom, click anywhere to close.

## Gallery shortcode

Bundles of screenshots use the gallery grid (click any tile to zoom):

{{< gallery "cover.jpg" "shot2.jpg" >}}

```text
content/posts/cover-demo/
├── index.md     ← frontmatter: image = 'cover.jpg'
└── cover.jpg    ← the cover
```

Remote URLs work too: set `image = 'https://example.com/cover.jpg'`.
