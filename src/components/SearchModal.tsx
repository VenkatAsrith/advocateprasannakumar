import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  COURT_FORUMS,
  DEVELOPERS,
  DOSSIER_ROWS,
  EXPERIENCE_ITEMS,
  MEDIA_FILES,
  PRACTICE_AREAS,
  SITE_INFO,
  VIDEO_BRIEFINGS,
} from '../data/profileData';

interface SearchEntry {
  id: string;
  category: string;
  title: string;
  snippet: string;
  keywords: string;
  path: string;
}

const QUICK_SUGGESTIONS = [
  'NDPS',
  'Cybercrime',
  'CGST',
  'Customs',
  'CBI',
  'High Court',
  'Uppal',
  'Kukatpally',
  '91823 69461',
];

function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [
    {
      id: 'page-home',
      category: 'Page',
      title: 'Home — Advocate Nomula Prasanna Kumar P',
      snippet: 'High Court Advocate · 10+ Years · 5,000+ Cases Solved · NDPS Specialist · Nomula Law Firm',
      keywords: 'home nomula prasanna kumar advocate high court telangana 5000 cases',
      path: '/',
    },
    {
      id: 'page-about',
      category: 'Biography',
      title: 'About the Advocate & HRPCI Public Interest',
      snippet:
        'Vision & practical legal solutions, LL.B. & M.C.J. qualifications, Bar Association Ranga Reddy District Court (LB Nagar), HRPCI Advisor & Chairman R.T.I. Cell.',
      keywords: DOSSIER_ROWS.map((r) => `${r.label} ${r.value}`).join(' ') + ' about biography hrpci rti llb mcj',
      path: '/about',
    },
    {
      id: 'office-uppal',
      category: 'Office & Contact',
      title: 'Head Office — Uppal Chamber & Navigate',
      snippet: `${SITE_INFO.officeAddress} · Main Contact & WhatsApp: ${SITE_INFO.whatsappDisplay}`,
      keywords: 'uppal head office devilal complex icici bank navigate map directions 500039 91823 69461 whatsapp contact',
      path: '/contact',
    },
    {
      id: 'office-branches',
      category: 'Office & Contact',
      title: 'Kukatpally, Rajendranagar, Medchal & Malkajgiri Offices',
      snippet: `${SITE_INFO.kukatpallyAddress} · Branches covering Rajendranagar, Medchal & Malkajgiri`,
      keywords: 'kukatpally rajendranagar medchal malkajgiri khaitlapur branch office directions contact 500072',
      path: '/contact',
    },
    {
      id: 'page-media',
      category: 'Archive',
      title: 'Media Archive — High Court & Chamber Photographs',
      snippet: `${MEDIA_FILES.length} photographs of High Court Telangana and Uppal chamber`,
      keywords: MEDIA_FILES.map((m) => `${m.title} ${m.category} ${m.description}`).join(' '),
      path: '/media',
    },
    {
      id: 'page-gallery',
      category: 'Archive',
      title: 'Public Activities & Gallery',
      snippet: 'Visual plates, counsel appearances, chamber board & HRPCI public activities',
      keywords: 'gallery photos plates activities instagram nomula_law_firm',
      path: '/gallery',
    },
    {
      id: 'page-videos',
      category: 'Briefings',
      title: 'Videos & Legal Awareness Briefings',
      snippet: `${VIDEO_BRIEFINGS.length} video briefings from Nomula Law Firm on YouTube`,
      keywords: VIDEO_BRIEFINGS.map((v) => `${v.title} ${v.description}`).join(' '),
      path: '/videos',
    },
    {
      id: 'page-disclaimer',
      category: 'Legal Notice',
      title: 'Copyright & Bar Council of India Disclaimer',
      snippet: 'Informational compliance notice and intellectual property terms',
      keywords: 'disclaimer copyright bar council of india notice terms',
      path: '/disclaimer',
    },
    {
      id: 'page-developers',
      category: 'Credits',
      title: 'Website Developers — Venkat Asrith & Sunny Pendela',
      snippet: 'LinkedIn profiles & engineering credits',
      keywords: DEVELOPERS.map((d) => `${d.name} ${d.role} ${d.linkedinUrl}`).join(' '),
      path: '/developers',
    },
  ];

  for (const area of PRACTICE_AREAS) {
    entries.push({
      id: `practice-${area.id}`,
      category: 'Practice Area',
      title: area.title,
      snippet: `${area.statutes} — ${area.description}`,
      keywords: `${area.title} ${area.badge || ''} ${area.statutes} ${area.description}`,
      path: `/practice?open=${area.id}`,
    });
  }

  for (const court of COURT_FORUMS) {
    entries.push({
      id: `court-${court.id}`,
      category: 'Judicial Forum',
      title: court.name,
      snippet: `${court.location} — ${court.description}`,
      keywords: `${court.name} ${court.location} ${court.description}`,
      path: '/experience#courts-showcase',
    });
  }

  for (const exp of EXPERIENCE_ITEMS) {
    entries.push({
      id: `exp-${exp.id}`,
      category: 'Experience',
      title: exp.title,
      snippet: exp.text,
      keywords: `${exp.pointLabel} ${exp.tag} ${exp.title} ${exp.text}`,
      path: `/experience#exp-${exp.id}`,
    });
  }

  return entries;
}

const SEARCH_INDEX = buildSearchIndex();

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('is-modal-open');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('is-modal-open');
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return SEARCH_INDEX.slice(0, 8);
    }
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return SEARCH_INDEX.filter((item) => {
      const haystack = `${item.title} ${item.category} ${item.snippet} ${item.keywords}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    }).slice(0, 14);
  }, [query]);

  function handleSelect(path: string) {
    onClose();
    setQuery('');
    navigate(path);
  }

  if (!isOpen) return null;

  return createPortal(
    <div
      className="modal-backdrop search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog modal-dialog-search">
        <div className="modal-header">
          <span className="modal-kicker" id="search-modal-title">
            SEARCH NOMULA LAW FIRM
          </span>
          <button
            type="button"
            className="modal-close"
            aria-label="Close search"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="search-input-wrap">
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="Search practice areas, courts, Uppal, Kukatpally, NDPS, phone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search website content"
          />
          <div className="search-chips" aria-label="Quick search suggestions">
            {QUICK_SUGGESTIONS.map((chip) => (
              <button
                key={chip}
                type="button"
                className={`search-chip${query.toLowerCase() === chip.toLowerCase() ? ' is-active' : ''}`}
                onClick={() => setQuery(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="search-results-list" role="list">
          {results.length > 0 ? (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className="search-result-item"
                onClick={() => handleSelect(item.path)}
              >
                <span className="search-result-cat">{item.category}</span>
                <span className="search-result-title">{item.title}</span>
                <span className="search-result-snippet">{item.snippet}</span>
              </button>
            ))
          ) : (
            <div className="search-empty">
              <p>No matching sections found for “{query}”.</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setQuery('')}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
