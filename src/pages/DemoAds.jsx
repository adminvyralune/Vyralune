import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const base = import.meta.env.BASE_URL;
const media = (slug) => ({
  poster: `${base}posters/${slug}.jpg`,
  previewVideo: `${base}videos/previews/${slug}.mp4`,
  video: `${base}videos/${slug}.mp4`,
});

const demoItems = [
  {
    id: 1,
    title: 'Tasting Table — Food & Bev UGC',
    category: 'Food & Beverage',
    type: 'food-bev',
    metric: '2.3M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('tasting-table'),
    length: '0:15',
  },
  {
    id: 2,
    title: 'Elle Early — Cafe UGC',
    category: 'Food & Beverage',
    type: 'food-bev',
    metric: '4.1x Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    ...media('elle-early'),
    length: '0:30',
  },
  {
    id: 3,
    title: 'Bullet Blues — Apparel UGC',
    category: 'Apparel & Fashion',
    type: 'apparel',
    metric: '180K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('bullet-blues'),
    length: '0:22',
  },
  {
    id: 4,
    title: 'Bloom Cake — Food & Bev UGC',
    category: 'Food & Beverage',
    type: 'food-bev',
    metric: 'Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('bloom-cake-demo-1'),
    length: '0:15',
  },
  {
    id: 5,
    title: 'Chitrangada — Beauty UGC',
    category: 'Beauty & Skincare',
    type: 'beauty',
    metric: 'Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    ...media('chitrangada'),
    length: '0:30',
  },
  {
    id: 6,
    title: 'Diamond Gusset — Apparel UGC',
    category: 'Apparel & Fashion',
    type: 'apparel',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('diamond-gusset'),
    length: '0:22',
  },
  {
    id: 7,
    title: "Effie's Homemade — Food UGC",
    category: 'Food & Beverage',
    type: 'food-bev',
    metric: 'Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('effies-homemade'),
    length: '0:15',
  },
  {
    id: 8,
    title: 'Ginew — Apparel UGC',
    category: 'Apparel & Fashion',
    type: 'apparel',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('ginew'),
    length: '0:22',
  },
  {
    id: 9,
    title: "Morgenstern's Finest Ice Cream — Food UGC",
    category: 'Food & Beverage',
    type: 'food-bev',
    metric: 'Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('morgenstern'),
    length: '0:15',
  },
  {
    id: 10,
    title: 'ORIGIN® — Apparel UGC',
    category: 'Apparel & Fashion',
    type: 'apparel',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('origin'),
    length: '0:22',
  },
  {
    id: 11,
    title: 'Round-House — Apparel UGC',
    category: 'Apparel & Fashion',
    type: 'apparel',
    metric: 'Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('round-house'),
    length: '0:22',
  },
];

const filters = [
  { id: 'all', label: 'All Demo Ads' },
  { id: 'food-bev', label: 'Food & Bev' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'apparel', label: 'Apparel' },
];

function DemoCard({ item, onOpenModal }) {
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

  return (
    <article
      className="demo-card"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={() => onOpenModal(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(item);
        }
      }}
      aria-label={`View ${item.title} demo ad`}
    >
      <div className="demo-image-wrapper">
        {videoError ? (
          <div className="demo-image-fallback">
            <span className="demo-category">{item.category}</span>
            <span className="demo-length">{item.length}</span>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={item.previewVideo}
              poster={item.poster}
              className="demo-image"
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onError={handleVideoError}
              aria-label={`${item.title} campaign reel`}
            />
            <span className="demo-length">{formatTime(duration)}</span>
            {duration > 0 && (
              <span className="demo-current-time">{formatTime(currentTime)}</span>
            )}
            <span className="demo-category">{item.category}</span>
          </>
        )}
        <div className="demo-overlay" onClick={(e) => { e.stopPropagation(); handleTogglePlay(); }}>
          <span className="demo-play">{isPlaying ? 'Pause' : 'Play Reel'}</span>
        </div>
      </div>
      <div className="demo-info">
        <h3 className="demo-title">{item.title}</h3>
        <span className="demo-metric">{item.metric}</span>
        <p className="demo-context">{item.context}</p>
      </div>
    </article>
  );
}

function DemoModal({ item, onClose, isOpen }) {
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
      className="demo-modal-overlay"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="demo-modal">
        <button className="demo-modal-close" onClick={onClose} aria-label="Close demo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="demo-modal-video-wrapper">
          <video
            ref={videoRef}
            src={item.video}
            poster={item.poster}
            className="demo-modal-video"
            controls
            autoPlay
            playsInline
          />
        </div>
        <div className="demo-modal-info">
          <div className="demo-modal-header">
            <span className="demo-modal-category">{item.category}</span>
            <span className="demo-modal-length">{item.length}</span>
          </div>
          <h3 id="demo-modal-title" className="demo-modal-title">{item.title}</h3>
          <span className="demo-modal-metric">{item.metric}</span>
          <p className="demo-modal-context">{item.context}</p>
          <div className="demo-modal-actions">
            <Link to="/contact" className="btn-primary demo-modal-cta" onClick={onClose}>
              Book Similar Campaign
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function DemoAdsPage() {
  return (
    <>
      <Navbar />
      <main>
        <DemoAdsSection />
      </main>
      <Footer />
    </>
  );
}

function DemoAdsSection() {
  const [ref] = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalItem, setModalItem] = useState(null);

  const filteredItems =
    activeFilter === 'all'
      ? demoItems
      : demoItems.filter((item) => item.type === activeFilter);

  const openModal = (item) => setModalItem(item);
  const closeModal = () => setModalItem(null);

  return (
    <section
      ref={ref}
      className="demo-ads"
      id="demo-ads"
      aria-labelledby="demo-ads-heading"
    >
      <div className="container">
        <header className="demo-ads-header section-header-wrapper">
          <h2 id="demo-ads-heading" className="section-header">UGC Demo Ads</h2>
          <p className="section-subheadline demo-subheadline">
            A curated gallery of short-form UGC creative across platforms and industries. Each asset is
            platform-native, creator-shot, and built for performance.
          </p>
          <div className="demo-filters" role="tablist" aria-label="Filter demo ads by category">
            {filters.map((filter) => (
              <button
                key={filter.id}
                role="tab"
                aria-selected={activeFilter === filter.id}
                aria-controls={`filter-panel-${filter.id}`}
                className={`demo-filter-tab ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </header>

        <div
          className="demo-grid"
          role="tabpanel"
          id={`filter-panel-${activeFilter}`}
          aria-label={`${activeFilter} demo ads`}
        >
          {filteredItems.map((item) => (
            <DemoCard key={item.id} item={item} onOpenModal={openModal} />
          ))}
          {filteredItems.length === 0 && (
            <p className="no-work-message">No demo ads in this category yet.</p>
          )}
        </div>

        <DemoModal item={modalItem} isOpen={!!modalItem} onClose={closeModal} />

        <div className="demo-cta" style={{ marginTop: '6rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: '1rem' }}>
            Ready to launch your own UGC campaign?
          </h3>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)', color: '#666666', maxWidth: '60ch', margin: '0 auto 2rem', lineHeight: '1.7' }}>
            We script, cast, shoot, and deliver high-converting short-form video in 5–7 days.
          </p>
          <Link to="/contact" className="btn-primary">
            Start Your Demo Campaign
          </Link>
        </div>
      </div>
    </section>
  );
}
