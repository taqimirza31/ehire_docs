# Documentation site — run & deploy

The user guides are published with **[VitePress](https://vitepress.dev/)**.

## Local development

```bash
npm install
npm run docs:dev
```

Open **http://localhost:5173**.

## Production build

```bash
npm run docs:build
npm run docs:preview
```

Output: **`docs/.vitepress/dist/`**

## Deploy on Vercel

1. Connect this repository at [vercel.com](https://vercel.com).
2. Settings are preconfigured in `vercel.json` at the repo root.
3. Deploy — each push auto-publishes.

No environment variables or database required.

## Project layout

```text
docs/
├── index.md                 # Home page
├── .vitepress/config.ts     # Nav, sidebar, logos, search
├── .vitepress/theme/        # Custom CSS + anchor scroll fix
├── public/                  # Logos
└── user-guide/              # Role guides
```
