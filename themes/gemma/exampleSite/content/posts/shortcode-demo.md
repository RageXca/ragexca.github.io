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

## Service status

{{< status "Hugo Pages" "https://ragex.ca" >}}
{{< status "Reverse Proxy" "https://proxy.example.com" "up" >}}
{{< status "Offsite Backup" "https://backup.example.com" "warn" >}}

## Long config (folded)

```yaml
# a long compose file — folds above 20 lines
services:
  proxy:
    image: nginx:alpine
    ports: ["80:80", "443:443"]
    volumes:
      - ./conf:/etc/nginx/conf.d
      - ./certs:/etc/nginx/certs
    restart: unless-stopped
  app:
    image: ghcr.io/example/app:latest
    environment:
      - DATABASE_URL=postgres://db:5432/app
      - REDIS_URL=redis://cache:6379
      - SESSION_TTL=86400
      - LOG_LEVEL=info
    depends_on:
      - db
      - cache
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: "1.5"
          memory: 512M
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/health"]
      interval: 30s
      timeout: 5s
      retries: 3
  db:
    image: postgres:16
    volumes:
      - db-data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: change-me
    restart: unless-stopped
  cache:
    image: redis:7-alpine
    restart: unless-stopped
volumes:
  db-data:
```
