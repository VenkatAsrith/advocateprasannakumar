import { Link } from 'react-router-dom';
import { PageNavBar } from '../components/PageNavBar';
import { SITE_INFO } from '../data/profileData';

export function DisclaimerPage() {
  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="disclaimer-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">LEGAL &amp; INTELLECTUAL PROPERTY</p>
            <h1 className="section-title" id="disclaimer-heading">
              Copyright &amp; Disclaimer
            </h1>
          </div>
          <p className="section-lead">
            Bar Council of India informational notice, terms of use, and copyright protection for {SITE_INFO.firmName}.
          </p>
        </div>

        <div className="legal-doc-stack">
          <article className="legal-doc-block">
            <h2 className="narrative-heading">Bar Council of India Informational Notice</h2>
            <p>
              In accordance with the rules of the Bar Council of India, advocates and law firms are prohibited from soliciting work or advertising. This website of <strong>{SITE_INFO.firmName}</strong> (Advocate {SITE_INFO.brandName}, LL.B., M.C.J.) is maintained strictly for informational purposes only. By accessing this website, the visitor acknowledges that no information provided herein amounts to solicitation, advertisement, invitation, or inducement of any kind.
            </p>
          </article>

          <article className="legal-doc-block">
            <h2 className="narrative-heading">No Legal Advice &amp; No Advocate-Client Relationship</h2>
            <p>
              The material presented across these pages—including descriptions of legal practice areas, court forums, and audio-visual briefings—is intended solely for general legal awareness. Nothing on this website constitutes formal legal advice, an opinion on any specific matter, or an assurance of judicial outcomes. Transmission or receipt of information via this website, email, or inquiry form does not create an advocate-client relationship.
            </p>
          </article>

          <article className="legal-doc-block">
            <h2 className="narrative-heading">Copyright &amp; Intellectual Property</h2>
            <p>
              &copy; 2026 {SITE_INFO.firmName} — Advocate {SITE_INFO.brandName}. All rights reserved. The {SITE_INFO.firmName} seal, brand identity, text, editorial layout, original photography, and media assets published on this website are the intellectual property of {SITE_INFO.firmName} and may not be copied, reproduced, republished, or redistributed in any form without prior written permission.
            </p>
          </article>

          <article className="legal-doc-block">
            <h2 className="narrative-heading">External Links &amp; Chamber Contact</h2>
            <p>
              Links to external platforms such as YouTube or Instagram are provided purely for informational reference. For formal correspondence, reach the chamber at{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="text-link">
                {SITE_INFO.email}
              </a>{' '}
              or visit the{' '}
              <Link to="/contact" className="text-link">
                Contact Page
              </Link>.
            </p>
          </article>
        </div>

        <PageNavBar
          prev={{ label: 'Home', path: '/' }}
          next={{ label: 'Contact Chamber', path: '/contact' }}
        />
      </div>
    </section>
  );
}
