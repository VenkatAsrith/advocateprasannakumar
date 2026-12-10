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
}

const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Nomula Law Firm — Best Advocate Near Me | High Court Advocate Hyderabad & Telangana',
    description:
      'Best advocate and legal associates near Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri. Nomula Law Firm led by High Court Advocate Nomula Prasanna Kumar P (LL.B., MCJ), 10+ years experience, NDPS Narcotics Specialist.',
  },
  '/about': {
    title: 'About Best High Court Advocate Near Me — Nomula Prasanna Kumar P | Nomula Law Firm',
    description:
      'Profile of High Court Advocate Nomula Prasanna Kumar P (LL.B., M.C.J.), 10+ years standing, NDPS Narcotics Specialist, chamber in Uppal, Hyderabad, Telangana.',
  },
  '/practice': {
    title: 'Practice Areas — Criminal, NDPS, Cybercrime, CGST, Customs, CBI Lawyer Near Me | Nomula Law Firm',
    description:
      'Legal representation near you in Hyderabad and Telangana: NDPS Narcotics Specialist, Constitutional Writs, Criminal Law, Cybercrime, CGST, Customs, CBI Defence, Civil, Family, NI Act, and Endorsements.',
  },
  '/experience': {
    title: 'Experience & Courts Near Me — High Court, Kukatpally, Nampally, LB Nagar | Nomula Law Firm',
    description:
      '10+ years of litigation before the High Court for the State of Telangana, Nampally, Kukatpally, Rajendranagar, LB Nagar Ranga Reddy, Uppal, Medchal & Malkajgiri Courts.',
  },
  '/media': {
    title: 'Media Archive — Nomula Law Firm',
    description:
      'Photographs of the High Court for the State of Telangana and Nomula Law Firm chamber in Uppal, Hyderabad.',
  },
  '/gallery': {
    title: 'Public Activities & Gallery — Nomula Law Firm',
    description:
      'High Court appearances, chamber gallery, and @nomula_law_firm.hyd updates.',
  },
  '/videos': {
    title: 'Videos & Legal Briefings — Nomula Law Firm',
    description:
      'Recorded legal awareness briefings and public commentary by Advocate Nomula Prasanna Kumar P.',
  },
  '/contact': {
    title: 'Contact Advocate Near Uppal, Hyderabad — Nomula Law Firm',
    description:
      'Contact Nomula Law Firm at # 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039. Call 9866769461, 6301142868, 8374389299 or email nomulalawfirm@gmail.com.',
  },
  '/disclaimer': {
    title: 'Copyright & Disclaimer — Nomula Law Firm',
    description:
      'Bar Council of India informational notice, legal disclaimer, and copyright protection for Nomula Law Firm.',
  },
  '/sitemap': {
    title: 'Sitemap & Telangana Court Jurisdictions — Nomula Law Firm',
    description:
      'Directory of pages, legal practice areas, and Telangana court jurisdictions including Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal, and Malkajgiri.',
  },
  '/developers': {
    title: 'Developers — Nomula Law Firm',
    description:
      'Web engineering credits for the Nomula Law Firm website: Venkat Asrith and Sunny Pendela.',
  },
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const meta = PAGE_META[pathname] || {
      title: '404 Page Not Found — Nomula Law Firm',
      description:
        'The requested page was not found on the Nomula Law Firm website.',
    };
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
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
