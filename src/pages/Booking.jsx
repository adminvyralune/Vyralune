import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RECIPIENT_EMAIL = 'admin.vyralune@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '06:00 PM'];
const TIMEZONES = ['EST (UTC-5)', 'PST (UTC-8)', 'GMT (UTC+0)', 'CET (UTC+1)', 'GST (UTC+4)', 'IST (UTC+5:30)'];

function getUpcomingBusinessDays(count = 6) {
  const days = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  while (days.length < count) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      days.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        label: cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function buildGoogleCalendarUrl({ dateIso, slot, name, company }) {
  const [time, meridiem] = slot.split(' ');
  const [rawH, rawM] = time.split(':').map(Number);
  let h = rawH % 12;
  if (meridiem === 'PM') h += 12;
  const start = `${dateIso.replace(/-/g, '')}T${String(h).padStart(2, '0')}${String(rawM).padStart(2, '0')}00`;
  const endTotalMin = h * 60 + rawM + 30;
  const endH = Math.floor(endTotalMin / 60);
  const endM = endTotalMin % 60;
  const end = `${dateIso.replace(/-/g, '')}T${String(endH).padStart(2, '0')}${String(endM).padStart(2, '0')}00`;
  const title = `Vyralune UGC Strategy Call — ${company || name || 'New Brand'}`;
  const details = `30-minute UGC strategy call with Vyralune.\nContact: ${RECIPIENT_EMAIL}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}&add=${encodeURIComponent(RECIPIENT_EMAIL)}`;
}

export default function Booking() {
  const days = useMemo(() => getUpcomingBusinessDays(6), []);
  const [selectedDay, setSelectedDay] = useState(days[0]?.iso || '');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [fallbackMailto, setFallbackMailto] = useState('');

  const selectedDayObj = days.find((d) => d.iso === selectedDay) || days[0];
  const gcalUrl = buildGoogleCalendarUrl({
    dateIso: selectedDay,
    slot: selectedSlot,
    name,
    company,
  });

  const handleBook = async (e) => {
    e.preventDefault();
    const subject = `Strategy Call Request: ${selectedDayObj.weekday}, ${selectedDayObj.label} at ${selectedSlot} (${timezone}) — ${company || name}`;
    const bodyText = `Strategy Call Request\n\nDate: ${selectedDayObj.weekday}, ${selectedDayObj.label} (${selectedDay})\nTime: ${selectedSlot} (${timezone})\nName: ${name}\nEmail: ${email}\nBrand: ${company || 'N/A'}\nNotes: ${notes || 'None'}`;
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    setFallbackMailto(mailtoHref);

    setStatus('submitting');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          company: company || 'N/A',
          date: `${selectedDayObj.weekday}, ${selectedDayObj.label} (${selectedDay})`,
          time: `${selectedSlot} (${timezone})`,
          notes: notes || 'None',
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: controller.signal,
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error('Could not send automatically.');
      }
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <>
      <Navbar />
      <main className="booking-page">
        <section className="booking-hero">
          <div className="container">
            <span className="booking-eyebrow">Book a Strategy Call</span>
            <h1 className="booking-headline">
              Let&apos;s plan your next UGC campaign
            </h1>
            <p className="booking-subheadline">
              30-minute call to review your brand, goals, and platform strategy. We&apos;ll recommend the right package, creator mix, and timeline — no commitment required.
            </p>
            <div className="booking-actions">
              <a href="#booking-calendar-heading" className="btn-primary booking-cta">
                Pick a Time Below
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={gcalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Add to Google Calendar
              </a>
            </div>
            <p className="booking-note">
              Prefer email? {RECIPIENT_EMAIL} • We reply within 24 hours
            </p>
          </div>
        </section>

        {/* Interactive Calendar Slot Picker */}
        <section className="booking-calendar" aria-labelledby="booking-calendar-heading">
          <div className="container">
            <div className="booking-calendar-inner">
              <div className="booking-calendar-form">
                <h2 id="booking-calendar-heading" className="booking-calendar-heading">Pick a Time</h2>
                <p className="booking-calendar-subhead">Choose a 30-minute slot that works for you.</p>

                <form className="booking-scheduler" onSubmit={handleBook}>
                  <div className="scheduler-block">
                    <span className="scheduler-label">1. Select Day</span>
                    <div className="scheduler-days" role="radiogroup" aria-label="Select date">
                      {days.map((d) => (
                        <button
                          key={d.iso}
                          type="button"
                          role="radio"
                          aria-checked={selectedDay === d.iso}
                          className={`scheduler-pill ${selectedDay === d.iso ? 'active' : ''}`}
                          onClick={() => setSelectedDay(d.iso)}
                        >
                          <span className="scheduler-weekday">{d.weekday}</span>
                          <span className="scheduler-date">{d.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="scheduler-block">
                    <div className="scheduler-row-head">
                      <span className="scheduler-label">2. Select Time (30 min)</span>
                      <select
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="scheduler-tz"
                        aria-label="Select timezone"
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>{tz}</option>
                        ))}
                      </select>
                    </div>
                    <div className="scheduler-slots" role="radiogroup" aria-label="Select time slot">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          role="radio"
                          aria-checked={selectedSlot === slot}
                          className={`scheduler-slot ${selectedSlot === slot ? 'active' : ''}`}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="scheduler-block">
                    <span className="scheduler-label">3. Your Details</span>
                    <div className="scheduler-fields">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        placeholder="Business Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <input
                        type="text"
                        placeholder="Brand / Company Name"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                      <textarea
                        rows="3"
                        placeholder="Goals, platforms, or product link (optional)"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%' }}
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting'
                      ? 'Confirming Slot...'
                      : `Confirm ${selectedDayObj?.weekday} ${selectedDayObj?.label} · ${selectedSlot}`}
                  </button>

                  {status === 'success' && (
                    <div className="form-status form-status--success" role="status">
                      <span>
                        Call request sent for {selectedDayObj?.weekday}, {selectedDayObj?.label} at {selectedSlot} ({timezone})!
                      </span>
                      <a href={gcalUrl} target="_blank" rel="noopener noreferrer" className="form-status-link">
                        Add to Google Calendar →
                      </a>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="form-status form-status--error" role="alert">
                      <span>Could not send automatically.</span>
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {fallbackMailto && (
                          <a href={fallbackMailto} className="form-status-link">
                            Send via Email App
                          </a>
                        )}
                        <a href={gcalUrl} target="_blank" rel="noopener noreferrer" className="form-status-link">
                          Add to Google Calendar
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              <div className="booking-calendar-info">
                <div className="booking-info-card">
                  <h3 className="booking-info-title">What to Expect</h3>
                  <ul className="booking-info-list">
                    <li className="booking-info-item">
                      <span className="booking-info-number">01</span>
                      <span className="booking-info-text">30-minute strategy call — no sales pitch, no commitment</span>
                    </li>
                    <li className="booking-info-item">
                      <span className="booking-info-number">02</span>
                      <span className="booking-info-text">We&apos;ll review your brand, goals, and platform strategy</span>
                    </li>
                    <li className="booking-info-item">
                      <span className="booking-info-number">03</span>
                      <span className="booking-info-text">You&apos;ll get a tailored proposal within 24 hours</span>
                    </li>
                    <li className="booking-info-item">
                      <span className="booking-info-number">04</span>
                      <span className="booking-info-text">Turnaround: 5–7 business days from approved scripts</span>
                    </li>
                  </ul>
                </div>

                <div className="booking-info-card">
                  <h3 className="booking-info-title">Come Prepared</h3>
                  <ul className="booking-info-list">
                    <li className="booking-info-item">
                      <span className="booking-info-number">01</span>
                      <span className="booking-info-text">Know your goal: app installs, demo requests, ROAS, or brand awareness</span>
                    </li>
                    <li className="booking-info-item">
                      <span className="booking-info-number">02</span>
                      <span className="booking-info-text">Pick your platform: TikTok, Reels, Shorts, Meta Ads, or Amazon/Shopify</span>
                    </li>
                    <li className="booking-info-item">
                      <span className="booking-info-number">03</span>
                      <span className="booking-info-text">Have a budget in mind — see our <Link to="/services">pricing ranges</Link></span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="booking-prep" aria-labelledby="booking-prep-heading">
          <div className="container">
            <h2 id="booking-prep-heading" className="section-header">Before the Call</h2>
            <p className="section-subheadline">Come prepared so we can make the most of 30 minutes.</p>
            <div className="booking-prep-grid">
              <div className="prep-card">
                <span className="prep-number">01</span>
                <h3 className="prep-title">Know your goal</h3>
                <p className="prep-text">App installs, demo requests, ROAS, brand awareness — what does success look like?</p>
              </div>
              <div className="prep-card">
                <span className="prep-number">02</span>
                <h3 className="prep-title">Pick your platform</h3>
                <p className="prep-text">TikTok, Instagram Reels, YouTube Shorts, Meta Ads, or Amazon/Shopify PDP?</p>
              </div>
              <div className="prep-card">
                <span className="prep-number">03</span>
                <h3 className="prep-title">Have a budget in mind</h3>
                <p className="prep-text">See our <Link to="/services">pricing ranges</Link> so we can match the right package.</p>
              </div>
              <div className="prep-card">
                <span className="prep-number">04</span>
                <h3 className="prep-title">Timeline</h3>
                <p className="prep-text">When do you need the first assets? Standard turnaround is 5–7 days.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="booking-faq" aria-labelledby="booking-faq-heading">
          <div className="container">
            <h2 id="booking-faq-heading" className="section-header">Booking FAQ</h2>
            <div className="booking-faq-list">
              <div className="booking-faq-item">
                <h3 className="booking-faq-question">Is the call really free?</h3>
                <p className="booking-faq-answer">Yes. It&apos;s a 30-minute strategy conversation — no sales pitch, no commitment.</p>
              </div>
              <div className="booking-faq-item">
                <h3 className="booking-faq-question">What happens after the call?</h3>
                <p className="booking-faq-answer">We&apos;ll send a tailored proposal with package options, timeline, and creator recommendations within 24 hours.</p>
              </div>
              <div className="booking-faq-item">
                <h3 className="booking-faq-question">Can I book without a call?</h3>
                <p className="booking-faq-answer">Yes — use the <Link to="/contact">contact form</Link> and we&apos;ll reply with a proposal based on your answers.</p>
              </div>
              <div className="booking-faq-item">
                <h3 className="booking-faq-question">Do you work with international brands?</h3>
                <p className="booking-faq-answer">Yes. Our creator network spans 25+ countries and we produce localized content in 12+ languages.</p>
              </div>
              <div className="booking-faq-item">
                <h3 className="booking-faq-question">Can I reschedule or cancel?</h3>
                <p className="booking-faq-answer">Yes. You&apos;ll receive a confirmation email with reschedule and cancel links after booking.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
