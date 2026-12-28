import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';
import { Link } from 'react-router-dom';

export default function About() {
  const stats = [
    { value: '500+', label: 'Vetted Creators Globally' },
    { value: '5–7 days', label: 'Average Turnaround' },
    { value: '25+', label: 'Countries Covered' },
  ];
  const { ref, isVisible, itemStyles } = useStaggeredAnimation({
    count: stats.length,
    delay: 0.12,
  });

  return (
    <section ref={ref} className={`about animate-fade-up ${isVisible ? 'visible' : ''}`} id="about" aria-labelledby="about-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="about-heading" className="section-header">About Vyralune</h2>
          <p className="section-subheadline">
            We combine platform-native creative strategy with a vetted global creator network to produce
            short-form video that actually converts — app installs, demo requests, attributed revenue.
          </p>
        </header>
        <div className="about-grid">
          <div className="about-content">
            <h3 className="about-title">Built for brands that demand performance, not just content.</h3>
            <div className="about-text">
              <p>
                Vyralune was founded to solve a simple problem: most UGC agencies deliver content that looks like UGC but performs like stock footage.
              </p>
              <p>
                We combine platform-native creative strategy with a vetted global creator network to produce short-form video that actually converts — whether that's app installs, demo requests, or attributed revenue.
              </p>
              <p>
                Every campaign is led by a dedicated creative strategist who owns the outcome, not just the output. From hook architecture to creator casting to post-production optimization, we treat UGC as a performance channel, not a content factory.
              </p>
            </div>
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`stat animate-fade-up ${isVisible ? 'visible' : ''}`}
                  style={itemStyles[index]}
                >
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-founder">
            <div className="founder-avatar">
              <span className="avatar-initials">VY</span>
            </div>
            <div className="founder-info">
              <h4 className="founder-name">Vyralune Founder</h4>
              <p className="founder-role">Founder & Creative Director</p>
              <p className="founder-bio">
                Former growth lead at a $200M DTC portfolio. Built and scaled UGC creative engines across beauty, fintech, health, and SaaS. Obsessed with the intersection of creative strategy and platform mechanics.
              </p>
              <div className="founder-credentials">
                <span>$50M+ in attributed ad spend managed</span>
                <span>Featured in Adweek, Marketing Brew</span>
                <span>Speaker: TikTok World, Meta Agency Summit</span>
              </div>
            </div>
          </div>
        </div>
        <div className="about-cta">
          <Link to="/book" className="btn-primary">
            Book a Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}
