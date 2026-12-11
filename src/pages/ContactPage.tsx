import { useState } from 'react';
import { PageNavBar } from '../components/PageNavBar';
import { SITE_INFO } from '../data/profileData';

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.08c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.69 2.1 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

export function ContactPage() {
  const [topic, setTopic] = useState('General Legal Inquiry');
  const [note, setNote] = useState('');
  const [copiedTarget, setCopiedTarget] = useState<'uppal' | 'kukatpally' | null>(null);

  async function copyAddress(target: 'uppal' | 'kukatpally', text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget((prev) => (prev === target ? null : prev)), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  const trimmedNote = note.trim();
  const whatsappText = trimmedNote
    ? `Hello Nomula Law Firm, I would like to connect regarding ${topic}. ${trimmedNote}`
    : `Hello Nomula Law Firm, I would like to connect regarding ${topic}.`;

  const whatsappUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-index">07 / CHAMBER CONTACT</p>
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
                <dt>Office Locations</dt>
                <dd>{SITE_INFO.officeLocations.join(' · ')}</dd>
              </div>
              <div className="contact-row">
                <dt>Head Office — Uppal</dt>
                <dd>
                  <p>{SITE_INFO.officeAddress}</p>
                  <div className="contact-directions-wrap">
                    <a
                      href={SITE_INFO.uppalMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <DirectionsIcon />
                      <span>Get Directions — Uppal Head Office</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => copyAddress('uppal', SITE_INFO.officeAddress)}
                    >
                      {copiedTarget === 'uppal' ? 'Address Copied' : 'Copy Address'}
                    </button>
                  </div>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Kukatpally Office</dt>
                <dd>
                  <p>{SITE_INFO.kukatpallyAddress}</p>
                  <div className="contact-directions-wrap">
                    <a
                      href={SITE_INFO.kukatpallyMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <DirectionsIcon />
                      <span>Get Directions — Kukatpally Branch</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => copyAddress('kukatpally', SITE_INFO.kukatpallyAddress)}
                    >
                      {copiedTarget === 'kukatpally' ? 'Address Copied' : 'Copy Address'}
                    </button>
                  </div>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Mobile / Cell / Telephone</dt>
                <dd className="contact-phones">
                  {SITE_INFO.phones.map((phone, idx) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone.replace(/\s+/g, '')}`}
                      className={idx === 0 ? 'primary-phone-link' : undefined}
                    >
                      {idx === 0 ? `${phone} (Main)` : phone}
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
                <p className="contact-seal-sub">Advocates &amp; Legal Counsel · Uppal, Hyderabad · Telangana 500039</p>
              </div>
            </div>
          </div>

          <div className="contact-form-panel whatsapp-panel">
            <div className="whatsapp-header">
              <span className="whatsapp-badge" aria-hidden="true">
                <WhatsAppIcon />
              </span>
              <div>
                <h2 className="form-heading">WhatsApp Enquiry</h2>
                <p className="whatsapp-number-label">{SITE_INFO.whatsappDisplay} (Main Contact)</p>
              </div>
            </div>

            <p className="form-sub">
              Connect directly with {SITE_INFO.firmName} on WhatsApp for chamber appointments, office timings, or general inquiries.
            </p>

            <div className="editorial-form">
              <div className="form-field">
                <label htmlFor="whatsapp-topic">Practice Area / Topic</label>
                <select
                  id="whatsapp-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="General Legal Inquiry">General Legal Inquiry</option>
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
                <label htmlFor="whatsapp-note">Brief Message (Optional)</label>
                <textarea
                  id="whatsapp-note"
                  rows={3}
                  placeholder="Optional short note before opening WhatsApp..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-full"
                >
                  <WhatsAppIcon />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <PageNavBar next={{ label: 'Back to Home', path: '/' }} />
      </div>
    </section>
  );
}
