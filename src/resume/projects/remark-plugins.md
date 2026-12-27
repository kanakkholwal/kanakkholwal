---
id: "remark-plugins"
title: "Remark Plugins"
href: "https://docs.nexonauts.com/docs/packages/remark-plugins"
dates: "Jun 2024"
active: false
order: 100
status: "Shipped"
category: "Libraries"
description: "Remark plugins on npm for markdown callouts, video embeds and heading anchors, for React and MDX content sites."
technologies:
  - "TypeScript"
  - "unified"
  - "remark"
  - "mdast"
  - "class-variance-authority"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/remark-plugins"
    icon: "github"
  - label: "Package"
    url: "https://www.npmjs.com/package/remark-plugins"
    icon: "package"
  - label: "Docs"
    url: "https://docs.nexonauts.com/docs/packages/remark-plugins"
    icon: "book"
---

## Overview

I kept writing the same markdown extensions for my content sites: callout boxes, YouTube embeds, linkable headings. So I pulled them into one package of remark plugins on npm. They work with `react-markdown` or any unified pipeline, on top of `remark-directive`.

::npm-package{name="remark-plugins"}

## Highlights

- **Callouts:** `::callout[warning]{title=Heads up}` turns into a styled box, with default, info, warning, success and danger variants built with class-variance-authority.
- **Embeds:** `::embed[youtube]{id=...}` becomes a responsive iframe for YouTube, Vimeo or any URL.
- **Heading anchors:** Adds slugified ids to headings so every section can be linked.
- **Pick what you need:** Import all three from the root or each one from its own path, like `remark-plugins/callout`.

```js
<ReactMarkdown remarkPlugins={[remarkDirective, remarkCallout, remarkEmbed]}>
  {markdown}
</ReactMarkdown>
```
