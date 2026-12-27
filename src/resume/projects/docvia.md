---
id: "docvia"
title: "DocVia"
href: "https://github.com/kanakkholwal/docvia"
dates: "April 2026"
active: true
status: "In Progress"
category: "Products"
order: 2
description: "A framework-agnostic documentation engine. Parse markdown once, then render it with React, Svelte, or any framework, statically or on the server."
technologies:
    - "TypeScript"
    - "Node.js"
    - "Markdown"
    - "PNPM"
    - "Orama"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/docvia"
    icon: "github"
  - label: "Website"
    url: "https://docvia.dev"
    icon: "globe"
---

## Overview

DocVia is a framework-agnostic documentation engine. It parses your markdown once and renders it with whatever you use, React or Svelte today and more later.

It is for anyone shipping docs: developers, library authors, and teams who do not want their documentation locked to a single framework.

## The problem

I was using Fumadocs and loving it, until I tried to move one of my projects to Svelte and hit a wall: the markdown processing and rendering were tied to React. That felt wrong. Your docs should not be married to a framework, so I started building one that is not.

## Wins

- **Static or server-side:** Render docs at build time for a static site, or on the server at runtime. You are not forced into either.
- **Lazy compilation:** Pages are indexed at build time and compiled on demand, cached by content hash.
- **Full-text search:** Integrated section-level search powered by [Orama](https://oramasearch.com/), for fast, near-semantic results across sections.
- **Shiki highlighting:** Beautiful, accurate syntax highlighting with theme support.
- **Pluggable architecture:** Extend the pipeline with hooks, or use the first-party Shiki, Mermaid and OpenAPI plugins.
- **Typed frontmatter:** Bring any Standard Schema library (Zod, Valibot, ArkType) and page data is typed from it.

## How it's built

Markdown is parsed to an AST, lifted into a framework-neutral intermediate representation, and only then handed to a renderer. The data drives everything, and the framework just draws it.

It is a pnpm monorepo that I collapsed from 17 packages down to a handful. `@docvia/core` now holds the IR, source loader, schema, SSR and the React and Svelte renderers. `@docvia/build` is the bundler layer with the Vite and Next.js plugins. `@docvia/markdown` does the parsing, `@docvia/search` handles Orama indexing, and Shiki, Mermaid and OpenAPI ship as separate plugins. Collections are declared with `defineDocs()`, indexed at build time, and page bodies compile lazily on first load, so SSR cold starts stay small on Cloudflare Workers.

## What's next

The core is nearly there and I am dogfooding it on my own projects, where it works well and the CLI is genuinely pleasant to use. What it needs next is real users testing it on their own docs.
