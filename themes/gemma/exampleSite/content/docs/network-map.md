+++
title = 'Network Map'
date = 2025-06-16T09:00:00-05:00
description = 'How the grid routes traffic, with a rendered diagram.'
categories = ['Docs']
tags = ['Docs', 'Network']
art = 4
+++

## Topology

```mermaid
graph TD
  A[WAN] --> B[Firewall]
  B --> C[Reverse Proxy]
  C --> D[Services]
  C --> E[Home Lab VLAN]
```

{{< callout info >}}Mermaid blocks need `params.mermaid = true`.{{< /callout >}}
