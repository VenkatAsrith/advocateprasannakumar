import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageNavBar } from '../components/PageNavBar';
import { COURT_FORUMS, EXPERIENCE_ITEMS } from '../data/profileData';

export function ExperiencePage() {
  const { hash } = useLocation();

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace(/^#/, '');
    const timer = window.setTimeout(() => scrollToSection(targetId), 60);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">03 / CHRONICLE &amp; COURTS</p>
            <h1 className="section-title" id="experience-heading">
              Professional Experience
            </h1>
          </div>
          <p className="section-lead">
            Select any key point below to jump directly to the relevant practice chronicle, or explore the Courts &amp; Judicial Forums represented across India and Telangana.
          </p>
        </div>

        <nav className="exp-keypoints-panel" aria-label="Key Experience Discussion Points">
          <p className="exp-keypoints-kicker">Key Discussion Points — Select to Jump</p>
          <div className="exp-keypoints-grid">
            <button
              type="button"
              className="exp-keypoint-btn"
              onClick={() => scrollToSection('courts-showcase')}
            >
              <span className="exp-keypoint-tag">Forums</span>
              <span className="exp-keypoint-label">Courts &amp; Judicial Forums</span>
            </button>
            {EXPERIENCE_ITEMS.map((item) => (
              <button
                type="button"
                key={item.id}
                className="exp-keypoint-btn"
                onClick={() => scrollToSection(`exp-${item.id}`)}
              >
                <span className="exp-keypoint-tag">{item.tag}</span>
                <span className="exp-keypoint-label">{item.pointLabel}</span>
              </button>
            ))}
          </div>
        </nav>

        <div className="courts-showcase" id="courts-showcase" aria-labelledby="courts-heading">
          <h2 className="narrative-heading courts-heading" id="courts-heading">
            Courts &amp; Judicial Forums
          </h2>
          <div className="courts-grid">
            {COURT_FORUMS.map((court) => (
              <article className="court-card" key={court.id}>
                <div className="court-card-media">
                  <img
                    src={court.image}
                    alt={court.imageAlt}
                    className="court-card-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="court-card-body">
                  <p className="court-card-sub">{court.location}</p>
                  <h3 className="practice-title">{court.name}</h3>
                  <p className="practice-desc">{court.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <ol className="timeline" aria-label="Professional Timeline">
          {EXPERIENCE_ITEMS.map((item) => (
            <li className="timeline-item" id={`exp-${item.id}`} key={item.id}>
              <div className="timeline-meta">
                <span className="timeline-tag">{item.tag}</span>
              </div>
              <div className="timeline-body">
                <h2 className="timeline-title">{item.title}</h2>
                <p className="timeline-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <PageNavBar
          prev={{ label: 'Areas of Practice', path: '/practice' }}
          next={{ label: 'Media Archive', path: '/media' }}
        />
      </div>
    </section>
  );
}
