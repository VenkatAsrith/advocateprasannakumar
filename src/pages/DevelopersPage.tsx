import { PageNavBar } from '../components/PageNavBar';
import { DEVELOPERS } from '../data/profileData';

export function DevelopersPage() {
  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="developers-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">CREDITS &amp; ENGINEERING</p>
            <h1 className="section-title" id="developers-heading">
              Developers
            </h1>
          </div>
          <p className="section-lead">
            Design and web engineering credits for the Nomula Law Firm digital platform.
          </p>
        </div>

        <div className="developers-grid">
          {DEVELOPERS.map((dev, index) => (
            <article className="developer-card" key={dev.linkedinUrl}>
              <span className="practice-num" aria-hidden="true">
                0{index + 1}
              </span>
              <h2 className="practice-title">{dev.name}</h2>
              <p className="developer-role">{dev.role}</p>
              <div className="developer-actions">
                <a
                  href={dev.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  LinkedIn Profile &#8599;
                </a>
              </div>
            </article>
          ))}
        </div>

        <PageNavBar
          prev={{ label: 'Home', path: '/' }}
          next={{ label: 'Contact Chamber', path: '/contact' }}
        />
      </div>
    </section>
  );
}
