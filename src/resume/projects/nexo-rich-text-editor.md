---
id: "nexo-rich-text-editor"
title: "Nexo Rich Text Editor"
href: "https://www.npmjs.com/package/nexo-editor"
dates: "Aug 2025 - Feb 2026"
active: false
order: 100
status: "Shipped"
category: "Libraries"
description: "A drop-in React rich text editor built on TipTap, published to npm for blogs, CMSs and SaaS apps that need editing without the setup."
technologies:
  - "TypeScript"
  - "React"
  - "TipTap"
  - "Radix UI"
  - "Floating UI"
  - "SCSS"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/nexo-editor"
    icon: "github"
  - label: "Package"
    url: "https://www.npmjs.com/package/nexo-editor"
    icon: "package"
  - label: "Website"
    url: "https://nexo-editor.netlify.app"
    icon: "globe"
---

## Overview

TipTap is a great engine, but wiring up a toolbar, extensions and styles takes a day every time. I packaged all of that into one `<NexoEditor />` component on npm: pass it content and an `onChange`, import one stylesheet, and you have a full editor. I also built a demo site with a theme customizer to show it off.

::npm-package{name="nexo-editor"}

## Highlights

- **Full toolbar out of the box:** Headings, lists and task lists, blockquotes, code blocks, highlights, links, alignment, super and subscript, undo and redo.
- **Mentions and image upload:** `@` mentions with suggestions, and an image upload node you switch on with `imageUploadOptions`.
- **Read-only mode:** A `readOnly` prop hides the toolbar and locks editing, so the same component can render saved content.
- **Works with Next.js:** Client directives and an `ssr` flag control TipTap's first render, so it does not break server rendering.
- **Bring your own extensions:** Pass an `extensions` array to replace the defaults, or `toolbarProps` to restyle the toolbar.

```tsx
<NexoEditor content={content} onChange={setContent} />
```
