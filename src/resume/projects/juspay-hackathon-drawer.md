---
id: "juspay-hackathon-drawer"
title: "Nested Drawer Menu"
href: "https://juspay-hackathon.netlify.app"
dates: "Jan 2026"
active: false
order: 100
status: "Shipped"
category: "Hackathons"
description: "A mobile drawer menu that slides between nested levels and animates its height to fit each level, built for a Juspay hackathon."
technologies:
  - "Next.js 16"
  - "TypeScript"
  - "Tailwind CSS"
  - "Framer Motion"
  - "Vaul"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/juspay-hackathon"
    icon: "github"
  - label: "Website"
    url: "https://juspay-hackathon.netlify.app"
    icon: "globe"
---

## Overview

I built this for a Juspay hackathon: a bottom drawer menu where tapping an item slides in its sub-menu and the back button slides out, like a native app. The tricky part was making the drawer height follow content that changes size on every step.

## Highlights

- **Directional slides:** Framer Motion variants slide levels in from the right going deeper and from the left going back.
- **Height follows content:** A `ResizeObserver` measures each level and animates the drawer to fit it.
- **Clamped to the screen:** Height is capped at 85% of the viewport, so long menus scroll instead of clipping.
- **No collapse on first open:** The height animation is skipped on the initial render, which fixed the drawer collapsing when it opened.
