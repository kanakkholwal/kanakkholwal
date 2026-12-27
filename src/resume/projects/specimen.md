---
id: "specimen"
title: "Specimen"
href: "https://github.com/kanakkholwal/specimen"
dates: "Sep 2026"
active: false
order: 100
status: "In Progress"
category: "Dev tools"
description: "A gallery of design standards (colours, type scales, spacing, components) with ready-to-copy DESIGN.md, CSS variables and Tailwind themes."
technologies:
  - "Go"
  - "SvelteKit"
  - "Cloudflare Workers"
  - "Cloudflare D1"
  - "SQLite"
  - "Tailwind CSS"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/specimen"
    icon: "github"
---

## Overview

Specimen collects the design standards behind real sites: colour tokens, type scales, spacing and components. Every style can be copied out as a DESIGN.md, CSS variables, a Tailwind theme or design tokens, so you can hand a coding agent or a new project a concrete starting point instead of a vague brief.

::github-repo{repo="specimen"}

## Highlights

- **Browse by style, site or collection:** Explore, site and collection pages, plus a detail page per style with a component preview gallery.
- **Copyable artifacts:** Each style exports DESIGN.md, CSS, design JSON and tokens through a single download route.
- **Prompt snapshots:** The exact LLM input behind each extraction is stored so it can be reviewed later.
- **One gate:** `bun run gate` runs the same checks as CI, in the same order, and a pre-push hook runs it for you.

## How it's built

- A Go crawler with per-site adapters, a robots.txt cache, a rate limiter and request de-duplication writes everything to a SQLite bundle.
- That bundle is loaded into D1, and a SvelteKit app on Cloudflare Workers serves it.
