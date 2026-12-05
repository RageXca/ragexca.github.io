+++
title = 'Shortcodes: Callouts, Tabs & Mermaid'
date = 2025-06-10T09:00:00-05:00
description = 'Documentation-grade building blocks: callout boxes, tabbed panels, and diagrams.'
categories = ['Tools & Demos']
tags = ['Demo', 'Docs']
art = 2
glyph = '◈ ▣ ◇'
author = 'NEURALWAVE-9'
+++

Documentation-grade building blocks for guides and wikis — usage docs live
in the theme's `FEATURES.md`.

## Callouts

{{< callout info >}}Neutral information — cyan accent.{{< /callout >}}

{{< callout tip >}}A pro tip — yellow accent.{{< /callout >}}

{{< callout warn >}}Something easy to get wrong — pink accent.{{< /callout >}}

{{< callout danger "Custom title" >}}Critical stuff — red accent, custom title supported.{{< /callout >}}

## Tabs

{{< tabs >}}
{{< tab "Linux" >}}`sudo apt install hugo`{{< /tab >}}
{{< tab "Windows" >}}`winget install Hugo.Hugo.Extended`{{< /tab >}}
{{< tab "macOS" >}}`brew install hugo`{{< /tab >}}
{{< /tabs >}}

## Mermaid

```mermaid
graph LR
  A[Internet] --> B[Reverse Proxy]
  B --> C[Hugo Pages]
  B --> D[Home Lab]
  D --> E[(NAS)]
  D --> F[(VMs)]
```

Mermaid blocks need `params.mermaid = true` (loads mermaid.js from CDN).

## Video embed

{{< youtube "dQw4w9WgXcQ" "Demo embed" >}}
