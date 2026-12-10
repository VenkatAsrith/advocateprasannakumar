import { FormEvent, useState } from 'react';
import { PageNavBar } from '../components/PageNavBar';
import { SITE_INFO } from '../data/profileData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Legal Correspondence');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage('Please complete your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    const bodyLines = [
      `Name: ${trimmedName}`,
      `Reply Email: ${trimmedEmail}`,
      `Subject: ${subject}`,
      '',
      trimmedMessage,
    ].join('\n');

    const mailtoHref =
      `mailto:${SITE_INFO.email}?subject=` +
      encodeURIComponent(`[Nomula Law Firm Inquiry] ${subject}`) +
      '&body=' +
      encodeURIComponent(bodyLines);

    setStatusMessage('Correspondence prepared. Opening your default mail application…');
    window.location.href = mailtoHref;
  }

  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-index">07 / CORRESPONDENCE</p>
          <h1 className="section-title" id="contact-heading">
            Contact Chamber
          </h1>
        </div>

        <div className="contact-layout">
          <div className="contact-details">
            <p className="contact-intro">
              In accordance with Bar Council of India standards, this website is strictly informational and does not constitute solicitation or advertisement.
            </p>

            <dl className="contact-list">
              <div className="contact-row">
                <dt>Law Firm &amp; Advocate</dt>
                <dd>
                  <strong>{SITE_INFO.firmName}</strong> — {SITE_INFO.brandName} (LL.B., MCJ), High Court Advocate
                </dd>
              </div>
              <div className="contact-row">
                <dt>Office Address</dt>
                <dd>{SITE_INFO.officeAddress}</dd>
              </div>
              <div className="contact-row">
                <dt>Cell / Telephone</dt>
                <dd className="contact-phones">
                  {SITE_INFO.phones.map((phone) => (
                    <a key={phone} href={`tel:+91${phone}`}>
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="contact-row">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Instagram</dt>
                <dd>
                  <a href={SITE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {SITE_INFO.instagramHandle}
                  </a>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Jurisdiction &amp; Courts</dt>
                <dd>{SITE_INFO.location}</dd>
              </div>
            </dl>

            <div className="contact-seal-card">
              <img
                src={SITE_INFO.logoSrc}
                alt={SITE_INFO.firmTitle}
                className="contact-seal-logo"
                width={68}
                height={68}
              />
              <div>
                <p className="contact-seal-title">{SITE_INFO.firmName}</p>
                <p className="contact-seal-sub">Advocates &amp; Legal Counsel · Uppal, Medchal-Malkajgiri</p>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <h2 className="form-heading">Correspondence Inquiry</h2>
            <p className="form-sub">
              Compose an informational inquiry. Submitting opens your email client addressed to {SITE_INFO.email}.
            </p>

            <form className="editorial-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="inquiry-name">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="inquiry-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inquiry-email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="inquiry-email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inquiry-subject">Subject / Practice Area</label>
                <select
                  id="inquiry-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  <option value="General Legal Correspondence">General Legal Correspondence</option>
                  <option value="Telangana High Court Matter">Telangana High Court Matter</option>
                  <option value="NDPS / Narcotics Matter">NDPS / Narcotics Matter</option>
                  <option value="Criminal / CBI / Cybercrime Matter">Criminal / CBI / Cybercrime Matter</option>
                  <option value="CGST / Customs Matter">CGST / Customs Matter</option>
                  <option value="Kukatpally / District / Sessions Court Inquiry">
                    Kukatpally / District / Sessions Court Inquiry
                  </option>
                  <option value="Legal Endorsements & Documentation">Legal Endorsements &amp; Documentation</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="inquiry-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Please avoid including confidential or privileged case documents in initial correspondence."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-full">
                  Prepare Correspondence
                </button>
              </div>

              <p className="form-status" role="status" aria-live="polite">
                {statusMessage}
              </p>
            </form>
          </div>
        </div>

        <PageNavBar
          prev={{ label: 'Videos & Briefings', path: '/videos' }}
          next={{ label: 'Back to Home', path: '/' }}
        />
      </div>
    </section>
  );
}
