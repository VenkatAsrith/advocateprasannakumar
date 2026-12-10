# Nomula Law Firm — Advocate Nomula Prasanna Kumar P

Official web platform for **Nomula Law Firm**, led by **Advocate Nomula Prasanna Kumar P** (`LL.B., M.C.J.`), High Court Advocate practising with 10+ years of experience before the **High Court for the State of Telangana** and District & Sessions Courts across **Hyderabad, Uppal, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal, and Malkajgiri**.

## Verified Links

- **Live Website:** https://nomulalawfirm.in/
- **XML Sitemap:** https://nomulalawfirm.in/sitemap.xml
- **GitHub Repository:** https://github.com/VenkatAsrith/advocateprasannakumar
- **GitHub Actions CI:** https://github.com/VenkatAsrith/advocateprasannakumar/actions
- **Instagram:** https://www.instagram.com/nomula_law_firm.hyd?evlk=MTk2ZGM5dWE1NmNneg==

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router DOM 7, Vite 6
- **Styling:** Custom editorial Gold, Black & White CSS (`src/styles/style.css`) with `Cormorant Garamond` and `Inter` typography
- **Hosting:** Cloudflare (Workers Static Assets / Pages) connected to GitHub `main`
- **SEO & Discovery:** Dynamic per-route `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<link rel="canonical">`, Open Graph, Twitter Card, Schema.org `@graph` (`Person`, `LegalService`, `WebSite`), `public/sitemap.xml` (with `<image:image>` entries), and `public/robots.txt`

## Project Structure

```text
advocateprasannakumar/
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       └── ci.yml          # Typecheck, build, asset check & preview smoke test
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

## Cloudflare Deployment & GitHub Actions CI

- **Cloudflare Build Settings:**
  - **Build command:** `npm run build`
  - **Output directory:** `dist`
  - **Environment variable:** `NODE_VERSION=22`
  - **SPA Routing:** Ensure **Single-Page Application (`single-page-application`)** handling is enabled for Workers Static Assets (or default SPA fallback on Cloudflare Pages).
- **GitHub Actions CI (`.github/workflows/ci.yml`):**
  - Triggers on every `push` and `pull_request` to `main` / `master`.
  - Runs `npm ci`, `npm run typecheck`, `npm run build`, verifies static assets, smoke-tests `vite preview`, and uploads the `dist` build artifact.
- **Dependabot (`.github/dependabot.yml`):**
  - Checks weekly for `npm` and `github-actions` dependency updates.

## Chamber Contact

- **Address:** `# 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039`
- **Phone / WhatsApp:** `9866769461`, `6301142868`, `8374389299`
- **Email:** `nomulalawfirm@gmail.com`

## Developers

- **Venkat Asrith** — https://www.linkedin.com/in/venkatasrith
- **Sunny Pendela** — https://www.linkedin.com/in/sunny-pendela/
