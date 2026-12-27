---
id: "barcode-react"
title: "Barcode React"
href: "https://www.npmjs.com/package/barcode-react"
dates: "Jan 2025 - Feb 2025"
active: false
order: 100
status: "Shipped"
category: "Libraries"
description: "A typed React component for rendering barcodes as SVG, canvas or image, published on npm."
technologies:
  - "TypeScript"
  - "React"
  - "JsBarcode"
  - "tsup"
  - "Changesets"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/barcode-react"
    icon: "github"
  - label: "Package"
    url: "https://www.npmjs.com/package/barcode-react"
    icon: "package"
---

## Overview

I needed barcodes in a React app and wanted a component, not a DOM ref and an imperative call in every page. So I wrapped JsBarcode in a small, fully typed `<Barcode />` component and published it to npm.

::npm-package{name="barcode-react"}

## Highlights

- **One component:** Pass a `value` and optional props, and it draws the barcode into an SVG, canvas or image element.
- **Typed formats:** CODE128, CODE39, EAN, UPC, ITF, MSI, pharmacode, codabar and more are a TypeScript union, so a typo fails at compile time.
- **Full styling control:** Width, height, colours, margins, font and text position all map straight to JsBarcode options.
- **Release pipeline:** Changesets and GitHub Actions handle versioning and npm publishing.

```tsx
<Barcode value="123456789012" format="CODE128" renderer="svg" />
```
