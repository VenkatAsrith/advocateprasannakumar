import { PageNavBar } from '../components/PageNavBar';
import { COURT_FORUMS, EXPERIENCE_ITEMS } from '../data/profileData';

export function ExperiencePage() {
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
            An overview of legal qualifications, bar association membership, courtroom appearances across the Supreme Court, High Court, and Telangana District &amp; Trial forums, and institutional service.
          </p>
        </div>

        <div className="courts-showcase" aria-labelledby="courts-heading">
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
            <li className="timeline-item" key={item.title}>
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
