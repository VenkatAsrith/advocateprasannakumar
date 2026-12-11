import { useState } from 'react';
import { LightboxData, LightboxModal } from '../components/LightboxModal';
import { PageNavBar } from '../components/PageNavBar';
import { GALLERY_PLATES, SITE_INFO } from '../data/profileData';

export function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePlate = activeIndex !== null ? GALLERY_PLATES[activeIndex] : null;

  const lightboxData: LightboxData | null = activePlate
    ? {
        kicker: `${activePlate.code} (${activeIndex! + 1} / ${GALLERY_PLATES.length})`,
        title: activePlate.modalTitle,
        caption: activePlate.modalCaption,
        subtitle: activePlate.plateSub,
        monogram: activePlate.monogram,
        imgSrc: activePlate.imgSrc,
        showNav: true,
      }
    : null;

  return (
    <section className="section section-muted page-section page-fade" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">05 / PUBLIC ACTIVITIES</p>
            <h1 className="section-title" id="gallery-heading">
              Public Activities &amp; Visual Archive
            </h1>
          </div>
          <p className="section-lead">
            Public legal awareness, RTI advocacy, and court-forum engagements associated with{' '}
            <a href={SITE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ borderBottom: '1px solid currentColor' }}>
              <strong>{SITE_INFO.instagramHandle}</strong>
            </a>{' '}
            and HRPCI Telangana. Select any plate to inspect in the lightbox.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PLATES.map((plate, index) => (
            <figure className="gallery-card" key={plate.id}>
              <button
                type="button"
                className="gallery-trigger"
                aria-label={`Open ${plate.code}: ${plate.plateTitle}`}
                onClick={() => setActiveIndex(index)}
              >
                {plate.imgSrc ? (
                  <img
                    src={plate.imgSrc}
                    alt={plate.plateTitle}
                    className="gallery-thumb-img"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="archive-plate">
                    <span className="plate-corner">{plate.corner}</span>
                    <span className="plate-monogram">{plate.monogram}</span>
                    <div>
                      <p className="plate-title">{plate.plateTitle}</p>
                      <p className="plate-sub">{plate.plateSub}</p>
                    </div>
                  </div>
                )}
                <span className="gallery-overlay-hint">View Detail +</span>
              </button>
              <figcaption className="gallery-caption">
                <span className="gallery-cap-title">{plate.captionTitle}</span>
                <span className="gallery-cap-meta">{plate.captionMeta}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <PageNavBar
          prev={{ label: 'Media Archive', path: '/media' }}
          next={{ label: 'Videos & Briefings', path: '/videos' }}
        />
      </div>

      <LightboxModal
        data={lightboxData}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev + 1) % GALLERY_PLATES.length
          )
        }
      />
    </section>
  );
}
