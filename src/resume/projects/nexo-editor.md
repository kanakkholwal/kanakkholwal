---
id: "nexo-editor"
title: "Nexo MDX Editor"
href: "https://github.com/kanakkholwal/nexo-mdx"
dates: "Aug 2025"
active: true
order: 8
status: "Shipped"
category: "Libraries"
description: "A lightweight, headless React markdown editor that inherits your Tailwind or Shadcn theme instead of fighting it. Pluggable and accessibility-first."
technologies:
  - "React.js"
  - "TypeScript"
  - "TailwindCSS"
  - "Shadcn UI"
  - "NPM Package"
links:
  - label: "Docs"
    url: "https://docs.nexonauts.com/packages/nexo-mdx"
    icon: "book"
  - label: "NPM"
    url: "https://www.npmjs.com/package/nexo-mdx"
    icon: "package"
  - label: "Source"
    url: "https://github.com/kanakkholwal/nexo-mdx"
    icon: "github"
  - label: "Demo"
    url: "https://nexo-editor.netlify.app"
    icon: "globe"
---

## Overview

**Nexo MDX** is a lightweight, headless markdown editor for React. It comes with sensible default styling, but everything is pluggable and yours to override.

::npm-package{name="nexo-mdx"}

## The problem

Most editors ship their own look and fight your design system. Nexo does the opposite: it inherits whatever you already use, your color palette, your utility classes, your Shadcn theme, and stays out of the way.

## Wins

- **Markdown and JSON, both ways:** Convert markdown to a JSON tree and back, so content is easy to store, transform, and render however you need.
- **Lightweight:** Small and unbloated, published on npm as `nexo-mdx` with a few hundred downloads a week.

## How it's built

- **Native accessibility:** Built on top of native `textarea` elements to ensure full screen-reader compatibility and correct form submission behavior without hydration mismatches.
- **Plugin architecture:** Supports **Remark** and **Rehype** plugins, allowing developers to extend functionality (e.g., adding mathematical formulas or code highlighting) without forking the core library.
- **CSS module injection:** Features a unique styling engine where developers can override internal component styles using global CSS variables or direct class targeting (e.g., `.nexo-mdx-editor .toolbar`).
