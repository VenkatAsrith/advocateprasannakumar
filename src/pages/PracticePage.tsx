import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageNavBar } from '../components/PageNavBar';
import { PRACTICE_AREAS } from '../data/profileData';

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
                    <span className="practice-acc-title">{area.title}</span>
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
