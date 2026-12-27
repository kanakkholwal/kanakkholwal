---
id: "ai-legal-assistant"
title: "AI Legal Assistant"
href: "https://github.com/kanakkholwal/ai-lawyer"
dates: "Sep 2023"
active: false
order: 100
status: "Archived"
category: "Early work"
description: "A prototype that fills in legal document templates like affidavits, rewrites clauses with GPT-3.5 and exports a PDF."
technologies:
  - "Next.js"
  - "OpenAI API"
  - "MongoDB"
  - "NextAuth.js"
  - "jsPDF"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/ai-lawyer"
    icon: "github"
---

## Overview

Simple legal paperwork, like an affidavit for a lost driving licence, follows a fixed template, yet people still pay someone to fill it in. I built this prototype in September 2023 to test whether a guided editor plus a language model could handle that.

## Highlights

- **Structured templates:** Documents are defined as sections of fields with placeholders, so the editor knows which parts you fill in and which stay fixed.
- **Clause rewriting:** Pick a section, describe what you want, and GPT-3.5 rewrites it with the whole document as context.
- **Live preview and PDF:** The filled document renders next to the editor and downloads as a PDF.
- **Accounts:** Sign-up with email verification, built on NextAuth and MongoDB.
