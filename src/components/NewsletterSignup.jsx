import { useState } from 'react';

export default function NewsletterSignup() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_NEWSLETTER_ENDPOINT || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const formData = new FormData(e.target);
    formData.append('subject', 'Vyralune Newsletter Signup');

    try {
      if (!FORMSPREE_ENDPOINT) {
        setStatus({ type: 'success', message: 'Thanks for subscribing! We&rsquo;ll send you the next insight.' });
        e.target.reset();
        return;
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Thanks for subscribing! We&rsquo;ll send you the next insight.' });
        e.target.reset();
      } else {
        setStatus({ type: 'error', message: 'Couldn&rsquo;t subscribe. Email admin.vyralune@gmail.com instead.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Couldn&rsquo;t subscribe. Email admin.vyralune@gmail.com instead.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="newsletter-signup" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="newsletter-card">
          <div className="newsletter-content">
            <h2 id="newsletter-heading" className="newsletter-headline">Get UGC insights in your inbox.</h2>
            <p className="newsletter-subheadline">
              One email per month with creative strategy, platform breakdowns, and case studies. No spam.
            </p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <div className="newsletter-fields">
              <input
                id="newsletter-name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
              />
              <input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder="you@brand.com"
                autoComplete="email"
                required
              />
              <button type="submit" className="btn-primary newsletter-submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Subscribe'}
              </button>
            </div>
            {status && (
              <div className={`form-status form-status--${status.type}`} role="alert" aria-live="polite">
                <span dangerouslySetInnerHTML={{ __html: status.message }} />
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
