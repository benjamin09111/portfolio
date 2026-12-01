# Portfolio — Benjamín Morales Pizarro

Personal portfolio of a Full Stack Developer building AI agents, built with Next.js (App Router), TypeScript and CSS.

## Features

- **Bilingual content**: instant English / Spanish toggle for all content, not only labels.
- **Content in JSON**: everything visitors read lives in `src/data/portfolio.json` and `src/data/translations.json`, validated with Zod.
- **Case studies**: a static page per project at `/projects/[slug]`.
- **Machine-readable**: `/portfolio.md`, `/llms.txt`, JSON-LD, sitemap and Open Graph image.
- **Accessibility and security**: semantic dialogs, keyboard trapping in the mobile menu, strict security headers and automated checks.

## Editing content

Edit `src/data/portfolio.json`. Every text has an English and a Spanish version:

```json
"role": { "en": "Full Stack Developer · AI Agents", "es": "Full Stack Developer · Agentes de IA" }
```

Run `npm run content:check` to see which fields are still missing.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and verification

```bash
npm run build
npm run verify
```
