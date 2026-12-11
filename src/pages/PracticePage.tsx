import { PageNavBar } from '../components/PageNavBar';
import { PRACTICE_AREAS } from '../data/profileData';

export function PracticePage() {
  return (
    <section className="section page-section page-fade" aria-labelledby="practice-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">02 / PRACTICE DOMAINS</p>
            <h1 className="section-title" id="practice-heading">
              Areas of Legal Practice
            </h1>
          </div>
          <p className="section-lead">
            Specialized representation across the High Court for the State of Telangana, Kukatpally Court, Special Courts, and District &amp; Sessions forums. Presented strictly for informational reference.
          </p>
        </div>

        <div className="practice-grid">
          {PRACTICE_AREAS.map((area) => (
            <article className="practice-item" key={area.number}>
              <div className="practice-media">
                <img
                  src={area.image}
                  alt={area.imageAlt}
                  className="practice-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="practice-content">
                <div className="practice-head-row">
                  <span className="practice-num" aria-hidden="true">
                    {area.number}
                  </span>
                  {area.badge && <span className="practice-badge">{area.badge}</span>}
                </div>
                <h2 className="practice-title">{area.title}</h2>
                <p className="practice-desc">{area.description}</p>
                <p className="practice-statutes">{area.statutes}</p>
              </div>
            </article>
          ))}
        </div>

        <PageNavBar
          prev={{ label: 'About the Advocate', path: '/about' }}
          next={{ label: 'Professional Experience', path: '/experience' }}
        />
      </div>
    </section>
  );
}
