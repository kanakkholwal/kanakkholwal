---
id: "kern"
title: "Kern"
href: "https://github.com/kanakkholwal/typst-web"
dates: "Jun 2026"
active: false
order: 100
status: "Experiment"
category: "Dev tools"
description: "A free, local-first Typst editor in the browser for research papers, math and technical writing. No account, works offline, exports PDF."
technologies:
  - "SvelteKit"
  - "Typst"
  - "WebAssembly"
  - "CodeMirror"
  - "IndexedDB"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/typst-web"
    icon: "github"
---

## Overview

I built Kern because writing Typst should not need an account or a server. The whole compiler runs in the browser as WebAssembly, and your document stays on your device. You install the compiler once, then write with a live preview and export a PDF.

::github-repo{repo="typst-web"}

## Highlights

- **Compiler in a worker:** typst.ts runs inside a Web Worker so compiling never blocks typing. I shimmed the browser globals it expects so it starts cleanly there.
- **Version switching:** The bundled Typst version ships with the app. Other versions load on demand and are cached with the Cache API.
- **Offline after first load:** A service worker plus cached WASM binaries mean it keeps working without a connection.
- **Local storage:** Documents are saved to IndexedDB, with templates to start from and a CodeMirror editor with Typst highlighting.
