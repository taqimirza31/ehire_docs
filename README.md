# eHire Documentation

User documentation site for **eHire** — the LDP Logistics HR platform.

Built with [VitePress](https://vitepress.dev/).

## Local development

```bash
npm install
npm run docs:dev
```

Open http://localhost:5173

## Build

```bash
npm run docs:build
npm run docs:preview
```

## Deploy (Vercel)

This repo is configured for [Vercel](https://vercel.com) via `vercel.json`:

- **Build command:** `npm run docs:build`
- **Output directory:** `docs/.vitepress/dist`

Connect the GitHub repo and deploy — no environment variables required.
