import { useState } from 'react';
import { LightboxData, LightboxModal } from '../components/LightboxModal';
import { PageNavBar } from '../components/PageNavBar';
import { MEDIA_FILES } from '../data/profileData';

type MediaFilter = 'All' | 'High Court' | 'Chamber & Office';

const MEDIA_FILTERS: MediaFilter[] = ['All', 'High Court', 'Chamber & Office'];

export function RecordsPage() {
  const [activeFilter, setActiveFilter] = useState<MediaFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? MEDIA_FILES
      : MEDIA_FILES.filter((item) => item.category === activeFilter);

  const selectedItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  const lightboxData: LightboxData | null = selectedItem
    ? {
        kicker: `${selectedItem.category.toUpperCase()} (${activeIndex! + 1} / ${visibleItems.length})`,
        title: selectedItem.title,
        caption: selectedItem.description,
        subtitle: selectedItem.date,
        imgSrc: selectedItem.fileUrl,
        showNav: visibleItems.length > 1,
      }
    : null;

  return (
    <section className="section page-section page-fade" aria-labelledby="media-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">04 / PHOTOGRAPHS &amp; ARCHIVE</p>
            <h1 className="section-title" id="media-heading">
              Media Archive
            </h1>
          </div>
          <p className="section-lead">
            Photographs from the High Court for the State of Telangana and the Nomula Law Firm chamber in Uppal, Hyderabad. Select any photograph to inspect full size.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter Media Photographs">
          {MEDIA_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                className={`filter-btn${isActive ? ' is-active' : ''}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(filter);
                  setActiveIndex(null);
                }}
              >
                {filter === 'All' ? 'All Media' : filter}
              </button>
            );
          })}
        </div>

        <div className="records-grid">
          {visibleItems.map((item, idx) => (
            <article key={item.id} className="record-card media-photo-card">
              <button
                type="button"
                className="media-card-thumb"
                aria-label={`Inspect photograph: ${item.title}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img
                  src={item.fileUrl}
                  alt={item.title}
                  className="media-card-img"
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="media-card-body">
                <div className="record-top">
                  <span className="record-type">{item.category}</span>
                  <span className="record-date">{item.date}</span>
                </div>
                <h2 className="record-title">{item.title}</h2>
                <p className="record-summary">{item.description}</p>
                <div className="record-actions">
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setActiveIndex(idx)}
                  >
                    View Photo &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <PageNavBar
          prev={{ label: 'Professional Experience', path: '/experience' }}
          next={{ label: 'Public Activities & Gallery', path: '/gallery' }}
        />
      </div>

      <LightboxModal
        data={lightboxData}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev - 1 + visibleItems.length) % visibleItems.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev + 1) % visibleItems.length
          )
        }
      />
    </section>
  );
}
