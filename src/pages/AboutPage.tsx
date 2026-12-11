import { PageNavBar } from '../components/PageNavBar';
import { ABOUT_NARRATIVES } from '../data/profileData';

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
