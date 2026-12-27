import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function LeadMagnet() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/YOUR_FORM_ID';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const formData = new FormData(e.target);
    formData.append('subject', 'Vyralune Lead Magnet — Free UGC Creative Brief');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Brief sent to your inbox. Check spam if you don&apos;t see it.' });
        e.target.reset();
      } else {
        setStatus({ type: 'error', message: 'Couldn&apos;t send. Email admin.vyralune@gmail.com instead.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Couldn&apos;t send. Email admin.vyralune@gmail.com instead.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={{current: null}} className={`lead-magnet animate-fade-up`} id="lead-magnet" aria-labelledby="lead-magnet-heading">
      <div className="container">
        <div className="lead-magnet-card">
          <div className="lead-magnet-content">
            <header className="lead-magnet-header">
              <h2 id="lead-magnet-heading" className="lead-magnet-headline">Get the Free UGC Creative Brief</h2>
              <p className="lead-magnet-subheadline">
                A proven framework for high-converting short-form video: hook architecture, creator casting checklist, platform specs, and a 7-day production timeline.
              </p>
            </header>
            <form className="lead-magnet-form" onSubmit={handleSubmit} noValidate>
              <div className="lead-form-row">
                <div className="lead-form-group">
                  <label htmlFor="lm-name" className="lead-form-label">Full Name</label>
                  <input id="lm-name" name="name" type="text" required placeholder="Jane Doe" autoComplete="name" />
                </div>
                <div className="lead-form-group">
                  <label htmlFor="lm-email" className="lead-form-label">Work Email</label>
                  <input id="lm-email" name="email" type="email" required placeholder="jane@brand.com" autoComplete="email" />
                </div>
              </div>
              <div className="lead-form-group">
                <label htmlFor="lm-brand" className="lead-form-label">Brand / Company</label>
                <input id="lm-brand" name="brand" type="text" placeholder="Your brand name" />
              </div>
              <button type="submit" className="btn-primary lead-submit" disabled={submitting} style={{ width: '100%' }}>
                {submitting ? 'Sending…' : 'Send Me the Brief'}
              </button>
              {status && (
                <div className={`form-status form-status--${status.type}`} role="alert" aria-live="polite">
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
          <div className="lead-magnet-preview">
            <h3 className="lead-preview-title">Inside the brief:</h3>
            <ul className="lead-preview-list">
              <li>The 3-hook framework that stops the scroll</li>
              <li>Creator casting checklist (what to look for, red flags)</li>
              <li>Platform spec sheet: TikTok, Reels, Shorts, Meta</li>
              <li>7-day production timeline from brief to delivery</li>
              <li>Revision & approval workflow template</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
