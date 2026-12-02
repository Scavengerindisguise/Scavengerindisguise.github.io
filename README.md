# Shourya Dey Portfolio

Personal portfolio built with Next.js, React, and Tailwind CSS.

## Features

- Portfolio editor for personal data
- Responsive layout
- Dark mode
- Resume page with an embedded, downloadable PDF

## How to use

- Run `npm install`
- Run `npm run dev`
- To update the resume locally, open `/edit`, select the **Resume** tab, and save a PDF. It is stored as `data/resume.pdf`.

## Deployment

### GitHub Pages

1. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
2. Push to the `main` or `master` branch. The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the static site.

The workflow configures the correct base path for both user sites (`username.github.io`) and project sites (`username.github.io/repository`). It excludes the local-only editor and API routes, and publishes `data/resume.pdf` as a static asset.

The editor and API remain available locally. If they are already tracked by Git, untrack them once while keeping the files on your computer:

```sh
git rm --cached -r pages/api pages/edit.js
```

Commit that change and push. Future local edits to `data/portfolio.json` and `data/resume.pdf` can be committed and redeployed.
