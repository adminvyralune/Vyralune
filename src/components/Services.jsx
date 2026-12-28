import { useState } from 'react';
import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';

const services = [
  {
    number: '01',
    title: 'UGC Video Advertising',
    description: 'Performance-optimized short-form video campaigns for TikTok, Instagram Reels, and YouTube Shorts. Platform-specific creative strategies designed for measurable conversion outcomes.',
    deliverables: [
      '10–20 vertical videos/month (9:16)',
      '3 hook variations per script',
      'Raw footage + project files included',
      'Captions, sound design, color grade',
      'Paid ad usage rights (all platforms)',
      'Spark Ads / Branded Content setup',
    ],
    packages: [
      { name: 'One-Off Campaign Pack', assets: '15–30 videos', timeline: '2–3 weeks', price: 'Starting from $3,500', ideal: 'Product launch, seasonal push' },
      { name: 'Monthly UGC Retainer', assets: '30–60+ videos/mo', timeline: 'Rolling weekly', price: 'Starting from $4,500/mo', ideal: 'Always-on paid social, scaling' },
      { name: 'Creator Casting + Production', assets: '10–20 videos', timeline: '10–14 days', price: 'Starting from $2,500', ideal: 'Brands with in-house editing' },
    ],
    turnaround: 'Script in 48h • First cut in 5 days • 2 revision rounds',
    platforms: 'TikTok, Instagram Reels, YouTube Shorts, Meta Ads, Spark Ads, Amazon/Shopify',
  },
  {
    number: '02',
    title: 'Product Demonstrations',
    description: 'High-production product showcases and feature walkthroughs that establish credibility and accelerate purchase decisions. Meticulously crafted for brand alignment and audience trust.',
    deliverables: [
      '8–15 demo videos (9:16 + 16:9)',
      'Feature-closeup + lifestyle mix',
      'Raw footage + project files',
      'Captions in 5+ languages',
      'Paid ad usage rights',
      'Platform-specific exports',
    ],
    packages: [
      { name: 'Launch Demo Pack', assets: '8–12 videos', timeline: '2 weeks', price: 'Starting from $2,500', ideal: 'New product/feature release' },
      { name: 'Evergreen Demo Library', assets: '15–25 videos', timeline: '3–4 weeks', price: 'Starting from $5,000', ideal: 'PDP, email, paid social' },
      { name: 'Creator-Led Demos', assets: '10–20 videos', timeline: '10–14 days', price: 'Starting from $3,000', ideal: 'Authentic hands-on feel' },
    ],
    turnaround: 'Storyboard in 48h • Shoot in 3–5 days • Edit in 3 days',
    platforms: 'Instagram Reels, TikTok, YouTube, Amazon/Shopify PDP, Website, Email',
  },
  {
    number: '03',
    title: 'Client Testimonials',
    description: 'Authentic customer advocacy content produced to professional standards. Structured narratives that validate your value proposition and strengthen market positioning.',
    deliverables: [
      '6–12 testimonial videos (9:16 + 16:9)',
      'Customer-sourced or creator-portrayed',
      'Raw interviews + polished cuts',
      'Burned-in captions + SRT files',
      'Paid ad usage rights',
      'Case study write-ups (optional)',
    ],
    packages: [
      { name: 'Testimonial Sprint', assets: '6–8 videos', timeline: '2 weeks', price: 'Starting from $2,000', ideal: 'Trust-building for ads/landing pages' },
      { name: 'Ongoing Advocacy Program', assets: '3–5 videos/mo', timeline: 'Rolling', price: 'Starting from $1,800/mo', ideal: 'Continuous social proof pipeline' },
      { name: 'Enterprise Case Studies', assets: '4–6 deep-dives', timeline: '4–6 weeks', price: 'Starting from $4,000', ideal: 'B2B sales enablement' },
    ],
    turnaround: 'Outreach & scheduling in 3 days • Shoot in 2 days • Edit in 4 days',
    platforms: 'LinkedIn, Meta Ads, Website, Sales Decks, Email, YouTube',
  },
  {
    number: '04',
    title: 'Content Strategy & Scripting',
    description: 'Comprehensive creative strategy from audience analysis through final delivery. Data-driven frameworks ensuring every asset serves defined business objectives and brand consistency.',
    deliverables: [
      'Competitive creative audit',
      'Audience & hook research',
      'Script frameworks (3+ per concept)',
      'Storyboards & shot lists',
      'Creator briefs & casting specs',
      'Performance tracking setup',
    ],
    packages: [
      { name: 'Strategy Sprint', assets: 'Full playbook', timeline: '1 week', price: 'Starting from $2,500', ideal: 'New brands, pivot campaigns' },
      { name: 'Monthly Creative Direction', assets: 'Ongoing', timeline: 'Retainer', price: 'Starting from $3,000/mo', ideal: 'Scaling brands, multi-market' },
      { name: 'Script Bank', assets: '20–50 scripts', timeline: '2 weeks', price: 'Starting from $3,000', ideal: 'In-house production teams' },
    ],
    turnaround: 'Research in 2 days • Framework in 3 days • Scripts in 2 days',
    platforms: 'All short-form platforms — strategy is platform-agnostic',
  },
];

export default function Services() {
  const { ref, isVisible, itemStyles } = useStaggeredAnimation({
    count: services.length,
    delay: 0.1,
  });
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <section ref={ref} className={`services animate-fade-up ${isVisible ? 'visible' : ''}`} id="services" aria-labelledby="services-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="services-heading" className="section-header">Services</h2>
          <p className="section-subheadline">Four engagement models. Transparent deliverables. Platform-ready assets.</p>
          <div className="pricing-disclaimer">
            <strong>Pricing transparency:</strong> All prices shown are starting estimates per project. Final quotes depend on volume, creator rates, and turnaround. All packages include scripting, production, post-production, and paid ad usage rights across all platforms.
          </div>
        </header>
        <div className="services-list">
          {services.map((service, index) => (
            <article
              key={index}
              className={`service-item animate-fade-up ${isVisible ? 'visible' : ''}`}
              style={itemStyles[index]}
            >
              <span className="service-number" aria-hidden="true">{service.number}</span>
              <div className="service-content">
                <div className="service-header">
                  <h3 className="service-title">{service.title}</h3>
                  <button
                    className="service-toggle"
                    onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    aria-expanded={expandedIndex === index}
                    aria-controls={`service-details-${index}`}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>
                <p className="service-description">{service.description}</p>
                <div
                  className="service-details"
                  id={`service-details-${index}`}
                  hidden={expandedIndex !== index}
                >
                  <div className="details-grid">
                    <div className="detail-column">
                      <h4 className="detail-heading">Deliverables</h4>
                      <ul className="detail-list">
                        {service.deliverables.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="detail-column">
                      <h4 className="detail-heading">Engagement Models</h4>
                      <div className="packages-list">
                        {service.packages.map((pkg, i) => (
                          <div key={i} className="package-card">
                            <span className="package-name">{pkg.name}</span>
                            <span className="package-price">{pkg.price}</span>
                            <span className="package-assets">{pkg.assets}</span>
                            <span className="package-timeline">{pkg.timeline}</span>
                            <span className="package-ideal">{pkg.ideal}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="detail-column">
                      <h4 className="detail-heading">Turnaround</h4>
                      <p className="turnaround-text">{service.turnaround}</p>
                      <h4 className="detail-heading">Platform Specs</h4>
                      <p className="platforms-text">{service.platforms}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}