import { PageNavBar } from '../components/PageNavBar';
import { ABOUT_NARRATIVES, DOSSIER_ROWS, INSTITUTIONAL_ENGAGEMENT } from '../data/profileData';

export function AboutPage() {
  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-index">01 / BIOGRAPHY</p>
          <h1 className="section-title" id="about-heading">
            About the Advocate
          </h1>
        </div>

        <div className="about-layout">
          <aside className="about-aside">
            <blockquote className="editorial-quote">
              “Advocacy rests upon disciplined preparation, fidelity to statutory procedure, and respect for the dignity of every forum.”
            </blockquote>

            <div className="dossier-table" aria-label="Biographical Summary">
              {DOSSIER_ROWS.map((row) => (
                <div className="dossier-row" key={row.label}>
                  <span className="dossier-label">{row.label}</span>
                  <span className={`dossier-value${row.highlight ? ' dossier-value-name' : ''}`}>
                    {row.highlight ? (
                      <>
                        <strong className="dossier-name-highlight">{row.value}</strong>
                        {row.note && <span className="dossier-firm-side">· {row.note}</span>}
                      </>
                    ) : (
                      row.value
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="institutional-card">
              <h2 className="institutional-heading">{INSTITUTIONAL_ENGAGEMENT.heading}</h2>
              <p className="institutional-body">{INSTITUTIONAL_ENGAGEMENT.body}</p>
            </div>
          </aside>

          <div className="about-narrative">
            {ABOUT_NARRATIVES.map((block) => (
              <div className="narrative-block" key={block.heading}>
                <h2 className="narrative-heading">{block.heading}</h2>
                <p>{block.body}</p>
              </div>
            ))}
          </div>
        </div>

        <PageNavBar
          prev={{ label: 'Home', path: '/' }}
          next={{ label: 'Areas of Practice', path: '/practice' }}
        />
      </div>
    </section>
  );
}
