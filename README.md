# Thalapakatti — Dindigul Biryani Since 1957

A single-page, editorial-style restaurant website built with **Nuxt 3**, **Vue 3**, **TypeScript**, and **Tailwind CSS**.

## Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000/`.

## Static Build & GitHub Pages Deployment

The site is configured for GitHub Pages under `/Siddharth_Intern/`:

```bash
NUXT_APP_BASE_URL=/Siddharth_Intern/ npx nuxt generate
```

Static output is generated in `.output/public` and deployed automatically via `.github/workflows/deploy.yml` on pushes to `main`.
