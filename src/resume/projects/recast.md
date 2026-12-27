---
id: "recast"
title: "Recast"
href: "https://recast.nexonauts.com"
dates: "April 2026"
active: true
order: 5
status: "Shipped"
category: "Products"
description: "An agentic screen recorder & video editor."
technologies:
  - "Sveltekit"
  - "Rust"
  - "Tauri"
  - "FFmpeg"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/recast"
    icon: "github"
  - label: "Website"
    url: "https://recast.li"
    icon: "globe"
---

## Overview

Recast is an open-source screen recorder with editing built in. It records your screen and your cursor, smooths the cursor motion, and adds automatic zoom, so a raw capture comes out looking deliberate. The desktop app is completely free and open source, with no tracking beyond optional error traces.

It is meant as a Loom replacement for solo developers, creators, and small teams, right up to enterprises sharing a quick feature or pull-request walkthrough.

## The problem

Recast started because I wanted a good build-in-public video for Orbit. Windows' native recorder gave me flat, plain footage, and the tools that did better were either paywalled, heavy, or Mac only (Screen Studio, Cap, Loom). I'm on Windows, so I built my own.

## Wins

- **Cinematic by default.** It records real cursor movement and smooths it, then auto-zooms and tracks the action, so an ordinary screen capture comes out polished without manual keyframing.
- **A live preview that is actually smooth.** The editor started on a plain video element and it just was not good enough, so I moved to the **WebCodecs API** for frame-level control over playback and scrubbing. That was the turning point for the whole editing experience.
- **Share it your way.** Upload straight to Google Drive, use the Loom-style Recast Cloud with password controls and workspaces, or bring your own storage (S3, Cloudflare R2, Azure, or Google Cloud Storage) and keep everything in-house.
- **I use it myself.** It records the demos I post on Twitter and LinkedIn.

## How it's built

Getting clean capture and FFmpeg encoding to behave across operating systems is fiddly, so the heavy pipeline runs in **Rust** behind a **Tauri** app.

It is a pnpm and Turborepo monorepo: the desktop app (Tauri and Rust backend, SvelteKit and Svelte 5 editor), the SvelteKit marketing site, an internal headless Svelte UI library, and a shared Tailwind CSS v4 design package.

## What's next

The desktop app is done and stable on Windows, with early testing on macOS and Linux. Next up is a set of AI features: transcriptions and auto captions.
