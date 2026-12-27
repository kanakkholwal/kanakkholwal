---
id: "github-workflows"
title: "GitHub Workflows Collection"
href: "https://github.com/kanakkholwal/github-workflows"
dates: "Jan 2026 - Feb 2026"
active: false
order: 100
status: "Shipped"
category: "Dev tools"
description: "Copy-paste GitHub Actions workflows for deploying apps to Vercel and Google Cloud Run, and publishing packages to npm."
technologies:
  - "GitHub Actions"
  - "Docker"
  - "Google Cloud Run"
  - "Vercel"
  - "Bun"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/github-workflows"
    icon: "github"
---

## Overview

I kept rewriting the same deploy pipelines for every new service, so I pulled the ones I trusted out of my own projects into one repo. Each workflow is a single YAML file you copy into `.github/workflows`, change the working directory and secrets, and ship.

::github-repo{repo="github-workflows"}

## Highlights

- **Vercel deploys:** Workflows for Express and Next.js apps, with production deploys on `main` and preview deploys on pull requests.
- **Three ways onto Cloud Run:** Build with Docker and push to Google's registry, push to a remote registry, or deploy straight from source.
- **Skip work that did not change:** The Docker workflow checks for code changes before it builds and deploys.
- **Package publishing:** A tag-triggered workflow that sets the version from the tag, builds with Bun, verifies the output and publishes to npm with provenance, GitHub Packages, or both.
