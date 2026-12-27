---
id: "socially-bio"
title: "Socially Bio"
href: "https://socially-bio.netlify.app"
dates: "Dec 2023 - Sep 2025"
active: false
order: 100
status: "Archived"
category: "Early work"
description: "A link-in-bio tool for creators: one page for all your social profiles, with short links that open in the native app."
technologies:
  - "Next.js"
  - "MongoDB"
  - "NextAuth.js"
  - "Tailwind CSS"
  - "Nodemailer"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/socially.bio"
    icon: "github"
  - label: "Dashboard source"
    url: "https://github.com/kanakkholwal/app.socially.bio"
    icon: "github"
  - label: "Website"
    url: "https://socially-bio.netlify.app"
    icon: "globe"
---

## Overview

Socially Bio was my take on the link-in-bio page: one link that sends people to all of a creator's social profiles. I split it into two Next.js apps, a public site that serves the landing page and the links, and a creator dashboard where you manage everything behind a login.

## Highlights

- **Deep link opener:** Short links detect the device and in-app browser, then try to open the target in the native app (Instagram, YouTube and so on) instead of a webview.
- **Link tracking:** Each short link counts visits and opens separately, with an expiry date and an optional password flag.
- **Creator dashboard:** Create and edit links, change the page's appearance, and manage account settings.
- **QR codes:** A settings page to generate a QR code for your page, with adjustable size, margin and dot style.
- **Email sign-up:** Registration with email verification, built on NextAuth and Nodemailer.
