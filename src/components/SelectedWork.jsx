import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const base = import.meta.env.BASE_URL;
const media = (slug) => ({
  poster: `${base}posters/${slug}.jpg`,
  previewVideo: `${base}videos/previews/${slug}.mp4`,
  video: `${base}videos/${slug}.mp4`,
});

const workItems = [
  {
    id: 1,
    title: 'Tasting Table — Food & Bev UGC',
    category: 'Food & Beverage',
    metric: '2.3M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('tasting-table'),
    type: 'products',
  },
  {
    id: 2,
    title: 'Elle Early — Cafe UGC',
    category: 'Food & Beverage',
    metric: '4.1x Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    ...media('elle-early'),
    type: 'products',
  },
  {
    id: 3,
    title: 'Bullet Blues — Apparel UGC',
    category: 'Apparel & Fashion',
    metric: '180K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('bullet-blues'),
    type: 'products',
  },
  {
    id: 4,
    title: 'Bloom Cake — Food & Bev UGC',
    category: 'Food & Beverage',
    metric: 'Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('bloom-cake-demo-1'),
    type: 'products',
  },
  {
    id: 5,
    title: 'Chitrangada — Beauty UGC',
    category: 'Beauty & Skincare',
    metric: 'Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    ...media('chitrangada'),
    type: 'products',
  },
  {
    id: 6,
    title: 'Diamond Gusset — Apparel UGC',
    category: 'Apparel & Fashion',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('diamond-gusset'),
    type: 'products',
  },
  {
    id: 7,
    title: "Effie's Homemade — Food UGC",
    category: 'Food & Beverage',
    metric: 'Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('effies-homemade'),
    type: 'products',
  },
  {
    id: 8,
    title: 'Ginew — Apparel UGC',
    category: 'Apparel & Fashion',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('ginew'),
    type: 'products',
  },
  {
    id: 9,
    title: "Morgenstern's Finest Ice Cream — Food UGC",
    category: 'Food & Beverage',
    metric: 'Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('morgenstern'),
    type: 'products',
  },
  {
    id: 10,
    title: 'ORIGIN® — Apparel UGC',
    category: 'Apparel & Fashion',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('origin'),
    type: 'products',
  },
  {
    id: 11,
    title: 'Round-House — Apparel UGC',
    category: 'Apparel & Fashion',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('round-house'),
    type: 'products',
  },
];

const tabs = [
  { id: 'all', label: 'All Work' },
  { id: 'products', label: 'Product Demos' },
];

function WorkCard({ item, onOpenModal }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoError, setVideoError] = useState(false);

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return item.length;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) setDuration(video.duration);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) setCurrentTime(video.currentTime);
  };

  const handleVideoError = () => {
    setVideoError(true);
  };

  const handlePlay = () => {
    const video = videoRef.current;
    if (video) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    onOpenModal(item);
  };

  return (
    <article
      className="work-card"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenModal(item); } }}
      aria-label={`View ${item.title} case study`}
    >
      <div className="work-image-wrapper">
        {videoError ? (
          <div className="work-image-fallback">
            <span className="work-type-badge" aria-hidden="true">{item.category}</span>
            <span className="work-metric">{item.metric}</span>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={item.previewVideo}
              poster={item.poster}
              className="work-image"
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onError={handleVideoError}
              aria-label={`${item.title} campaign reel`}
            />
            <span className="work-video-badge" aria-hidden="true">REEL</span>
            <span className="work-length">{formatTime(duration)}</span>
            {duration > 0 && (
              <span className="work-current-time">{formatTime(currentTime)}</span>
            )}
            <span className="work-type-badge" aria-hidden="true">{item.category}</span>
          </>
        )}
        <div className="work-overlay" onClick={(e) => { e.stopPropagation(); handleTogglePlay(); }}>
          <span className="work-play">{isPlaying ? 'Pause' : 'Play Reel'}</span>
        </div>
      </div>
      <div className="work-info">
        <h3 className="work-title">{item.title}</h3>
        <span className="work-metric">{item.metric}</span>
        <p className="work-context">{item.context}</p>
      </div>
    </article>
  );
}

function VideoModal({ item, onClose, isOpen }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className="video-modal-overlay"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="video-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close video">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="modal-video-wrapper">
          <video
            ref={videoRef}
            src={item.video}
            poster={item.poster}
            className="modal-video"
            controls
            autoPlay
            playsInline
          />
        </div>
        <div className="modal-info">
          <h3 id="modal-title" className="modal-title">{item.title}</h3>
          <span className="modal-category">{item.category}</span>
          <span className="modal-metric">{item.metric}</span>
          <p className="modal-context">{item.context}</p>
          <Link to="/contact" className="btn-primary modal-cta" onClick={onClose}>
            Discuss Similar Project
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function SelectedWork() {
  const [ref, isVisible] = useScrollAnimation();
  const [activeTab, setActiveTab] = useState('all');
  const [modalItem, setModalItem] = useState(null);

  const filteredItems = activeTab === 'all'
    ? workItems
    : workItems.filter(item => item.type === activeTab);

  const openModal = (item) => setModalItem(item);
  const closeModal = () => setModalItem(null);

  return (
    <section ref={ref} className={`selected-work animate-fade-up ${isVisible ? 'visible' : ''}`} id="work" aria-labelledby="work-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="work-heading" className="section-header">Selected Work</h2>
          <div className="work-tabs" role="tablist" aria-label="Filter work by type">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`tabpanel-${tab.id}`}
                className={`work-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>
        <div className="work-grid" role="tabpanel" id={`tabpanel-${activeTab}`} aria-label={`${activeTab} work`}>
          {filteredItems.map((item) => (
            <WorkCard key={item.id} item={item} onOpenModal={openModal} />
          ))}
        </div>
        {filteredItems.length === 0 && (
          <p className="no-work-message">No projects in this category yet.</p>
        )}
        <VideoModal item={modalItem} isOpen={!!modalItem} onClose={closeModal} />
      </div>
    </section>
  );
}