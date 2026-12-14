---
title: 'This website'
description: 'A small, fast portfolio and blog built with Astro and hosted on GitHub Pages.'
date: 2026-12-14
tech: ['Astro', 'CSS', 'GitHub Actions']
repo: 'https://github.com/AkshPatel63/AkshPatel63.github.io'
link: 'https://akshpatel63.github.io'
featured: false
---

I wanted a personal site that is easy to update and pleasant to read. Posts and projects are plain Markdown files, and the whole thing builds to static HTML with no JavaScript framework.

## Decisions

- **Astro** turns Markdown into pages and checks each file's frontmatter against a schema, so a typo in a date fails the build instead of shipping.
- **Plain CSS** with a handful of custom properties for the cream color palette.
- **GitHub Pages** deploys it for free on every push to `main`.
