---
id: "crawler-llms"
title: "RAG Data Pipeline Crawler"
href: "https://github.com/kanakkholwal/crawler-for-llms"
dates: "Feb 2025"
active: true
status: "Shipped"
category: "Dev tools"
description: "A lightweight microservice that scrapes web pages, strips the noise, and returns clean markdown ready for AI and RAG pipelines."
technologies:
  - "Node.js"
  - "Web Scraping"
  - "Markdown"
  - "RAG"
  - "Microservice"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/crawler-for-llms"
    icon: "github"
---

## Overview

A small microservice for AI projects: give it a page, it reads the content, strips the noise like navbars, ads, and boilerplate, and hands back clean markdown in a modular, schema-driven shape. That markdown drops straight into an AI or RAG pipeline.

::github-repo{repo="crawler-for-llms"}

## The problem

I needed to pull clean, structured content out of web pages for an AI project, and I did not want to drag in a heavy scraping framework to do it. In a RAG pipeline clean input matters more than raw volume: fewer wasted tokens, and less junk for the model to wade through.

## Wins

- **Schema-driven extraction:** Pull exactly the fields you want from a page, in a predictable structure.
- **Noise removal:** Strips the non-content elements so what is left is the actual text, not the chrome around it.
- **Markdown output:** Returns clean markdown that is ready to embed, index, or feed to a model.
- **Lightweight:** A focused microservice, not a heavy crawler framework.
