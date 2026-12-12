import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/profileData';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link to="/" className="footer-brand" aria-label="Nomula Law Firm — Home">
            <img
              src={SITE_INFO.logoSrc}
              alt={SITE_INFO.firmTitle}
              className="footer-logo"
              width={48}
              height={48}
            />
            <div>
              <p className="footer-name">NOMULA LAW FIRM</p>
              <p className="footer-designation">
                Advocate Nomula Prasanna Kumar P · LL.B., MCJ · Telangana
              </p>
            </div>
          </Link>
        </div>

        <div className="footer-contact-grid">
          <div className="footer-col">
            <p className="footer-col-title">Head Office (Uppal)</p>
            <p className="footer-col-text">{SITE_INFO.officeAddress}</p>
            <a
              href={SITE_INFO.uppalMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-map-link"
            >
              Get Directions — Uppal Head Office &#8599;
            </a>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Branches &amp; Court Chambers</p>
            <p className="footer-col-text">
              <strong>Kukatpally:</strong> {SITE_INFO.kukatpallyAddress}
            </p>
            <p className="footer-col-sub">
              Also serving: Rajendranagar · Medchal · Malkajgiri · LB Nagar · Nampally
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Contact Details</p>
            <p className="footer-col-text">
              Mobile / WhatsApp:{' '}
              <a href="tel:+919182369461" className="footer-link-inline">
                91823 69461
              </a>
            </p>
            <p className="footer-col-sub">
              Cell: 9866769461 · 6301142868 · 8374389299
            </p>
            <p className="footer-col-text">
              Email:{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="footer-link-inline">
                {SITE_INFO.email}
              </a>
            </p>
            <p className="footer-col-text">
              Instagram:{' '}
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link-inline"
              >
                {SITE_INFO.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        <div className="footer-meta-bar">
          <p className="footer-copy-line">
            &copy; 2026 Nomula Law Firm. All rights reserved.
          </p>

          <div className="footer-utility-links">
            <Link to="/contact" className="footer-utility-link">
              Contact &amp; Navigate
            </Link>
            <Link to="/disclaimer" className="footer-utility-link">
              Copyright &amp; Disclaimer
            </Link>
            <Link to="/developers" className="footer-utility-link">
              Developers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
