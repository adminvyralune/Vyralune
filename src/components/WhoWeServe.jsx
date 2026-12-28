import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';

const industries = [
  {
    name: 'DTC / Ecommerce',
    description: 'Product launches, seasonal campaigns, and always-on paid social creative that drives ROAS.',
    icon: '🛍️',
  },
  {
    name: 'SaaS / B2B Software',
    description: 'App installs, demo requests, and attribution-focused UGC for growth-stage platforms.',
    icon: '💻',
  },
  {
    name: 'Healthcare & Wellness',
    description: 'Compliance-safe creative for supplements, skincare, and health brands — built for trust.',
    icon: '🧴',
  },
  {
    name: 'Beauty & Personal Care',
    description: 'Before/after social proof, tutorial-style UGC, and creator-led product launches.',
    icon: '💄',
  },
  {
    name: 'Apparel & Fashion',
    description: 'Fit demos, styling content, and creator-led campaigns for clothing and accessories.',
    icon: '👕',
  },
  {
    name: 'Food & Beverage',
    description: 'Recipe content, taste tests, and lifestyle UGC for CPG and restaurant brands.',
    icon: '🍽️',
  },
];

export default function WhoWeServe() {
  const { ref, isVisible, itemStyles } = useStaggeredAnimation({
    count: industries.length,
    delay: 0.1,
  });

  return (
    <section ref={ref} className={`who-we-serve animate-fade-up ${isVisible ? 'visible' : ''}`} id="who-we-serve" aria-labelledby="who-we-serve-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="who-we-serve-heading" className="section-header">Who We Serve</h2>
          <p className="section-subheadline">Performance UGC built for your industry.</p>
        </header>
        <div className="industry-grid">
          {industries.map((industry, index) => (
            <article
              key={index}
              className={`industry-card animate-fade-up ${isVisible ? 'visible' : ''}`}
              style={itemStyles[index]}
            >
              <span className="industry-icon">{industry.icon}</span>
              <h3 className="industry-title">{industry.name}</h3>
              <p className="industry-description">{industry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
