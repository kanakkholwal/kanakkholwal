---
id: "redirect-service"
title: "Short Link Redirect Service"
href: "https://github.com/kanakkholwal/redirection-microservice"
dates: "Feb 2026"
active: false
order: 100
status: "Experiment"
category: "Dev tools"
description: "A small Go microservice that redirects short links on multiple custom domains, backed by Postgres."
technologies:
  - "Go"
  - "PostgreSQL"
  - "pgx"
  - "Docker"
  - "Koyeb"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/redirection-microservice"
    icon: "github"
---

## Overview

I wanted a short link redirector I could point any domain at, without pulling in a framework. I built it in Go on the standard library's `net/http`, with Postgres holding the domains and links. A request comes in, the service reads the host and path, finds the destination, and sends a 301.

::github-repo{repo="redirection-microservice"}

## Highlights

- **Multi-domain by design:** Links are keyed by hostname plus slug, so the same slug can point somewhere different on each domain.
- **Domain on/off switch:** Domains are `active` or `inactive`, and only active ones resolve. Deleting a domain deactivates it rather than dropping its links.
- **Tiny admin API:** `POST` and `DELETE` on `/links` and `/domains` to manage everything. Creating an existing link updates its destination (an upsert).
- **One query per redirect:** A single join on an indexed `(domain_hostname, slug)` key does the lookup.

## How it's built

- Plain Go with the `pgx` Postgres driver and one SQL migration.
- Packaged with a Dockerfile and deployed to Koyeb through a GitHub Actions workflow.
