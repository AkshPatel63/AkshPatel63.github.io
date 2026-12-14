---
title: 'Hello, world'
description: 'Why I made this site and what I plan to write about.'
pubDate: 2026-12-14
tags: ['meta']
---

This is the first post on my new site. I wanted a quiet corner of the internet to keep track of the things I build and the things I learn while building them.

## What to expect

- Write-ups of projects, including the parts that didn't work
- Short notes on tools and techniques I find useful
- The occasional longer essay

## How this site works

Every post is a Markdown file in `src/content/blog/`. To publish a new one, I copy this file, change the frontmatter at the top, write, and push:

```sh
git add .
git commit -m "New post"
git push
```

> A GitHub Action rebuilds the site and it's live a minute later.

Thanks for reading!
