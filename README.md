# Nomula Law Firm — Advocate Nomula Prasanna Kumar P

Official web platform for **Nomula Law Firm**, led by **Advocate Nomula Prasanna Kumar P** (`LL.B., M.C.J.`), High Court Advocate practising with 10+ years of experience before the **High Court for the State of Telangana** and District & Sessions Courts across **Hyderabad, Uppal, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal, and Malkajgiri**.

## Verified Links

- **GitHub Repository:** https://github.com/VenkatAsrith/advocateprasannakumar
- **GitHub Actions CI/CD:** https://github.com/VenkatAsrith/advocateprasannakumar/actions
- **GitHub Pages Live URL (after enabling Pages Source → GitHub Actions):** https://venkatasrith.github.io/advocateprasannakumar/
- **Instagram:** https://www.instagram.com/nomula_law_firm.hyd?evlk=MTk2ZGM5dWE1NmNneg==

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router DOM 7, Vite 6
- **Styling:** Custom editorial Gold, Black & White CSS (`src/styles/style.css`) with `Cormorant Garamond` and `Inter` typography
- **SEO & Discovery:** Dynamic per-route `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<link rel="canonical">`, Open Graph, Twitter Card, Schema.org `@graph` (`Person`, `LegalService`, `WebSite`), `public/sitemap.xml` (with `<image:image>` entries), and `public/robots.txt`

## Project Structure

```text
advocateprasannakumar/
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── ci.yml          # Typecheck, build, asset check & preview smoke test
│       └── deploy.yml      # GitHub Pages build & deployment pipeline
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
│       ├── media/
│       └── videos/
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── vite-env.d.ts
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

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## GitHub Actions CI/CD & Deployment Setup

1. **CI Workflow (`.github/workflows/ci.yml`)**
   - Triggers on `push` and `pull_request` to `main` / `master`.
   - Runs `npm ci`, `npm run typecheck`, `npm run build`, verifies static assets, smoke-tests `vite preview`, and uploads the `dist` artifact.

2. **Deploy Workflow (`.github/workflows/deploy.yml`)**
   - Triggers automatically on every `push` to `main` / `master` (or manually via **Actions → Deploy to GitHub Pages → Run workflow**).
   - Builds with the GitHub Pages `base_path`, syncs `dist/sitemap.xml` and `dist/robots.txt` to the live URL, creates per-route `.html` entrypoints and `404.html` for React Router SPA routing, and deploys via `actions/deploy-pages@v4`.
   - **Required one-time GitHub setting:** Open https://github.com/VenkatAsrith/advocateprasannakumar/settings/pages and under **Build and deployment → Source**, select **GitHub Actions**. Once enabled, every push to `main` deploys automatically to `https://venkatasrith.github.io/advocateprasannakumar/`.

3. **Dependabot (`.github/dependabot.yml`)**
   - Checks weekly for `npm` and `github-actions` dependency updates.

## Chamber Contact

- **Address:** `# 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039`
- **Phone / WhatsApp:** `9866769461`, `6301142868`, `8374389299`
- **Email:** `nomulalawfirm@gmail.com`

## Developers

- **Venkat Asrith** — https://www.linkedin.com/in/venkatasrith
- **Sunny Pendela** — https://www.linkedin.com/in/sunny-pendela/
