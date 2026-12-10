import { useState } from 'react';
import { PageNavBar } from '../components/PageNavBar';
import { VideoModal } from '../components/VideoModal';
import { VIDEO_BRIEFINGS, VideoBriefing } from '../data/profileData';

export function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<VideoBriefing | null>(null);

  return (
    <section className="section page-section page-fade" aria-labelledby="videos-heading">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <p className="section-index">06 / AUDIO-VISUAL BRIEFINGS</p>
            <h1 className="section-title" id="videos-heading">
              Videos &amp; Briefings
            </h1>
          </div>
          <p className="section-lead">
            Legal awareness briefings and recorded addresses from Advocate Nomula Prasanna Kumar P and Nomula Law Firm.
          </p>
        </div>

        <div className="videos-grid">
          {VIDEO_BRIEFINGS.map((item) => (
            <article className="video-card" key={item.id}>
              <button
                type="button"
                className="video-trigger"
                aria-label={`Play video briefing: ${item.title}`}
                onClick={() => setSelectedVideo(item)}
              >
                <div className="video-poster">
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="video-thumb-img"
                    loading="lazy"
                  />
                  <div className="video-poster-overlay">
                    <span className="video-tag">{item.tag}</span>
                    <span className="video-play-btn" aria-hidden="true">
                      &#9654;
                    </span>
                    <span className="video-poster-foot">WATCH BRIEFING</span>
                  </div>
                </div>
              </button>
              <div className="video-body">
                <h2 className="video-title">{item.title}</h2>
                <p className="video-meta">{item.meta}</p>
                <p className="video-desc">{item.description}</p>
                <div className="video-card-actions">
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setSelectedVideo(item)}
                  >
                    Play Here &rarr;
                  </button>
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Watch on YouTube &#8599;
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <PageNavBar
          prev={{ label: 'Public Activities & Gallery', path: '/gallery' }}
          next={{ label: 'Contact', path: '/contact' }}
        />
      </div>

      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </section>
  );
}
