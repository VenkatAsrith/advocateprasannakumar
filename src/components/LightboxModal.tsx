import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export interface LightboxData {
  kicker: string;
  title: string;
  caption: string;
  subtitle?: string;
  monogram?: string;
  imgSrc?: string;
  showNav?: boolean;
}

interface LightboxModalProps {
  data: LightboxData | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function LightboxModal({ data, onClose, onPrev, onNext }: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!data) return;
    document.body.classList.add('is-modal-open');
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      } else if (data?.showNav && e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (data?.showNav && e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('is-modal-open');
    };
  }, [data, onClose, onPrev, onNext]);

  if (!data) return null;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog modal-dialog-lightbox">
        <div className="modal-header">
          <span className="modal-kicker">{data.kicker}</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label="Close lightbox"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="modal-body lightbox-body">
          <div className="lightbox-stage">
            {data.imgSrc ? (
              <img src={data.imgSrc} alt={data.title} className="lightbox-stage-img" />
            ) : (
              <div className="lightbox-stage-plate">
                <p className="plate-monogram">{data.monogram || '§'}</p>
                {data.subtitle && (
                  <p className="plate-sub" style={{ marginTop: '0.75rem' }}>
                    {data.subtitle}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="lightbox-info">
            <h3 className="modal-title" id="lightbox-title">
              {data.title}
            </h3>
            <p className="modal-caption">{data.caption}</p>
          </div>
        </div>

        {data.showNav && onPrev && onNext && (
          <div className="modal-footer lightbox-footer">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              aria-label="Previous item"
              onClick={onPrev}
            >
              &larr; Previous
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              aria-label="Next item"
              onClick={onNext}
            >
              Next &rarr;
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
