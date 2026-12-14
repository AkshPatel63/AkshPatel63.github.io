# Personal site

My portfolio and blog, built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Running it locally

```sh
npm install
npm run dev      # http://localhost:4321, live-reloads as you edit
npm run build    # builds the static site into dist/
npm run preview  # serves dist/ to check the production build
```

## Writing a blog post

1. Copy `src/content/blog/hello-world.md` to a new file, e.g. `src/content/blog/my-new-post.md`.
   The file name becomes the URL: `/blog/my-new-post/`.
2. Edit the frontmatter at the top:

   ```yaml
   ---
   title: 'My new post'
   description: 'One sentence shown in the post list and RSS feed.'
   pubDate: 2026-12-20
   tags: ['notes']     # optional
   draft: true         # optional: visible in `npm run dev`, hidden on the live site
   ---
   ```

3. Write the post in Markdown below the frontmatter.
4. Remove `draft: true` when it's ready, then commit and push. The site redeploys automatically.

## Adding a project

Add a Markdown file to `src/content/projects/`:

```yaml
---
title: 'Project name'
description: 'One or two sentences for the card.'
date: 2026-12-01
tech: ['Python', 'React']
link: 'https://example.com'                  # optional live demo
repo: 'https://github.com/AkshPatel63/repo'  # optional source code
featured: true                               # optional: also show on the home page
---

Longer write-up goes here (shown on the project's own page).
```

Images go in `public/images/` and are referenced as `/images/name.png`.

## Customizing

- Name, tagline, nav and social links: `src/consts.ts`
- Colors and fonts: the variables at the top of `src/styles/global.css`
- About page: `src/pages/about.astro`

## Deploying

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: in the GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
The repo is named `AkshPatel63.github.io` so the site is served at https://akshpatel63.github.io.
