import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HOME_OVERVIEW_LINKS, SITE_INFO } from '../data/profileData';

export function HomePage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <>
      <section className="hero-section" id="hero" aria-labelledby="hero-headline">
        <div className="container hero-grid">
          <div className="hero-editorial">
            <p className="eyebrow hero-animate" data-delay="0">
              {SITE_INFO.firmName} · Telangana, India
            </p>

            <p className="hero-headline hero-animate" data-delay="1">
              Committed to the Principles of Law.
            </p>

            <div className="hero-identity hero-animate" data-delay="2">
              <h1 className="identity-name" id="hero-headline">
                NOMULA PRASANNA KUMAR P
              </h1>
              <p className="identity-designation">HIGH COURT ADVOCATE · LL.B., MCJ</p>
            </div>

            <p className="hero-intro hero-animate" data-delay="3">
              Founded to deliver practical, result-oriented legal solutions for corporations, start-ups, and families, Nomula Law Firm brings more than a decade of advocacy before the High Court for the State of Telangana and District Courts across Hyderabad, Uppal, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal, and Malkajgiri in NDPS (Narcotics), criminal, cybercrime, CGST, customs, CBI, and civil matters.
            </p>

            <div className="hero-actions hero-animate" data-delay="4">
              <Link to="/practice" className="btn btn-primary">
                Areas of Practice
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Chamber
              </Link>
              <a
                href={SITE_INFO.uppalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Get Directions &#8599;
              </a>
            </div>

            <dl className="hero-facts hero-facts-grid hero-animate" data-delay="5">
              <div className="hero-fact-item">
                <dt>Experience &amp; Focus</dt>
                <dd>5,000+ Cases Solved · More Than a Decade</dd>
              </div>
              <div className="hero-fact-item">
                <dt>Primary Forum</dt>
                <dd>High Court for the State of Telangana</dd>
              </div>
              <div className="hero-fact-item">
                <dt>Courts &amp; Associates</dt>
                <dd>Uppal, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal &amp; Malkajgiri</dd>
              </div>
              <div className="hero-fact-item">
                <dt>Instagram</dt>
                <dd>
                  <a href={SITE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {SITE_INFO.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <figure className="hero-portrait-col hero-animate" data-delay="2">
            <div className="hero-portrait-frame">
              {!portraitFailed ? (
                <img
                  className="hero-portrait-img"
                  src={SITE_INFO.portraitSrc}
                  alt="Portrait of Advocate Nomula Prasanna Kumar P"
                  width={768}
                  height={990}
                  fetchPriority="high"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="portrait-fallback">
                  <div className="portrait-fallback-inner">
                    <img
                      src={SITE_INFO.logoSrc}
                      alt={SITE_INFO.firmTitle}
                      className="portrait-fallback-logo"
                    />
                    <p className="portrait-fallback-name">NOMULA PRASANNA KUMAR P</p>
                    <p className="portrait-fallback-role">HIGH COURT ADVOCATE · TELANGANA</p>
                  </div>
                </div>
              )}
            </div>
            <figcaption className="portrait-caption">
              <span>NOMULA LAW FIRM</span>
              <span>UPPAL · HYDERABAD</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-muted" aria-labelledby="directory-heading">
        <div className="container">
          <div className="section-header section-header-split">
            <div>
              <p className="section-index">CHAMBER INDEX</p>
              <h2 className="section-title" id="directory-heading">
                Profile Directory
              </h2>
            </div>
            <p className="section-lead">
              Explore dedicated pages covering biographical background, practice domains, judicial experience, notable matters, gallery, briefings, and chamber correspondence.
            </p>
          </div>

          <div className="directory-grid">
            {HOME_OVERVIEW_LINKS.map((item) => (
              <Link key={item.path} to={item.path} className="directory-card">
                <span className="practice-num" aria-hidden="true">
                  {item.index}
                </span>
                <h3 className="practice-title">{item.title}</h3>
                <p className="practice-desc">{item.description}</p>
                <span className="directory-card-link">Open Page &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
