import { Link } from 'react-router-dom';
import { PageNavBar } from '../components/PageNavBar';
import {
  COURT_JURISDICTIONS,
  NAV_ITEMS,
  PRACTICE_AREAS,
  SITE_INFO,
} from '../data/profileData';

export function SitemapPage() {
  return (
    <section className="section page-section page-fade" aria-labelledby="sitemap-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">SITE ARCHITECTURE &amp; JURISDICTIONS</p>
            <h1 className="section-title" id="sitemap-heading">
              Sitemap — Advocate Nomula Prasanna Kumar P
            </h1>
          </div>
          <p className="section-lead">
            Complete directory of pages, practice areas, and Telangana court jurisdictions for <strong>Advocate {SITE_INFO.brandName}</strong> and <strong>{SITE_INFO.firmName}</strong> (LL.B., M.C.J., High Court Advocate).
          </p>
        </div>

        <div className="sitemap-grid">
          <div className="sitemap-block">
            <h2 className="narrative-heading">Primary &amp; Utility Pages</h2>
            <ul className="sitemap-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="sitemap-link">
                    <span>&sect;</span> {item.mobileLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/disclaimer" className="sitemap-link">
                  <span>&sect;</span> Copyright &amp; Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/developers" className="sitemap-link">
                  <span>&sect;</span> Developers
                </Link>
              </li>
              <li>
                <a href={`${import.meta.env.BASE_URL}sitemap.xml`} className="sitemap-link">
                  <span>XML</span> XML Sitemap
                </a>
              </li>
            </ul>
          </div>

          <div className="sitemap-block">
            <h2 className="narrative-heading">Practice Areas — {SITE_INFO.firmName}</h2>
            <ul className="sitemap-list">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <Link to={`/practice?open=${area.id}`} className="sitemap-link">
                    <span>&sect;</span> {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sitemap-block sitemap-block-wide">
            <h2 className="narrative-heading">
              Advocate {SITE_INFO.brandName} — Courts &amp; Jurisdictions Served
            </h2>
            <p className="sitemap-note">
              Advocate {SITE_INFO.brandName} (Nomula Prasanna Kumar) and {SITE_INFO.firmName} legal associates represent clients across Hyderabad and surrounding Telangana court jurisdictions:
            </p>
            <ul className="jurisdiction-tags">
              {COURT_JURISDICTIONS.map((place) => (
                <li key={place} className="jurisdiction-tag">
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <PageNavBar
          prev={{ label: 'Home', path: '/' }}
          next={{ label: 'Areas of Practice', path: '/practice' }}
        />
      </div>
    </section>
  );
}
