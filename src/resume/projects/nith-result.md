---
id: "nith-result"
title: "NITH Results (Original)"
href: "https://github.com/kanakkholwal/nith-result"
dates: "Oct 2022 - Aug 2025"
active: false
order: 100
status: "Archived"
category: "Early work"
description: "My first results site for NIT Hamirpur: student search, semester grades and ranks. It later grew into the NITH Digital Ecosystem."
technologies:
  - "React"
  - "SCSS"
  - "Chart.js"
  - "Vite"
  - "Workbox"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/nith-result"
    icon: "github"
---

## Overview

I built this so NIT Hamirpur students could look up results without digging through the official portal. It is a static React app over JSON snapshots of result data. It was the seed for the [NITH Digital Ecosystem](/projects/college-ecosystem), which replaced it with live scraping and much more.

::project{id="college-ecosystem"}

## Highlights

- **Search and filter:** Find students by name or roll number, filter by branch, paged 20 at a time.
- **Ranks from CGPI:** College, batch and branch ranks computed in the browser from each student's latest CGPI.
- **Student page:** Semester-by-semester results with a Chart.js trend chart and a share option.
- **Find my RD:** Look up classmates by branch and the last three digits of a roll number.
- **Installable:** Turned into a PWA with a Workbox service worker; later moved from Create React App to Vite.
