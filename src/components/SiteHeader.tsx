import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS, SITE_INFO } from '../data/profileData';

interface SiteHeaderProps {
  onOpenDrawer: () => void;
  isDrawerOpen: boolean;
}

export function SiteHeader({ onOpenDrawer, isDrawerOpen }: SiteHeaderProps) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollPercent(percent);
      setIsScrolled(scrollTop > 16);
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const navLinks = NAV_ITEMS.filter((item) => item.path !== '/');

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollPercent.toFixed(2)}%` }}
        />
      </div>

      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-mark" aria-label="Advocate Nomula Prasanna Kumar P — Home">
            <img
              src={SITE_INFO.logoSrc}
              alt={SITE_INFO.firmTitle}
              className="brand-logo"
              width={48}
              height={48}
            />
            <span className="brand-text">
              <span className="brand-name">{SITE_INFO.brandName}</span>
              <span className="brand-role">{SITE_INFO.brandRole}</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <ul className="nav-list">
              {navLinks.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `nav-link${item.isCta ? ' nav-link-cta' : ''}${isActive ? ' is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-drawer"
            onClick={onOpenDrawer}
          >
            <span className="menu-toggle-label">Menu</span>
            <span className="menu-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>
    </>
  );
}
