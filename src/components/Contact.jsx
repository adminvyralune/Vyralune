import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const RECIPIENT_EMAIL = 'admin.vyralune@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

export default function Contact() {
  const [ref, isVisible] = useScrollAnimation();
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState('');
  const [copied, setCopied] = useState(false);
  const [lastBody, setLastBody] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const payload = {
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      company: formData.get('company') || '',
      website: formData.get('website') || 'Not provided',
      budget: formData.get('budget') || 'Not provided',
      goal: formData.get('goal') || 'Not provided',
      timeline: formData.get('timeline') || 'Not provided',
      message: formData.get('message') || '',
      _subject: `New UGC Inquiry from ${formData.get('name') || 'Client'} (${formData.get('company') || 'N/A'}) - Vyralune`,
      _template: 'table',
      _captcha: 'false',
    };

    const mailtoBody = `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company}\nWebsite/IG: ${payload.website}\nBudget: ${payload.budget}\nGoal: ${payload.goal}\nTimeline: ${payload.timeline}\n\nMessage:\n${payload.message}`;
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(mailtoBody)}`;
    setFallbackMailto(mailtoHref);
    setLastBody(mailtoBody);
    setCopied(false);

    setStatus('submitting');
    setErrorMessage('');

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
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Could not send inquiry automatically.');
      }

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err.name === 'AbortError'
          ? 'Request timed out. You can send directly via your email app below.'
          : err.message || 'Unable to send automatically. You can send via your email app below.'
      );
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleCopy = () => {
    if (!lastBody) return;
    navigator.clipboard?.writeText(lastBody).then(() => setCopied(true)).catch(() => {});
  };

  return (
    <section ref={ref} className={`contact animate-fade-up ${isVisible ? 'visible' : ''}`} id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-header-wrapper" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 id="contact-heading" className="contact-headline">Start Your UGC Campaign</h2>
          <p className="contact-subheadline">Tell us about your brand and goals — we&apos;ll reply within 24 hours.</p>
        </header>
        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  required
                  autoComplete="name"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Business Email"
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="company"
                  id="company"
                  placeholder="Brand / Company Name"
                  required
                  autoComplete="organization"
                />
              </div>
              <div className="form-group">
                <input
                  type="url"
                  name="website"
                  id="website"
                  placeholder="Website / Instagram / Product Link"
                  autoComplete="url"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <select name="budget" id="budget" defaultValue="" required>
                  <option value="" disabled>Monthly UGC Budget</option>
                  <option value="Under $1,000">Under $1,000</option>
                  <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                  <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                  <option value="$15,000+">$15,000+</option>
                </select>
              </div>
              <div className="form-group">
                <select name="goal" id="goal" defaultValue="" required>
                  <option value="" disabled>Primary Goal</option>
                  <option value="Paid Ads (TikTok/Meta/Shorts)">Paid Ads (TikTok/Meta/Shorts)</option>
                  <option value="Organic Growth">Organic Growth</option>
                  <option value="Client Testimonials">Client Testimonials</option>
                  <option value="Product Launch">Product Launch</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <select name="timeline" id="timeline" defaultValue="" required>
                <option value="" disabled>Timeline / Deadline</option>
                <option value="ASAP">ASAP</option>
                <option value="Within 2 Weeks">Within 2 Weeks</option>
                <option value="Within 1 Month">Within 1 Month</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                id="message"
                placeholder="Project Details & Objectives"
                rows="4"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn-primary contact-submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending Inquiry...' : 'Send Inquiry — Get Reply in 24h'}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            {status === 'success' && (
              <div className="form-status form-status--success" role="status">
                Inquiry sent directly to {RECIPIENT_EMAIL}! We&apos;ll reply within 24 hours.
              </div>
            )}

            {status === 'error' && (
              <div className="form-status form-status--error" role="alert">
                <span>{errorMessage}</span>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {fallbackMailto && (
                    <a href={fallbackMailto} className="form-status-link">
                      Open in Email App
                    </a>
                  )}
                  <button type="button" onClick={handleCopy} className="form-status-link">
                    {copied ? 'Copied!' : 'Copy Details'}
                  </button>
                </div>
              </div>
            )}

            <p className="form-privacy">By submitting, you agree to our Privacy Policy. No spam — NDA available on request.</p>
          </form>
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
