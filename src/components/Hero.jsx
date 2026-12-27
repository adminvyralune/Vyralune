import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const base = import.meta.env.BASE_URL;

export default function Hero() {
  const [ref, isVisible] = useScrollAnimation();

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
        <a href="#demo-reels" className="hero-visual" aria-label="Featured Automotive UGC Reel — View Portfolio">
          <video
            className="showreel-video"
            src={`${base}videos/previews/car.mp4`}
            poster={`${base}posters/car.jpg`}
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
        </a>
      </div>
    </section>
  );
}
