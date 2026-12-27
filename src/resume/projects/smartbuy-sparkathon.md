---
id: "smartbuy-sparkathon"
title: "SmartBuy"
href: "https://github.com/kanakkholwal/sparkathon-smartbuy"
dates: "Jul 2025"
active: false
order: 100
status: "Archived"
category: "Hackathons"
description: "A one-day hackathon prototype of in-store navigation: a shopping list becomes a route on a store map, with nearby suggestions along the way."
technologies:
  - "Next.js"
  - "TypeScript"
  - "Tailwind CSS"
  - "Framer Motion"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/sparkathon-smartbuy"
    icon: "github"
---

## Overview

I built SmartBuy in a day for Sparkathon, around the idea of an optimized shopping trip in a mall or large store. 

:::callout{type="note" title="A clickable demo"}
Not a product: the store layout, list and route are hardcoded to show how the experience would feel.
:::

## Highlights

- **Store map:** Sections and racks drawn as SVG, with the racks that hold your list items highlighted.
- **Animated route:** Framer Motion draws the path stop by stop, pausing at each rack and ticking items off the list.
- **Nearby suggestions:** At certain stops it suggests related items you can add to the list.
- **Assistance request:** A button to call store staff, shown as part of the flow.
