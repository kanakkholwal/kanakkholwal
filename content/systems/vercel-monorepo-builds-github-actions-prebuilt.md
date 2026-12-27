---
title: "Decoupling Builds from Vercel Saved My Free Tier"
description: "Decoupling build and deploy to eliminate unnecessary Vercel compute usage in monorepos."
category: systems
tags:
  - ci-cd
  - cost-optimization
  - vercel
  - github-actions
  - nextjs
  - monorepo
  
author: 'Kanak Kholwal'
date: "2026-01-13"
updated: "2026-10-03"
---

## What's the problem?

In a monorepo, Vercel runs a build on every push. It doesn’t care what changed.

If you update a backend service or touch something unrelated, the frontend still gets rebuilt. That’s fine in small repos. Once the repo grows, it becomes wasteful. Builds pile up, previews get blocked, and free tier limits disappear fast.

I hit this while deploying a Next.js app from a monorepo that also contains a few microservices running on Google Cloud Run.

In the default configuration:

- Every push triggers a build
- Every build consumes Vercel compute minutes
- Builds are serialized on the free tier
- Unrelated changes still incur cost

This results in delayed deployments, blocked previews, and rapid exhaustion of free tier limits.  
On paid tiers, the same behavior quietly inflates monthly usage.

## Why not use Vercel's automatic builds?

Allowing Vercel to build on every push was rejected for the following reasons:

- No path level filtering
- No build reuse across deployments
- No control over when compute is consumed
- Cost is incurred at build time, not at deploy time

This approach optimizes for convenience, not system efficiency.

## Why not use Ignore Build step?

We can use the ignore build step to prevent Vercel from building the project on every push, but it still has some drawbacks, especially for someone who is low on budget,
and want to keep their application portable to any platform, instead of using bunch of script with Vercel's environment variables and tracking. 

Also, it does clone the repository once and eventually `cancelling` the build process, adding up to the limited compute for the tier.

## What constraints I had?

- Monorepo with multiple applications
- Only `apps/platform` should trigger deployments
- Can also have preview deployments
- Production deployments must be deterministic
- Free tier usage must remain viable

## What's the solution then?

:::callout{type="tip" title="The lever"}
Vercel charges for build compute, not for serving prebuilt artifacts. Once build and deploy are separated, Vercel becomes a hosting layer rather than a CI system.
:::

### Architecture Overview

```mermaid
flowchart
    A[GitHub Push or Pull Request] --> B[GitHub Actions Runner]
    B --> C[Application Build]
    C --> D[Prebuilt Output]
```

#### Actual process

```mermaid
flowchart
    A[The build executes in GitHub Actions] --> B[Vercel receives only compiled output]
```

### Workflow Implementation

:::steps
1. A push or pull request that touches `apps/platform/**` starts the workflow. Changes anywhere else in the monorepo do not.
2. The runner installs dependencies with Bun and runs lint and tests (non-blocking).
3. `vercel pull` fetches the project settings and environment for production or preview.
4. `vercel build` produces the output on the GitHub runner, so no Vercel build minutes are spent.
5. `vercel deploy --prebuilt` uploads that output, and Vercel only hosts it.
:::

The workflow lives with my other copy-paste workflows:

::github-repo{owner="kanakkholwal" repo="github-workflows"}

:::details{summary="The full workflow file"}

```yaml title="nextjs-to-vercel.yml"
name: Deploy to Vercel - Platform

on:
  push:
    branches:
      - main
    paths:
      - 'apps/platform/**'
  pull_request:
    branches:
      - main
    paths:
      - 'apps/platform/**'
  workflow_dispatch:

env:
  VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
  VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}

jobs:
  deploy:
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: apps/platform

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: latest

      - name: Install dependencies
        run: bun install

      - name: Run linter
        run: bun run lint
        continue-on-error: true

      - name: Run tests
        run: bun test
        continue-on-error: true

      - name: Install Vercel CLI
        run: bun install --global vercel@latest
        working-directory: .

      - name: Deploy to Vercel Production
        if: github.ref == 'refs/heads/main' && (github.event_name == 'push' || github.event_name == 'workflow_dispatch')
        run: |
          vercel pull --yes --environment=production --token=${{ secrets.VERCEL_TOKEN }}
          vercel build --prod --token=${{ secrets.VERCEL_TOKEN }}
          vercel deploy --prebuilt --prod --token=${{ secrets.VERCEL_TOKEN }}

      - name: Deploy to Vercel Preview
        if: github.event_name == 'pull_request' && github.ref == 'refs/heads/main'
        run: |
          vercel pull --yes --environment=preview --token=${{ secrets.VERCEL_TOKEN }}
          vercel build --token=${{ secrets.VERCEL_TOKEN }}
          vercel deploy --prebuilt --token=${{ secrets.VERCEL_TOKEN }}
```

:::

## Conclusion

Vercel’s defaults are convenient, but they assume every commit deserves a build. In a monorepo, that’s rarely true.

Moving the build step into GitHub Actions lets you decide when a build should happen. Vercel only receives the output and deploys it. That alone cuts down wasted compute and avoids blocked deployments.

But if you’re running a monorepo and trying to keep build usage under control, separating build and deploy is hard to avoid.
