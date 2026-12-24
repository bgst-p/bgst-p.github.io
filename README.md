# Bagas Satria Pambudi — Profile Hub

A single-column personal "Linktree-plus" portfolio and links page built with **SvelteKit (Svelte 5 Runes)**, **TypeScript**, **Tailwind CSS**, and **`@sveltejs/adapter-static`**. Deployed automatically to **GitHub Pages** via GitHub Actions.

**Live site:** [bgst-p.github.io](https://bgst-p.github.io/)

## Features

- **Elevated Profile Hero Card** — Bannered header card with a large overlapping avatar, handle pill (`@bgst-p`), and live availability indicator.
- **Quick Action Links** — Direct links to GitHub and LinkedIn, one-click **Email** copy to clipboard (with fallback to `mailto:`), and a **Share** button using the Web Share API with clipboard fallback.
- **Filterable Project Showcase** — Filter tabs (`All`, `Browser Tools`, `Client Work`) with live item counts and custom icons per project.
- **Responsive Project Drawer** — Tapping any project card opens a **bottom sheet** on mobile and a **centered modal** on desktop showing the description, key highlights, tech tags, live demo, and source links (`Escape` & backdrop click to close, with body scroll lock).
- **Data-Driven Configuration** — All profile metadata, social links, and project entries live in a single file (`src/lib/data/profile.ts`).
- **Static Prerendering & Social Meta** — Built with `prerender = true` so Open Graph and Twitter Card tags are included in the static HTML.

## Featured Projects

- **Browser Tools (Privacy-First, Zero Uploads)**
  - [Mini Media Converter](https://minimediaconverter.netlify.app/) — Self-hosted FFmpeg.wasm video & audio converter
  - [Zero-Knowledge File Encryptor](https://zeroknowledgefileencryptor.netlify.app/) — Client-side AES-256-GCM encryption with Web Crypto API
  - [PDF Toolkit](https://pdftoolkitwebworker.netlify.app/) — Merge, split, rotate, reorder PDFs, and convert images to PDF
  - [Local Data Studio](https://localdatastudio.netlify.app/) — In-browser CSV, Excel, and SQLite workbench
  - [WebP Image Converter WASM](https://webpimageconverterwasm.netlify.app/) — Batch WebP conversion & resizing via WebAssembly
- **Client Work**
  - [Depot Air Embun Lawu](https://embunlawu.netlify.app/) — Business profile landing page for an MSME in Solo, Indonesia

## Tech Stack

- [SvelteKit](https://svelte.dev) & Svelte 5 (Runes) with `@sveltejs/adapter-static`
- TypeScript & ESLint
- [Tailwind CSS](https://tailwindcss.com)
- GitHub Pages & GitHub Actions

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated build & GitHub Pages deploy
├── src/
│   ├── lib/
│   │   ├── assets/             # Avatar and favicon assets
│   │   ├── components/
│   │   │   └── ProjectDrawer.svelte
│   │   └── data/
│   │       └── profile.ts      # Centralized profile, social & project data
│   └── routes/
│       ├── +layout.svelte
│       ├── +layout.ts          # export const prerender = true
│       ├── +page.svelte        # Main Linktree-plus page
│       └── layout.css          # Tailwind CSS entry
├── static/
│   └── .nojekyll               # Prevents Jekyll from ignoring _app/
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

To verify types, lint rules, and the production build:

```bash
npx svelte-kit sync
npx svelte-check
npx eslint .
npm run build
npm run preview
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the static bundle into `build/` and publishes it to **GitHub Pages** (`Settings → Pages → Source: GitHub Actions`).

## License

The source code and layout structure are licensed under the [MIT License](./LICENSE). Personal assets (such as the profile photo, name, and biographical content) remain the property of Bagas Satria Pambudi and are not intended for reuse as someone else's personal identity.
