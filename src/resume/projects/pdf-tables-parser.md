---
id: "pdf-tables-parser"
title: "PDF Tables Parser"
href: "https://www.npmjs.com/package/pdf-tables-parser"
dates: "Jan 2025"
active: false
order: 100
status: "Shipped"
category: "Libraries"
description: "A TypeScript library on npm that pulls text tables out of PDF files and returns them as rows and columns."
technologies:
  - "TypeScript"
  - "pdf.js"
  - "Node.js"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/pdf-tables-parser"
    icon: "github"
  - label: "Package"
    url: "https://www.npmjs.com/package/pdf-tables-parser"
    icon: "package"
---

## Overview

PDFs do not store tables, only positioned bits of text. I built this library to rebuild the tables from those positions: load a PDF, and get back every page's tables as 2D arrays you can actually work with. I published it to npm as `pdf-tables-parser`.

::npm-package{name="pdf-tables-parser"}

## Highlights

- **Tables from text positions:** It reads each text item's coordinates with pdf.js, groups items into rows by their y position, then works out column bounds from where text overlaps.
- **Title-aware columns:** When a table has a header row, it uses it to merge columns that were split by mistake.
- **Multi-page:** Each page is parsed separately and returns its own list of tables with row and column counts.
- **Tunable:** Options for row grouping sensitivity, max cell length, header rows and text to ignore.

```ts
const pdf = new PdfDocument({ hasTitles: true, threshold: 1.5 });
await pdf.load(buffer);
pdf.pages[0].tables[0].data; // string[][]
```
