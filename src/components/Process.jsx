import { useState } from 'react';
import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';

const steps = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    timeframe: 'Day 1–2',
    description: 'Comprehensive brand audit, audience analysis, and objective setting to establish a content framework aligned with measurable business outcomes.',
    clientInvolvement: [
      'Brand guidelines & asset audit',
      'Target audience & persona review',
      'Competitive creative analysis',
      'KPI & success metric definition',
      'Ad account/insights access (optional)',
    ],
    deliverables: ['Creative strategy deck', 'Script frameworks (3+)', 'Creator casting briefs', 'Production timeline'],
  },
  {
    number: '02',
    title: 'Production',
    timeframe: 'Day 3–5',
    description: 'Professional on-location or studio filming executed by experienced creators. Rigorous quality control ensuring brand consistency and technical excellence.',
    clientInvolvement: [
      'Product samples shipped to creators',
      'Real-time shoot approvals (optional)',
      'Daily production updates',
      'Raw footage review access',
    ],
    deliverables: ['All raw creator footage', 'Behind-the-scenes content', 'Production QA report'],
  },
  {
    number: '03',
    title: 'Post-Production',
    timeframe: 'Day 6–7',
    description: 'Precision editing, motion graphics, color grading, and sound design. Platform-specific optimization for maximum engagement and conversion performance.',
    clientInvolvement: [
      'First cut review (Round 1)',
      'Feedback consolidation (24h)',
      'Second cut review (Round 2)',
      'Final approval',
    ],
    deliverables: [
      'Final videos (all platform specs)',
      'Burned-in captions + SRT files',
      'Raw project files',
      'Thumbnail/cover selections',
    ],
  },
  {
    number: '04',
    title: 'Delivery & Analytics',
    timeframe: 'Day 8+',
    description: 'Final assets delivered in all required specifications with comprehensive performance tracking implementation and ongoing optimization recommendations.',
    clientInvolvement: [
      'Secure cloud delivery (Frame.io/Drive)',
      'Ad account setup for tracking',
      '30-day performance review call',
      'Quarterly creative audit (retainers)',
    ],
    deliverables: [
      'Asset delivery manifest',
      'UTM/Tracking implementation guide',
      'Performance dashboard access',
      'Optimization roadmap',
    ],
  },
];

export default function Process() {
  const { ref, isVisible, itemStyles } = useStaggeredAnimation({
    count: steps.length,
    delay: 0.12,
  });
  const [expandedStep, setExpandedStep] = useState(null);

  return (
    <section ref={ref} className={`process animate-fade-up ${isVisible ? 'visible' : ''}`} id="process" aria-labelledby="process-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="process-heading" className="section-header">Process</h2>
          <p className="section-subheadline">From brief to performing assets in 5–7 business days. Transparent timeline, clear client touchpoints.</p>
        </header>
        <div className="process-grid">
          {steps.map((step, index) => (
            <article
              key={index}
              className={`process-step animate-fade-up ${isVisible ? 'visible' : ''}`}
              style={itemStyles[index]}
            >
              <div className="step-header">
                <span className="step-number" aria-hidden="true">{step.number}</span>
                <span className="step-timeframe">{step.timeframe}</span>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              <button
                className="step-toggle"
                onClick={() => setExpandedStep(expandedStep === index ? null : index)}
                aria-expanded={expandedStep === index}
                aria-controls={`step-details-${index}`}
              >
                <span>{expandedStep === index ? 'Hide Details' : 'Show Details'}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className="step-details"
                id={`step-details-${index}`}
                hidden={expandedStep !== index}
              >
                <div className="detail-section">
                  <h4 className="detail-heading">What We Need From You</h4>
                  <ul className="detail-list">
                    {step.clientInvolvement.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="detail-section">
                  <h4 className="detail-heading">Deliverables</h4>
                  <ul className="detail-list">
                    {step.deliverables.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="process-note">
          <p><strong>What we need from you to start:</strong> Product samples, brand guidelines, target audience definition, and ad account/insights access (optional but recommended for optimization).</p>
        </div>
      </div>
    </section>
  );
}