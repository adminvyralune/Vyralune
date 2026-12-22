import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// GitHub-only backend: enquiries are captured as pre-filled issues in the repo.
// No server, no API keys, no third-party form service (and no email verification) required.
const GITHUB_REPO = 'adminvyralune/Vyralune';
const GITHUB_ISSUE_URL = `https://github.com/${GITHUB_REPO}/issues/new`;
const RECIPIENT_EMAIL = 'admin.vyralune@gmail.com';

export default function Contact() {
  const [ref, isVisible] = useScrollAnimation();
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState('');
  const [copied, setCopied] = useState(false);
  const [lastBody, setLastBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const company = formData.get('company') || '';
    const website = formData.get('website') || 'Not provided';
    const budget = formData.get('budget') || 'Not provided';
    const goal = formData.get('goal') || 'Not provided';
    const timeline = formData.get('timeline') || 'Not provided';
    const message = formData.get('message') || '';

    const title = `New UGC Inquiry from ${name} (${company || 'N/A'}) - Vyralune`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company}`,
      `Website/IG: ${website}`,
      `Budget: ${budget}`,
      `Goal: ${goal}`,
      `Timeline: ${timeline}`,
      '',
      'Message:',
      message,
      '',
      '---',
      'Submitted via the Vyralune "Start Your UGC Campaign" form.',
    ].join('\n');

    // Mailto fallback for customers who prefer (or cannot use) GitHub.
    const mailtoBody = `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nWebsite/IG: ${website}\nBudget: ${budget}\nGoal: ${goal}\nTimeline: ${timeline}\n\nMessage:\n${message}`;
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(mailtoBody)}`;
    setFallbackMailto(mailtoHref);
    setLastBody(mailtoBody);
    setCopied(false);

    setStatus('submitting');
    setErrorMessage('');

    try {
      const issueUrl = `${GITHUB_ISSUE_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
      const opened = window.open(issueUrl, '_blank', 'noopener,noreferrer');

      // If the popup was blocked, fall back to navigating the current tab.
      if (!opened) {
        window.location.href = issueUrl;
      }

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err && err.message ? `Unable to open GitHub: ${err.message}` : 'Unable to open GitHub. You can send your enquiry via your email app below.',
      );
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
              {status === 'submitting' ? 'Opening GitHub Issue...' : 'Send Inquiry — Get Reply in 24h'}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            {status === 'success' && (
              <div className="form-status form-status--success" role="status">
                Inquiry details prepared! A GitHub issue has been opened with your brief — please submit it to send.
                {fallbackMailto && (
                  <div style={{ marginTop: '0.75rem' }}>
                    <a href={fallbackMailto} className="form-status-link">
                      Prefer email? Open in your email app
                    </a>
                  </div>
                )}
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
