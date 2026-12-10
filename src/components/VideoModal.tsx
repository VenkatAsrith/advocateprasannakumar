import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { VideoBriefing } from '../data/profileData';

interface VideoModalProps {
  video: VideoBriefing | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;
    document.body.classList.add('is-modal-open');
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('is-modal-open');
    };
  }, [video, onClose]);

  if (!video) return null;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog modal-dialog-video">
        <div className="modal-header">
          <span className="modal-kicker">{video.modalMeta}</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label="Close video modal"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="modal-body">
          <div className="video-player-stage">
            <iframe
              src={`${video.embedUrl}?rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="video-modal-info">
            <h3 className="modal-title" id="video-modal-title">
              {video.title}
            </h3>
            <p className="modal-caption">{video.modalDescription}</p>
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Open in YouTube &#8599;
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
