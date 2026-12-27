import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/admin.vyralune@gmail.com';

export default function LeadMagnet() {
  const [ref, isVisible] = useScrollAnimation();
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const formData = new FormData(e.target);
    const payload = {
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      brand: formData.get('brand') || 'Not provided',
      _subject: 'Vyralune Lead Magnet — Free UGC Creative Brief',
      _template: 'table',
      _captcha: 'false',
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && result.success !== 'false' && result.success !== false) {
        setStatus({ type: 'success', message: "Brief request sent! We'll email it to you shortly." });
        e.target.reset();
      } else {
        setStatus({ type: 'error', message: "Couldn't send right now. Email admin.vyralune@gmail.com instead." });
      }
    } catch {
      setStatus({ type: 'error', message: "Couldn't send right now. Email admin.vyralune@gmail.com instead." });
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <section ref={ref} className={`lead-magnet animate-fade-up ${isVisible ? 'visible' : ''}`} id="lead-magnet" aria-labelledby="lead-magnet-heading">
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
