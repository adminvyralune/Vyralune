import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';

const testimonials = [
  {
    quote: "Vyralune delivered 50+ UGC assets in our first month. The quality and speed completely changed our paid social performance — we saw a 3.2x ROAS improvement within 60 days.",
    name: "Sarah Chen",
    role: "Head of Growth",
    brand: "DTC Skincare Brand (US/UK)",
    initials: "SC",
  },
  {
    quote: "Finally a UGC agency that understands platform-native creative. Their team casts creators who actually use our product, and it shows in the engagement rates. 4.1x ROAS on TikTok.",
    name: "Marcus Johnson",
    role: "Founder & CEO",
    brand: "Health & Wellness App",
    initials: "MJ",
  },
  {
    quote: "The global creator network is real — we launched simultaneous campaigns in US, UK, Germany, and UAE with localized scripts and native creators. Turnaround was 7 days end-to-end.",
    name: "Priya Sharma",
    role: "VP Marketing",
    brand: "SaaS Platform (Series B)",
    initials: "PS",
  },
];

const clientLogos = [
  { name: 'DTC / Ecommerce', industry: 'Consumer Brands' },
  { name: 'SaaS / B2B Software', industry: 'Technology' },
  { name: 'Healthcare & Wellness', industry: 'Health' },
  { name: 'Beauty & Personal Care', industry: 'Cosmetics' },
  { name: 'Apparel & Fashion', industry: 'Apparel' },
  { name: 'Food & Beverage', industry: 'CPG' },
];

const getInitialsColor = (initials) => {
  const colors = [
    'bg-black', 'bg-gray-100', 'bg-gray-200',
  ];
  // Simple hash to assign consistent color
  let hash = 0;
  for (let i = 0; i < initials.length; i++) {
    hash = initials.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export default function Testimonials() {
  const { ref, isVisible, itemStyles } = useStaggeredAnimation({
    count: testimonials.length,
    delay: 0.14,
  });

  return (
    <section ref={ref} className={`testimonials animate-fade-up ${isVisible ? 'visible' : ''}`} id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="testimonials-heading" className="section-header">Client Results</h2>
        </header>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className={`testimonial-card animate-fade-up ${isVisible ? 'visible' : ''}`}
              style={itemStyles[index]}
            >
              <div className="testimonial-author-header">
                <div className="author-avatar" style={{ backgroundColor: getInitialsColor(testimonial.initials) }}>
                  {testimonial.initials}
                </div>
                <div className="author-info">
                  <span className="author-name">{testimonial.name}</span>
                  <span className="author-role">{testimonial.role}</span>
                  <span className="author-brand">{testimonial.brand}</span>
                </div>
              </div>
              <blockquote className="testimonial-quote">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
            </article>
          ))}
        </div>
        <div className="client-logos" aria-label="Industries served">
          <h3 className="logos-heading">Industries We Produce For</h3>
          <div className="logos-grid">
            {clientLogos.map((client, index) => (
              <div key={index} className="logo-item">
                <span className="logo-name">{client.name}</span>
                <span className="logo-industry">{client.industry}</span>
              </div>
            ))}
          </div>
          <p className="logos-note">Real client logos and case studies coming soon. Ask us for relevant examples in your industry.</p>
        </div>
      </div>
    </section>
  );
}
