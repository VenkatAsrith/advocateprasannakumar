import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MobileDrawer } from './components/MobileDrawer';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DevelopersPage } from './pages/DevelopersPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PracticePage } from './pages/PracticePage';
import { RecordsPage } from './pages/RecordsPage';
import { SitemapPage } from './pages/SitemapPage';
import { VideosPage } from './pages/VideosPage';

interface PageMeta {
  title: string;
  description: string;
  keywords: string;
}

const SITE_ORIGIN = 'https://venkatasrith.github.io/advocateprasannakumar';

const DEFAULT_KEYWORDS =
  'Nomula Prasanna Kumar, Nomula Prasanna Kumar P, Advocate Nomula Prasanna Kumar, Nomula Law Firm, Nomula Advocate, best advocate near me, advocate near me, best lawyer near me, high court advocate near me, Uppal advocate, Kukatpally court advocate, Rajendranagar court advocate, LB Nagar court advocate, Nampally court advocate, Medchal court advocate, Malkajgiri court advocate, Hyderabad advocate';

const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Advocate Nomula Prasanna Kumar P | Nomula Law Firm — High Court Advocate, Hyderabad & Telangana',
    description:
      'Advocate Nomula Prasanna Kumar P (LL.B., M.C.J.) — Nomula Law Firm. High Court Advocate with 10+ years of experience serving the High Court for the State of Telangana, Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri Courts. NDPS Narcotics Specialist.',
    keywords: DEFAULT_KEYWORDS,
  },
  '/about': {
    title: 'About Advocate Nomula Prasanna Kumar P | Nomula Law Firm — Hyderabad & Telangana',
    description:
      'Profile of Advocate Nomula Prasanna Kumar P (LL.B., M.C.J.), founder of Nomula Law Firm, 10+ years standing at the High Court for the State of Telangana, NDPS Narcotics Specialist, Uppal chamber.',
    keywords:
      'Nomula Prasanna Kumar, Nomula Prasanna Kumar P, Advocate Nomula Prasanna Kumar, LL.B. MCJ advocate, High Court advocate Telangana, NDPS specialist Hyderabad, best advocate near me',
  },
  '/practice': {
    title: 'Areas of Practice — Nomula Prasanna Kumar P | NDPS, Cybercrime, CGST, Customs, CBI | Nomula Law Firm',
    description:
      'Practice domains of Advocate Nomula Prasanna Kumar P & Nomula Law Firm: NDPS Narcotics Specialist, Constitutional Writs, Criminal Law, Cybercrime, CGST, Customs, CBI Defence, Civil, Family, NI Act & Legal Endorsements.',
    keywords:
      'Nomula Prasanna Kumar P practice areas, NDPS advocate near me, cybercrime lawyer near me, CGST advocate Hyderabad, customs advocate Telangana, CBI defence advocate Hyderabad, criminal lawyer near me, legal endorsements Uppal',
  },
  '/experience': {
    title: 'Experience & Courts — Advocate Nomula Prasanna Kumar P | High Court, Kukatpally, Nampally, LB Nagar',
    description:
      '10+ years of litigation by Advocate Nomula Prasanna Kumar P before the High Court for the State of Telangana, Nampally, Kukatpally, Rajendranagar, LB Nagar Ranga Reddy, Uppal, Medchal & Malkajgiri Courts.',
    keywords:
      'Nomula Prasanna Kumar P experience, High Court for the State of Telangana advocate, Kukatpally court advocate, Nampally criminal court advocate, LB Nagar Ranga Reddy court advocate, Rajendranagar court advocate, Medchal Malkajgiri advocate',
  },
  '/media': {
    title: 'Media Archive — Advocate Nomula Prasanna Kumar P | Nomula Law Firm',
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
    title: 'WhatsApp Enquiry & Contact — Advocate Nomula Prasanna Kumar P | Nomula Law Firm Uppal',
    description:
      'Contact Advocate Nomula Prasanna Kumar P & Nomula Law Firm on WhatsApp (+91 9866769461) or visit # 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039.',
    keywords:
      'Nomula Prasanna Kumar contact, Nomula Law Firm Uppal, advocate near Uppal, advocate WhatsApp Hyderabad, 9866769461, lawyer near me Uppal',
  },
  '/disclaimer': {
    title: 'Copyright & Disclaimer — Nomula Law Firm | Advocate Nomula Prasanna Kumar P',
    description:
      'Bar Council of India informational notice, legal disclaimer, and copyright protection for Nomula Law Firm.',
    keywords: 'Nomula Law Firm disclaimer, Bar Council of India notice, copyright',
  },
  '/sitemap': {
    title: 'Sitemap — Advocate Nomula Prasanna Kumar P | Nomula Law Firm & Telangana Courts',
    description:
      'Complete sitemap for Advocate Nomula Prasanna Kumar P and Nomula Law Firm covering all Telangana court jurisdictions: High Court, Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri.',
    keywords: DEFAULT_KEYWORDS,
  },
  '/developers': {
    title: 'Venkat Asrith & Sunny Pendela — Web Developers | Nomula Law Firm',
    description:
      'Web engineering and React TypeScript development by Venkat Asrith and Sunny Pendela for Nomula Law Firm — Advocate Nomula Prasanna Kumar P.',
    keywords:
      'Venkat Asrith, Sunny Pendela, Venkat Asrith web developer, Sunny Pendela web developer, React TypeScript developer Hyderabad, Nomula Law Firm developers',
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

function AppShell() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('is-modal-open', isDrawerOpen);
    return () => document.body.classList.remove('is-modal-open');
  }, [isDrawerOpen]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      <main className="app-main" id="main-content">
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
