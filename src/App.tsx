import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MobileDrawer } from './components/MobileDrawer';
import { SearchModal } from './components/SearchModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const PracticePage = lazy(() => import('./pages/PracticePage').then((m) => ({ default: m.PracticePage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })));
const RecordsPage = lazy(() => import('./pages/RecordsPage').then((m) => ({ default: m.RecordsPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const VideosPage = lazy(() => import('./pages/VideosPage').then((m) => ({ default: m.VideosPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })));
const DevelopersPage = lazy(() => import('./pages/DevelopersPage').then((m) => ({ default: m.DevelopersPage })));
const SitemapPage = lazy(() => import('./pages/SitemapPage').then((m) => ({ default: m.SitemapPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

interface PageMeta {
  title: string;
  description: string;
  keywords: string;
}

const SITE_ORIGIN = 'https://nomulalawfirm.in';

const DEFAULT_KEYWORDS =
  'Nomula Prasanna Kumar, Nomula Prasanna Kumar P, Advocate Nomula Prasanna Kumar, Advocate Prasanna, Prasanna Kumar Advocate, Nomula Law Firm, best advocates, best lawyers, best associates near me, best advocates near me, best lawyers near me, best legal associates near me, Uppal advocate, Kukatpally court advocate, Rajendranagar court advocate, LB Nagar court advocate, Nampally court advocate, Medchal court advocate, Malkajgiri court advocate, Hyderabad advocate';

const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Advocate Nomula Prasanna Kumar P | Best Advocates, Best Lawyers & Associates Near Me | Hyderabad & Telangana',
    description:
      'Advocate Nomula Prasanna Kumar P (Prasanna Kumar, LL.B., M.C.J.) — Nomula Law Firm. Among the best advocates, best lawyers & best associates near Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri. Supreme Court, High Court Telangana & District Courts.',
    keywords: DEFAULT_KEYWORDS,
  },
  '/about': {
    title: 'About Advocate Nomula Prasanna Kumar P (Prasanna) | Best Advocates & Lawyers Near Me — Nomula Law Firm',
    description:
      'Profile of Advocate Nomula Prasanna Kumar P (Prasanna Kumar, LL.B., M.C.J.), founder of Nomula Law Firm, more than a decade of standing at High Court Telangana, NDPS Narcotics, Uppal & Kukatpally chambers.',
    keywords:
      'Nomula Prasanna Kumar, Nomula Prasanna Kumar P, Advocate Prasanna, Prasanna Kumar lawyer, best advocates near me, best lawyers near me, best associates near me, High Court advocate Telangana, NDPS specialist Hyderabad',
  },
  '/practice': {
    title: 'Areas of Practice — Nomula Prasanna Kumar P | Best Lawyers & Associates Near Me | NDPS, Cybercrime, CGST, Customs, CBI',
    description:
      'Best legal associates & advocates near Hyderabad, Uppal, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri: NDPS Narcotics Specialist, Constitutional Writs, Criminal Law, Cybercrime, CGST, Customs, CBI, Civil, Family, NI Act & Endorsements.',
    keywords:
      'best advocates, best lawyers, best associates near me, Prasanna Kumar practice areas, NDPS advocate near me, cybercrime lawyer near me, CGST advocate Hyderabad, customs advocate Telangana, CBI defence advocate Hyderabad, criminal lawyer near me, legal endorsements Uppal',
  },
  '/experience': {
    title: 'Courts & Experience — Advocate Nomula Prasanna Kumar P | Supreme Court, High Court, Kukatpally, Rajendranagar, Uppal, Medchal & Malkajgiri',
    description:
      'More than a decade of litigation by Advocate Nomula Prasanna Kumar P (Prasanna) before Supreme Court of India, High Court for the State of Telangana, Rajendranagar, Uppal, Kukatpally, Medchal, Malkajgiri, LB Nagar & Nampally Courts.',
    keywords:
      'Nomula Prasanna Kumar P experience, best advocates in Hyderabad, best lawyers near me, Supreme Court advocate, High Court Telangana advocate, Kukatpally court advocate, Rajendranagar court advocate, Uppal court advocate, Medchal Malkajgiri advocate, Nampally LB Nagar court advocate',
  },
  '/media': {
    title: 'Media Archive — Advocate Nomula Prasanna Kumar P | Nomula Law Firm Hyderabad & Uppal',
    description:
      'Photographs of Advocate Nomula Prasanna Kumar P at the High Court for the State of Telangana and the Nomula Law Firm chamber in Uppal, Hyderabad.',
    keywords:
      'Nomula Prasanna Kumar P photos, Nomula Law Firm media, High Court Telangana advocate photos, Uppal law firm chamber',
  },
  '/gallery': {
    title: 'Public Activities & Gallery — Nomula Law Firm | Advocate Nomula Prasanna Kumar P',
    description:
      'High Court appearances, chamber gallery, and @nomula_law_firm.hyd updates from Advocate Nomula Prasanna Kumar P.',
    keywords:
      'Nomula Law Firm gallery, Nomula Prasanna Kumar gallery, @nomula_law_firm.hyd, High Court advocate Hyderabad',
  },
  '/videos': {
    title: 'Videos & Legal Briefings — Advocate Nomula Prasanna Kumar P | Nomula Law Firm',
    description:
      'Recorded legal awareness briefings and public commentary by Advocate Nomula Prasanna Kumar P of Nomula Law Firm.',
    keywords:
      'Nomula Prasanna Kumar P videos, Nomula Law Firm YouTube, legal awareness Telangana, Advocate Nomula Prasanna Kumar P',
  },
  '/contact': {
    title: 'Contact Best Advocates & Associates Near Me — Uppal, Kukatpally, Rajendranagar, Medchal, Malkajgiri | Nomula Law Firm',
    description:
      'Contact Advocate Nomula Prasanna Kumar P (Prasanna) & Nomula Law Firm Head Office (Uppal) and branches in Kukatpally, Rajendranagar, Medchal & Malkajgiri. WhatsApp +91 91823 69461 | 9866769461 | 6301142868 | 8374389299.',
    keywords:
      'best advocates near me, best lawyers near me, best associates near me, Prasanna Kumar advocate contact, Nomula Law Firm Uppal, Nomula Law Firm Kukatpally, advocate near Uppal, advocate near Kukatpally, advocate near Rajendranagar, advocate near Medchal Malkajgiri',
  },
  '/disclaimer': {
    title: 'Copyright & Disclaimer — Nomula Law Firm | Advocate Nomula Prasanna Kumar P',
    description:
      'Bar Council of India informational notice, legal disclaimer, and copyright protection for Nomula Law Firm.',
    keywords: 'Nomula Law Firm disclaimer, Bar Council of India notice, copyright',
  },
  '/sitemap': {
    title: 'Sitemap — Advocate Nomula Prasanna Kumar P | Best Advocates & Courts Near Uppal, Kukatpally, Rajendranagar, Medchal, Malkajgiri',
    description:
      'Complete sitemap for Advocate Nomula Prasanna Kumar P and Nomula Law Firm covering Supreme Court, High Court, Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri.',
    keywords: DEFAULT_KEYWORDS,
  },
  '/developers': {
    title: 'Venkat Asrith & Sunny Pendela — Web Developers | LinkedIn Profiles | Nomula Law Firm',
    description:
      'Web engineering and design by Venkat Asrith (linkedin.com/in/venkatasrith) and Sunny Pendela (linkedin.com/in/sunny-pendela) — React, TypeScript & full-stack web developers for Nomula Law Firm.',
    keywords:
      'Venkat Asrith, Sunny Pendela, Venkat Asrith LinkedIn, Sunny Pendela LinkedIn, venkatasrith, sunny-pendela, Venkat Asrith web developer, Sunny Pendela web developer, React TypeScript developer Hyderabad, Nomula Law Firm developers',
  },
};

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const meta = PAGE_META[pathname] || {
      title: '404 Page Not Found — Nomula Law Firm',
      description: 'The requested page was not found on the Nomula Law Firm website.',
      keywords: DEFAULT_KEYWORDS,
    };

    const canonicalHref = pathname === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${pathname}`;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalHref);
    }

    document.title = meta.title;
    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[name="keywords"]', meta.keywords);
    setMetaTag('meta[property="og:url"]', canonicalHref);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
    setMetaTag('meta[name="twitter:title"]', meta.title);
    setMetaTag('meta[name="twitter:description"]', meta.description);
  }, [pathname]);

  return null;
}

function RouteFallback() {
  return (
    <div className="container page-loading" role="status" aria-live="polite">
      Loading page…
    </div>
  );
}

function AppShell() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('is-modal-open', isDrawerOpen);
    return () => document.body.classList.remove('is-modal-open');
  }, [isDrawerOpen]);

  useEffect(() => {
    function handleShortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsDrawerOpen(false);
        setIsSearchOpen(true);
      }
    }

    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <main className="app-main" id="main-content">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/media" element={<RecordsPage />} />
            <Route path="/records" element={<Navigate to="/media" replace />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/copyright" element={<Navigate to="/disclaimer" replace />} />
            <Route path="/sitemap" element={<SitemapPage />} />
            <Route path="/developers" element={<DevelopersPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RouteEffects />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
