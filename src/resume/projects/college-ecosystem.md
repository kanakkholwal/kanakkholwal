---
id: "college-ecosystem"
title: "NITH Digital Ecosystem"
href: "https://nith.eu.org"
dates: "Jun 2025 - Dec 2025"
active: true
order: 7
status: "Shipped"
category: "Products"
description: "An open-source platform for NIT Hamirpur: live result scraping and rankings, campus tools, and out-pass flows. Built solo, used by 740+ students."
technologies: ["Next.js", "Express.js", "TypeScript", "Postgres", "MongoDB", "Redis", "TailwindCSS", "Bun", "Shadcn UI", "Docker"]
links:
    - label: "Live Site"
      url: "https://nith.eu.org"
      icon: "globe"
    - label: "GitHub"
      url: "https://github.com/kanakkholwal/college-ecosystem"
      icon: "github"
metrics:
    - label: "Active Users"
      value: 740
    - label: "Impressions"
      value: 1200000
---


## Overview

An open-source platform for NIT Hamirpur that I built solo. It started as a way to check results and became the thing most of the campus quietly runs on.

It runs at [app.nith.eu.org](https://app.nith.eu.org) and [nith.eu.org](https://nith.eu.org).

::project{id="nith-result"}

## The problem

When I was still learning React and Node, a senior had built a small tool that did one thing: list every student's result and rank them. He graduated, the tool left with him, so I decided to rebuild it. I taught myself web scraping along the way, and since I did not know databases yet, the first version stored everything in a JSON file behind a Create React App frontend that handled the sorting and ranking.

I shared it with my batch and the response was better than I expected, so I kept going.

## Wins

**A full campus platform.** Results and rankings, classroom availability, an academic calendar, course material for every subject, a hostel allotment system, and a campus out-pass flow where a student requests a pass, a warden approves it, and the student gets a QR or barcode that the gate guard scans on the way out. There is even a document parser that turns a spreadsheet, image, or PDF into the structured JSON the platform needs.

**Most of campus life in one place.** A lot, for a solo project:

- **Academics:** results and rankings, a syllabus browser, the academic calendar, timetables, and live classroom availability.
- **Community:** a Reddit-style discussion board, an anonymous Whisper Room, polls, and college-wide announcements, plus an AI chatbot that answers college-specific questions on Gemini and Mistral.
- **Student tools:** an attendance tracker, the digital out-pass flow with a gate QR, hostel room allotment, and public student profiles.
- **Dashboards and roles:** separate dashboards for admins, faculty, class reps, wardens, and gate guards, all behind role-based access control across eight roles.

:::stats
- **740+** signed-up users in four months
- **1M+** impressions
- **40-50k** search impressions a month
- **8** roles behind access control
- **5** apps in one monorepo
:::

**Used without being official.** It is not officially adopted by the college, but nearly every student uses it anyway. In about four months it passed 740 signed-up users and over a million impressions. Results rank well on Google, so it pulls 40,000 to 50,000 search impressions a month and a few thousand clicks, which meant heavy caching and careful tuning to stay fast through traffic spikes.

## How it's built

**The hard part: the results pipeline.** Results are the reason people keep coming back, and pulling them is the tricky bit. The college runs a small in-house server that cannot take much load, so scraping everything at once was never an option. The scraper started on Puppeteer, driving a real browser to fill and submit the result form, but I later replaced that with direct POST requests, which are far lighter.

To stay under the server's limits, one refresh runs like this:

:::steps
1. Roll numbers are split into batches, so the source server never gets the whole college at once.
2. Batches are spaced out with timeouts so nothing gets rate limited, and the work runs through Redis queues.
3. Each result is a direct POST request to the result form, no browser involved.
4. Results stream two ways at once: into the database, and back to the dashboard so you can watch the progress live.
:::

One button refreshes the whole college's results without knocking the source server over.

**Five apps, one monorepo.** A Node server, a Go microservice, and a dedicated mail service sit alongside the two frontends in one Turborepo monorepo:

| App | What it does | Stack |
|---|---|---|
| **[Platform](https://app.nith.eu.org)** | The main student and admin app: results, schedules, community, AI chatbot, attendance, hostel management, and role-based dashboards. | Next.js, React 19, Drizzle, Mongoose, Better Auth, Vercel AI SDK |
| **[Website](https://nith.eu.org)** | The public college site with landing pages and announcements. | Next.js, Framer Motion |
| **Server** | REST and WebSocket server for the heavy work: result scraping, Excel processing, and real-time updates. | Express, Socket.IO, Redis, Multer |
| **Go Server** | A high-performance microservice for compute-heavy scraping and parsing. | Go, Fiber, GoQuery |
| **Mail Server** | Transactional emails, deployable to Cloudflare Workers. | React Email, Nodemailer |

```mermaid
graph TB
    subgraph Client["Client Layer"]
        Browser["Browser / PWA"]
    end

    subgraph Frontend["Frontend Apps"]
        Platform["Platform<br/>(Next.js 16)"]
        Website["Website<br/>(Next.js 15)"]
    end

    subgraph Backend["Backend Services"]
        Server["Node Server<br/>(Express + Socket.IO)"]
        GoServer["Go Server<br/>(Fiber v2)"]
        MailServer["Mail Server<br/>(React Email + Nodemailer)"]
    end

    subgraph Data["Data Layer"]
        MongoDB[(MongoDB)]
        Postgres[(PostgreSQL)]
        Redis[(Redis)]
        Supabase[(Supabase)]
    end

    subgraph Infra["Infrastructure"]
        Docker["Docker Compose"]
        Turbo["Turborepo"]
        GHA["GitHub Actions"]
    end

    Browser --> Platform
    Browser --> Website
    Platform --> Server
    Platform --> GoServer
    Platform --> MailServer
    Platform --> MongoDB
    Platform --> Postgres
    Platform --> Redis
    Platform --> Supabase
    Server --> MongoDB
    Server --> Redis
    GoServer --> Browser

    Docker -.-> Platform
    Docker -.-> Website
    Docker -.-> Server
    Docker -.-> MailServer
    Docker -.-> MongoDB
    Docker -.-> Postgres
    Docker -.-> Redis
    Turbo -.-> Platform
    Turbo -.-> Website
    Turbo -.-> Server
    Turbo -.-> MailServer
    GHA -.-> Docker
    GHA -.-> Turbo
```

Under the hood it is a PWA with offline support, real-time updates over Socket.IO, a multi-database setup (MongoDB, Postgres, Redis), Excel import and export, and dynamic SEO.

**Hosting on a budget.** I first deployed the Express server with Docker to GCP on Artifact Registry and Cloud Run, but the cost climbed, so I moved it to Vercel and optimized everything to stay inside the free tier.

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/kanakkholwal/college-ecosystem)

## What's next

I built and maintain all of it solo, and it is completely open source. A Go backend and a TanStack Router rewrite are half-finished experiments I might come back to.
