import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';

const base = import.meta.env.BASE_URL;
const media = (slug) => ({
  poster: `${base}posters/${slug}.jpg`,
  previewVideo: `${base}videos/previews/${slug}.mp4`,
  video: `${base}videos/${slug}.mp4`,
});

const demoItems = [
  {
    id: 6,
    title: 'Car — Automotive UGC',
    category: 'Automotive · Featured',
    metric: '1.4M Organic Views',
    context: 'Dynamic handheld exterior & interior shots • Creator voiceover',
    ...media('car'),
    length: '0:27',
  },
  {
    id: 1,
    title: 'Tasting Table — Food & Bev UGC',
    category: 'Food & Beverage',
    metric: '2.3M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('tasting-table'),
    length: '0:15',
  },
  {
    id: 2,
    title: 'Elle Early — Cafe UGC',
    category: 'Food & Beverage',
    metric: '4.1x Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    ...media('elle-early'),
    length: '0:30',
  },
  {
    id: 3,
    title: 'Bullet Blues — Apparel UGC',
    category: 'Apparel & Fashion',
    metric: '180K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    ...media('bullet-blues'),
    length: '0:22',
  },
  {
    id: 4,
    title: 'Chitrangada — Beauty UGC',
    category: 'Beauty & Skincare',
    metric: '3.8x Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    ...media('chitrangada'),
    length: '0:30',
  },
  {
    id: 5,
    title: "Morgenstern's Finest Ice Cream — Food UGC",
    category: 'Food & Beverage',
    metric: '1.9M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    ...media('morgenstern'),
    length: '0:15',
  },
];

function DemoReelCard({ item, onOpenModal, style, isVisible }) {
  const videoRef = useRef(null);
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
      video.play().catch(() => {});
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
  };

  const handleClick = () => {
    onOpenModal(item);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenModal(item);
    }
  };

  return (
    <article
      className={`demo-reel-card animate-fade-up ${isVisible ? 'visible' : ''}`}
      style={style}
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`View ${item.title} demo reel`}
    >
      <div className="demo-reel-wrapper">
        {videoError ? (
          <div className="demo-reel-fallback">
            <span className="demo-reel-category">{item.category}</span>
            <span className="demo-reel-length">{item.length}</span>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={item.previewVideo}
              poster={item.poster}
              className="demo-reel-image"
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onError={handleVideoError}
              aria-label={`${item.title} campaign reel`}
            />
            <span className="demo-reel-length">{formatTime(duration)}</span>
            {duration > 0 && (
              <span className="demo-reel-current-time">{formatTime(currentTime)}</span>
            )}
            <span className="demo-reel-category">{item.category}</span>
          </>
        )}
        <div className="demo-reel-overlay">
          <span className="demo-reel-play">Watch Reel</span>
        </div>
      </div>
      <div className="demo-reel-info">
        <h3 className="demo-reel-title">{item.title}</h3>
        <span className="demo-reel-metric">{item.metric}</span>
        <p className="demo-reel-context">{item.context}</p>
      </div>
    </article>
  );
}

function DemoReelModal({ item, onClose, isOpen }) {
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

  const handleModalKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className="demo-reel-modal-overlay"
      onClick={handleBackdropClick}
      onKeyDown={handleModalKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-reel-modal-title"
    >
      <div className="demo-reel-modal">
        <button className="demo-reel-modal-close" onClick={onClose} aria-label="Close demo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="demo-reel-modal-video-wrapper">
          <video
            ref={videoRef}
            src={item.video}
            poster={item.poster}
            className="demo-reel-modal-video"
            controls
            autoPlay
            playsInline
          />
        </div>
        <div className="demo-reel-modal-info">
          <h3 id="demo-reel-modal-title" className="demo-reel-modal-title">{item.title}</h3>
          <span className="demo-reel-modal-category">{item.category}</span>
          <span className="demo-reel-modal-metric">{item.metric}</span>
          <p className="demo-reel-modal-context">{item.context}</p>
          <Link to="/contact" className="btn-primary demo-reel-modal-cta" onClick={onClose}>
            Book Similar Campaign
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function DemoReels() {
  const { ref, isVisible, itemStyles } = useStaggeredAnimation({
    count: demoItems.length,
    delay: 0.08,
  });
  const [modalItem, setModalItem] = useState(null);

  const openModal = (item) => setModalItem(item);
  const closeModal = () => setModalItem(null);

  return (
    <section ref={ref} className={`demo-reels animate-fade-up ${isVisible ? 'visible' : ''}`} id="demo-reels" aria-labelledby="demo-reels-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="demo-reels-heading" className="section-header">Demo Reels</h2>
          <p className="section-subheadline">A curated gallery of short-form UGC creative across platforms and industries.</p>
        </header>

        <div className="demo-reel-grid" role="grid" aria-label="Demo reels">
          {demoItems.map((item, index) => (
            <DemoReelCard
              key={item.id}
              item={item}
              isVisible={isVisible}
              onOpenModal={openModal}
              style={itemStyles[index]}
            />
          ))}
        </div>

        <div className="demo-reel-cta" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/demo-ads" className="btn-outline">
            View All Demo Ads
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: '0.5rem' }}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <DemoReelModal item={modalItem} isOpen={!!modalItem} onClose={closeModal} />
      </div>
    </section>
  );
}
