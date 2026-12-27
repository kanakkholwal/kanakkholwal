---
id: "agent-skills"
title: "Agent Skills"
href: "https://github.com/kanakkholwal/skills"
dates: "Mar 2026 - Present"
active: true
order: 100
status: "Shipped"
category: "Dev tools"
description: "My set of reusable skills for coding agents like Claude Code, Codex and Cursor, covering UI craft, site redesigns, Svelte and outreach writing."
technologies:
  - "Node.js"
  - "JavaScript"
  - "Markdown"
  - "Agent Skills spec"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/skills"
    icon: "github"
---

## Overview

I kept giving coding agents the same instructions in every project: how I want UI built, how a redesign should go, how Svelte 5 actually works. So I turned them into skills. Each one is a folder with a `SKILL.md` that follows the open Agent Skills spec, so it works in any agent that reads skills, and anyone can install them with `npx skills add kanakkholwal/skills`.

::github-repo{repo="skills"}

## Highlights

- **pixel-sense:** One skill for building and auditing UI. It merges a dozen design, UX and motion skills, and ships Node scripts for colour audits, catalogue search and an "AI slop" scan.
- **site-redesign:** A multi-phase workflow for moving an existing site onto my Baby UI library, with scripts for screenshots, SEO crawls and a comment-length gate.
- **svelte:** Replaces eleven separate Svelte and SvelteKit skills with one, built from the official docs.
- **Spec checks:** `validate-skills.mjs` checks every skill's name, description, frontmatter keys and links against the spec.
- **Credits kept:** Merged and vendored skills keep their upstream MIT and Apache licences in each folder.
