import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const base = import.meta.env.BASE_URL;

const featuredReel = {
  title: 'Car — Automotive UGC',
  category: 'Automotive · Featured',
  metric: '1.4M Organic Views',
  context: 'Dynamic handheld exterior & interior shots • Creator voiceover',
  poster: `${base}posters/car.jpg`,
  previewVideo: `${base}videos/previews/car.mp4`,
  video: `${base}videos/car.mp4`,
};

export default function Hero() {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.01, rootMargin: '0px' });
  const [modalOpen, setModalOpen] = useState(false);
  const modalVideoRef = useRef(null);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const video = modalVideoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  return (
    <section ref={ref} className={`hero animate-fade-up ${isVisible ? 'visible' : ''}`} id="home" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-content">
          <h1 id="hero-heading" className="hero-headline">
            Strategic UGC for Modern Brands.
          </h1>
          <p className="hero-subheadline">
            Short-form UGC ads, product demos &amp; testimonials for DTC, SaaS &amp; healthcare brands — scripted, shot, and delivered worldwide in 5–7 business days.
          </p>
          <div className="hero-trust-bar" aria-label="Trust indicators">
            <span>50+ UGC Assets Delivered</span>
            <span className="trust-separator" aria-hidden="true">•</span>
            <span>5–7 Business Days</span>
            <span className="trust-separator" aria-hidden="true">•</span>
            <span>Global Creator Network</span>
            <span className="trust-separator" aria-hidden="true">•</span>
            <span>US / UK / EU / GCC / APAC</span>
          </div>
          <div className="hero-cta-group">
            <Link to="/book" className="btn-primary hero-cta">
              Book a Strategy Call
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/demo-ads" className="btn-outline hero-cta">
              View Portfolio
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        <button
          type="button"
          className="hero-visual"
          onClick={() => setModalOpen(true)}
          aria-label="Play Featured Automotive UGC Reel"
        >
          <video
            className="showreel-video"
            src={featuredReel.previewVideo}
            poster={featuredReel.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Car Automotive UGC highlight reel"
          />
          <div className="showreel-overlay">
            <span className="showreel-label">Featured · Automotive UGC</span>
          </div>
        </button>
      </div>

      {modalOpen &&
        createPortal(
          <div
            className="video-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hero-modal-title"
          >
            <div className="video-modal">
              <button
                type="button"
                className="modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close video"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="modal-video-wrapper">
                <video
                  ref={modalVideoRef}
                  src={featuredReel.video}
                  poster={featuredReel.poster}
                  className="modal-video"
                  controls
                  autoPlay
                  playsInline
                />
              </div>
              <div className="modal-info">
                <h3 id="hero-modal-title" className="modal-title">{featuredReel.title}</h3>
                <span className="modal-category">{featuredReel.category}</span>
                <span className="modal-metric">{featuredReel.metric}</span>
                <p className="modal-context">{featuredReel.context}</p>
                <Link to="/book" className="btn-primary modal-cta" onClick={() => setModalOpen(false)}>
                  Book Strategy Call
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
