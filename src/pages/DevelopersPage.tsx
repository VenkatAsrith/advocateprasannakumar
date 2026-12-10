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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: 'Nomula Law Firm Web Developers',
              itemListElement: DEVELOPERS.map((dev, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'Person',
                  name: dev.name,
                  jobTitle: dev.role,
                  sameAs: dev.linkedinUrl,
                },
              })),
            }),
          }}
        />

        <div className="developers-grid">
          {DEVELOPERS.map((dev, index) => (
            <article
              className="developer-card"
              key={dev.linkedinUrl}
              itemScope
              itemType="https://schema.org/Person"
            >
              <span className="practice-num" aria-hidden="true">
                0{index + 1}
              </span>
              <h2 className="practice-title" itemProp="name">
                {dev.name}
              </h2>
              <p className="developer-role" itemProp="jobTitle">
                {dev.role}
              </p>
              <div className="developer-actions">
                <a
                  href={dev.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  itemProp="sameAs"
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
