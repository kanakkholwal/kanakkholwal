---
id: "nextjs-editorjs-ssr"
title: "Next.js + Editor.js Starter"
href: "https://github.com/kanakkholwal/nextjs-with-editorjs-and-ssr"
dates: "Oct 2023"
active: false
order: 100
status: "Archived"
category: "Dev tools"
description: "A starter that wires Editor.js into a server-rendered Next.js app, with a full tool set, undo and a live rendered preview."
technologies:
  - "Next.js"
  - "React"
  - "Editor.js"
  - "JavaScript"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/nextjs-with-editorjs-and-ssr"
    icon: "github"
---

## Overview

Editor.js touches `window` on import, so dropping it into a server-rendered Next.js page breaks the build. I pulled a working setup into a small starter I could copy into other projects.

## Highlights

- **SSR-safe loading:** The editor is loaded with `next/dynamic` and `ssr: false`, and created once per mount.
- **Full tool set:** Headers, lists, tables, code, embeds, quotes, checklists, warnings and images, configured in one file.
- **Image upload without a server:** A custom uploader turns picked files into base64 URLs.
- **Undo and preview:** `editorjs-undo` adds undo and redo shortcuts, and saved output renders live through a React block renderer.
