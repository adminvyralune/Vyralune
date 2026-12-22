import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className={`contact animate-fade-up ${isVisible ? 'visible' : ''}`} id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-header-wrapper" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 id="contact-heading" className="contact-headline">Start Your UGC Campaign</h2>
          <p className="contact-subheadline">Tell us about your brand and goals — we&apos;ll reply within 24 hours.</p>
        </header>
        <div className="contact-layout">
          <div className="contact-alternatives">
            <h3 className="alternatives-heading">Direct Contact</h3>
            <div className="alternatives-links">
              <a href="mailto:admin.vyralune@gmail.com" className="alternative-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <span>admin.vyralune@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/vyralune.official?gwpx=MTBjZnM0bnF5OTdxOA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="alternative-link"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                <span>Instagram DM</span>
              </a>
            </div>
            <p className="alternatives-note">Reply within 24 hours • NDA available • No spam</p>
          </div>
        </div>
      </div>
    </section>
  );
}
