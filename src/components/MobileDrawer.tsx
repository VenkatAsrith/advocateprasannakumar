import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, SITE_INFO } from '../data/profileData';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileDrawer({ isOpen, onClose, onOpenSearch }: MobileDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`mobile-drawer${isOpen ? ' is-open' : ''}`}
      id="mobile-drawer"
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="mobile-drawer-inner">
        <div className="mobile-drawer-header">
          <span className="drawer-kicker">INDEX</span>
          <div className="drawer-header-actions">
            <button
              type="button"
              className="drawer-search-btn"
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
            >
              Search
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              className="drawer-close"
              aria-label="Close navigation menu"
              onClick={onClose}
            >
              Close &times;
            </button>
          </div>
        </div>

        <nav aria-label="Mobile Navigation Links">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}
                  onClick={onClose}
                >
                  <span>{item.index}</span> {item.mobileLabel}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer-footer">
          <p className="drawer-meta">{SITE_INFO.firmName} · {SITE_INFO.instagramHandle}</p>
        </div>
      </div>
    </div>
  );
}
