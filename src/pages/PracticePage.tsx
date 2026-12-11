import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageNavBar } from '../components/PageNavBar';
import { PRACTICE_AREAS, PracticeIconKey } from '../data/profileData';

function PracticeIcon({ kind }: { kind: PracticeIconKey }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (kind) {
    case 'ndps':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'constitutional':
      return (
        <svg {...props}>
          <path d="M3 21h18" />
          <path d="M5 21V9l7-5 7 5v12" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case 'criminal':
      return (
        <svg {...props}>
          <path d="M14.5 3.5l6 6-2 2-6-6 2-2z" />
          <path d="M11 7l6 6" />
          <path d="M3 21l7.5-7.5" />
          <path d="M2 20l2 2" />
        </svg>
      );
    case 'cybercrime':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case 'cgst':
      return (
        <svg {...props}>
          <path d="M4 21V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
          <path d="M2 21h20" />
          <path d="M8 10h8" />
          <path d="M8 14h5" />
        </svg>
      );
    case 'customs':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'cbi':
      return (
        <svg {...props}>
          <path d="M12 3v18" />
          <path d="M5 7h14" />
          <path d="M3 14h4l-2-7-2 7z" />
          <path d="M17 14h4l-2-7-2 7z" />
          <path d="M8 21h8" />
        </svg>
      );
    case 'civil':
      return (
        <svg {...props}>
          <path d="M3 10l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z" />
          <path d="M9 21V12h6v9" />
        </svg>
      );
    case 'family':
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="16" cy="9" r="2.5" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <path d="M15 14.5c2.8.4 5 2.7 5 5.5" />
        </svg>
      );
    case 'finance':
      return (
        <svg {...props}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'endorsements':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      );
    case 'statutory':
      return (
        <svg {...props}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
  }
}

export function PracticePage() {
  const [searchParams] = useSearchParams();
  const [expandedId, setExpandedId] = useState<string | null>(() => searchParams.get('open'));

  useEffect(() => {
    const requested = searchParams.get('open');
    if (requested) {
      setExpandedId(requested);
      const target = document.getElementById(`practice-${requested}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [searchParams]);

  function toggleItem(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section className="section page-section page-fade" aria-labelledby="practice-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">PRACTICE DOMAINS</p>
            <h1 className="section-title" id="practice-heading">
              Areas of Legal Practice
            </h1>
          </div>
          <p className="section-lead">
            Select any practice domain below to view detailed scope, statutory coverage, and courtroom representation across the High Court for the State of Telangana, Kukatpally Court, Special Courts, and District &amp; Sessions forums.
          </p>
        </div>

        <div className="practice-accordion" role="region" aria-label="Areas of Legal Practice">
          {PRACTICE_AREAS.map((area) => {
            const isOpen = expandedId === area.id;
            return (
              <article
                className={`practice-acc-item${isOpen ? ' is-open' : ''}`}
                id={`practice-${area.id}`}
                key={area.id}
              >
                <h2 className="practice-acc-heading">
                  <button
                    type="button"
                    className="practice-acc-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`practice-panel-${area.id}`}
                    onClick={() => toggleItem(area.id)}
                  >
                    <span className="practice-acc-title-wrap">
                      <span className="practice-acc-icon">
                        <PracticeIcon kind={area.icon} />
                      </span>
                      <span className="practice-acc-title">{area.title}</span>
                      {area.badge && <span className="practice-badge">{area.badge}</span>}
                    </span>
                    <span className="practice-acc-chevron" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h2>

                <div
                  id={`practice-panel-${area.id}`}
                  className="practice-acc-panel"
                  hidden={!isOpen}
                >
                  <div className="practice-acc-body">
                    <div className="practice-acc-media">
                      <img
                        src={area.image}
                        alt={area.imageAlt}
                        className="practice-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="practice-acc-text">
                      <p className="practice-desc">{area.description}</p>
                      <p className="practice-statutes">{area.statutes}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <PageNavBar
          prev={{ label: 'About the Advocate', path: '/about' }}
          next={{ label: 'Professional Experience', path: '/experience' }}
        />
      </div>
    </section>
  );
}
