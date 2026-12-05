+++
title = 'Deploying to Production'
date = 2025-06-14T09:00:00-05:00
description = 'Ship the grid to GitHub Pages or any static host.'
categories = ['Docs']
tags = ['Docs', 'Deploy']
art = 3
+++

## CI pipeline

The GitHub Actions workflow installs Hugo, builds with `--minify`, and
uploads the artifact to Pages.

{{< callout warn >}}Set `fetch-depth: 0` on checkout or gitInfo dates collapse to build time.{{< /callout >}}

{{< tabs >}}
{{< tab "GitHub Pages" >}}Push to `main`; the included workflow deploys automatically.{{< /tab >}}
{{< tab "Netlify" >}}Build command: `hugo --gc --minify` — publish `public/`.{{< /tab >}}
{{< tab "Self-hosted" >}}`hugo` then rsync `public/` to your web root.{{< /tab >}}
{{< /tabs >}}
