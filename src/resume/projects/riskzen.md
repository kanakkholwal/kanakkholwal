---
id: "riskzen"
title: "RiskZen"
href: "https://github.com/kanakkholwal/riskzen"
dates: "Dec 2026"
active: false
order: 100
status: "Experiment"
category: "Hackathons"
description: "AML screening for banks and fintechs that resolves who a customer really is before raising an alert, and cites a source for every decision."
technologies:
  - "SvelteKit"
  - "Cloudflare Workers"
  - "Cloudflare D1"
  - "Drizzle ORM"
  - "Crustdata"
  - "AI SDK"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/riskzen"
    icon: "github"
---

## Overview

I built RiskZen in one day at ContextCon Build, Bengaluru, on 19 December 2026. Sanctions screeners match on names, so a common name like "Sergey Ivanov" raises 16 potential matches in the list data alone, and an analyst clears each one by hand. RiskZen does that clearing work: it figures out who the customer actually is, and only clears a match when the evidence contradicts it.

## Highlights

- **Wide matching, careful clearing:** Fuzzy and phonetic name matching against 172,313 sanctioned entities and PEPs from OpenSanctions, cleared only on hard contradictions like birth dates or career age. Country alone never clears.
- **Identity resolution:** Crustdata person and company data resolves a customer to a real employer, career and location. For KYB it pulls a company's directors.
- **Adverse media:** An LLM tags each article for role and legal stage. The weighting itself happens in code, not in the model.
- **Risk rating and memos:** Low to Prohibited under RBI KYC categories, with an EDD checklist and an escalation memo when a case looks suspicious.
- **Payment screening API:** `POST /api/counterparty` returns `proceed`, `hold` or `block` with reasons, so a payments agent can check a payee before money moves.
