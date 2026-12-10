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

        <div className="footer-meta-bar">
          <p className="footer-copy-line">
            &copy; 2026 Nomula Law Firm. All rights reserved.
          </p>

          <div className="footer-utility-links">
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
