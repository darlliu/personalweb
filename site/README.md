# Yu Liu's personal website

An Astro static website with a deep-sea palette, abstract SVG waves, responsive layouts, restrained motion, a Markdown blog, a research archive, and shareable artifacts. The legacy Clojure app remains in the parent repository for rollback.

## Run and build

Use Node.js 24 LTS and a current npm (10+). This computer's default Node 14/npm 6 are too old; install a current Node version or use the Codex bundled Node runtime.

```sh
cd site
npm ci
npm run dev
```

The dev server prints its local URL. To build and check the production output:

```sh
npm run build
npm run verify
npm run preview
```

`dist/` is the complete deployable site. No Node process, JVM, database, or backend service is required at runtime. Serve it using Cloudflare Pages or any static host.

## Update content

| Content | Source |
| --- | --- |
| Profile and experience | `src/data/profile.ts`, `src/pages/about.astro` |
| Homepage layout and copy | `src/pages/index.astro` |
| Papers | `src/data/publications.ts` |
| Blog posts | `src/content/blog/*.md` |
| Abstract hero artwork | `src/components/OceanField.astro` |
| Shared files | `public/` |
| Artifact cards | `src/pages/library.astro` |
| Theme and responsive behavior | `src/styles/global.css` |

Add a post in `src/content/blog/my-post.md`:

```markdown
---
title: "A useful title"
date: "2026-11-21"
slug: my-post
description: "A short, specific description."
category: Engineering
draft: false
---

Write the post in Markdown here.
```

It will appear at `/blog/my-post/`, in the writing index, RSS feed, and sitemap on the next build. `draft: true` excludes a post from the build and feeds. Keep published slugs stable. Dates are interpreted consistently in UTC. The homepage automatically selects the latest published post and its date. Use `featuredTitle` for an optional shorter homepage headline and `featuredImage` for an optional asset under `/images/`.

Use `seoTitle` for an optional search title. A `socialImage` with `path` and `alt` sets the article's link preview. The scaling essay uses generated graphics. To regenerate them, run `python scripts/build-scaling-figures.py` from `site/` with Matplotlib and Pillow installed.

To share an artifact, add a file to `public/artifacts/` and a corresponding card to `src/pages/library.astro`. Files retain their paths in the built site. For a paper, add its PDF under `public/pdf/` and its metadata to the publication data file. Keep individual files under Cloudflare Pages' 25 MiB limit; larger future assets can live in object storage under a subdomain.

## Résumé

`public/pdf/cv.pdf` is the public résumé. The editable LaTeX source at `resume/main.tex` follows the owner's template, including its Charter font, section order, and layout. The contact line uses the public website and profile links.

The November 2026 update reconciles this résumé against later career evidence: Google Tech Impact Award (2024), Ads Tech Impact Award (2023), and SAGE Excellence Award, Innovation, First Runner-Up (Q1 2025). Wording distinguishes applying established techniques, individual implementation, co-leadership, and live experimentation.

To regenerate it after editing `resume/main.tex`, run these commands from `site/` in PowerShell with Tectonic installed:

```powershell
New-Item -ItemType Directory -Force tmp/resume-template | Out-Null
tectonic --untrusted --outdir tmp/resume-template resume/main.tex
Copy-Item -LiteralPath tmp/resume-template/main.pdf -Destination public/pdf/cv.pdf
```

The website build uses the checked-in PDF. Check the compiled PDF before copying it into `public/pdf/`.

## Compatibility and accessibility

- Responsive layouts from narrow phones through desktop; a mobile navigation menu with Escape-to-close behavior.
- Real HTML links and static content work without JavaScript. Mobile navigation remains visible if scripts are disabled. Search/filter controls are only shown when scripts work.
- Short hover and intersection-based reveal transitions, plus two native SVG paths that draw once over 2.8 and 3.4 seconds. No scroll interception, parallax, background video, continuous animation, or animation package. `prefers-reduced-motion` disables movement.
- Semantic landmarks, one main heading per page, visible keyboard focus, a skip link, labels, descriptive links, and live filter-result announcements.
- System-font fallbacks keep the layout usable when the optional Google Fonts request is unavailable.
- The preserved Bayesian editor is a separate desktop-oriented canvas application. The outer site is mobile friendly; the existing editor has a landscape/full-screen recommendation on phones. It needs JavaScript/WebAssembly and its existing D3 dependency.

## Content decisions

- Use the bilingual identity **Yu Liu · 刘昱**, a specific ML/research descriptor, and consistent links to GitHub `darlliu`, LinkedIn, and Google Scholar.
- Person structured data, canonical URLs, social previews, RSS, and a sitemap all use the retained domain, `https://yuliublog.com`.
- The existing GoatCounter account receives visits on `yuliublog.com` and `www.yuliublog.com`. Local and hosted previews skip the tracking script.
- Retained the Bayesian builder writeup, 15 research PDFs, the diving photograph, and the Bayesian builder.
- The 2006 corticotrophin-releasing-hormone paper was excluded after the owner confirmed the name mismatch. The archive reports its actual 15 papers rather than repeating the portfolio's 16-paper total or citation metrics.
- Comments from the old database are not imported and there is no new comment submission endpoint. Export the database before retiring the legacy server; see the migration guide.
- The blog replaces the notebook section. Former notebook URLs redirect to `/writing/`.
- Full transcriptions, personal career notes, and the private career-achievement PDF live outside `site/`, in the root Git-ignored `private-notes/` folder. They are not deployment assets. Keep that separation when preparing future artifacts.

See [MIGRATION.md](MIGRATION.md) for the deployment settings, domain cutover, SSL, verification, and rollback steps.
