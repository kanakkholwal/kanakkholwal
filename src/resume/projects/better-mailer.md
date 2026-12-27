---
id: "better-mailer"
title: "Better Mailer"
href: "https://github.com/kanakkholwal/mail-system"
dates: "Dec 2024 - Jul 2026"
active: false
order: 100
status: "Shipped"
category: "Libraries"
description: "Twenty-one transactional email templates built with Unlayer Elements, plus a Next.js studio for reviewing them in light and dark mode."
technologies:
  - "TypeScript"
  - "React"
  - "Unlayer Elements"
  - "Next.js"
  - "Zod"
  - "Vitest"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/mail-system"
    icon: "github"
---

## Overview

This started in late 2024 as a small Next.js mail sender and became a template catalogue. I built 21 transactional emails (auth, security, billing, onboarding, commerce) with Unlayer Elements. Each one is a single React tree that renders three ways: inbox HTML, a hosted web page, and a print-ready A4 document. A Next.js studio lets you browse every template and edit its payload live.

::github-repo{repo="mail-system"}

## Highlights

- **Designed for Outlook:** The kit avoids what email clients drop: no CSS custom properties, no `oklch`, no web fonts, no rounded structural blocks, all inside a 600px column.
- **Real dark mode:** Dark mode is a designed second theme, not an inversion, and the studio can pin light or dark to review both.
- **Refuses to guess:** Every template has a Zod schema. A bad payload throws per-field errors, and a marketing email without an unsubscribe link will not render.
- **Tested by default:** A new template is covered automatically by checks for alt text, contrast, preheader length, plain-text parts, single CTA and Gmail's clip size.

```ts
const { html, text, subject } = renderTemplate(getTemplate("magic_link"), payload, {
  mode: "email",
  theme: "auto",
});
```
