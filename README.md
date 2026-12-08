# Harsh Majmundar — Portfolio

A responsive developer portfolio built with React, TypeScript, Vite and Framer Motion. It features three projects with links to their source materials and a chart from the original mobile analysis notebook.

## Run locally

Use Node.js 22 and npm to match the Vercel build.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Customize

- Update links, skills and credentials in `src/data/portfolio.ts`.
- Edit the hero, project case studies and About section in `src/components/`.
- The preview, logo and public résumé are in `public/`.

## Deploy to Vercel

Import the repository in Vercel and select the directory containing `package.json` as the project root. The included `vercel.json` selects Vite, installs dependencies from the lockfile, and builds the static site into `dist/`. The app uses no environment variables.
