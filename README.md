# Nomula Law Firm — Advocate Nomula Prasanna Kumar P

An editorial legal web application for **Nomula Law Firm** (Advocate **Nomula Prasanna Kumar P**, LL.B., M.C.J., High Court Advocate, Telangana, India), built with **React**, **TypeScript**, **React Router**, and **Vite**.

## Project Structure

```text
advocateprasannakumar/
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── ci.yml          # Typecheck, build, asset check & preview smoke test
│       └── deploy.yml      # Automated GitHub Pages CD deployment
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── images/
│       │   ├── advocate.jpg
│       │   ├── logo.jpg
│       │   └── practice/
│       └── videos/
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── data/
    │   └── profileData.ts
    ├── styles/
    │   └── style.css
    ├── components/
    │   ├── LightboxModal.tsx
    │   ├── MobileDrawer.tsx
    │   ├── PageNavBar.tsx
    │   ├── SiteFooter.tsx
    │   ├── SiteHeader.tsx
    │   └── VideoModal.tsx
    └── pages/
        ├── HomePage.tsx
        ├── AboutPage.tsx
        ├── PracticePage.tsx
        ├── ExperiencePage.tsx
        ├── RecordsPage.tsx
        ├── GalleryPage.tsx
        ├── VideosPage.tsx
        ├── ContactPage.tsx
        ├── DisclaimerPage.tsx
        ├── DevelopersPage.tsx
        ├── SitemapPage.tsx
        └── NotFoundPage.tsx
```

## Development & Build

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## CI/CD (GitHub Actions)

- **CI ([.github/workflows/ci.yml](.github/workflows/ci.yml))**: Runs on pushes and pull requests to `main`/`master`. Executes `npm ci`, `npm run typecheck`, `npm run build`, verifies static assets, smoke-tests the `vite preview` server, and uploads the `dist` artifact.
- **CD ([.github/workflows/deploy.yml](.github/workflows/deploy.yml))**: Automatically builds with the configured GitHub Pages base path, generates `dist/404.html` for React Router SPA routing, and deploys to GitHub Pages on pushes to `main`/`master`. Enable **Settings → Pages → Source: GitHub Actions** in your GitHub repository to activate automatic deployment.
- **Dependabot ([.github/dependabot.yml](.github/dependabot.yml))**: Opens weekly dependency update PRs for `npm` packages and GitHub Actions.
