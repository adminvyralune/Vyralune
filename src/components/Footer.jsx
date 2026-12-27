import BrandLogo from './BrandLogo';
import { Link } from 'react-router-dom';

const socialLinks = [
  { href: 'https://www.instagram.com/vyralune.official?gwpx=MTBjZnM0bnF5OTdxOA%3D%3D', label: 'Instagram', icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )},
  { href: 'https://www.facebook.com/profile.php?id=61598119282213', label: 'Facebook', icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )},
  { href: 'https://www.linkedin.com/company/linkedin.com-vyralune/home/', label: 'LinkedIn', icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )},
  { href: 'https://mail.google.com/mail/?view=cm&fs=1&to=admin.vyralune@gmail.com&su=UGC%20Campaign%20Inquiry&body=Hi%20Vyralune%20Team%2C%0A%0AI%20am%20interested%20in%20your%20UGC%20video%20services.%20Could%20we%20schedule%20a%20strategy%20call%3F', label: 'Email', icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )}
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Vyralune Home">
              <BrandLogo size="sm" />
            </Link>
            <p className="footer-copyright">
              © 2026 VYRALUNE. All rights reserved.
            </p>
            <p className="footer-legal">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=admin.vyralune@gmail.com&su=UGC%20Campaign%20Inquiry&body=Hi%20Vyralune%20Team%2C%0A%0AI%20am%20interested%20in%20your%20UGC%20video%20services.%20Could%20we%20schedule%20a%20strategy%20call%3F" target="_blank" rel="noopener noreferrer" style={{ textTransform: 'lowercase' }}>admin.vyralune@gmail.com</a> ·{' '}
              <Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link>
            </p>
          </div>
          <nav className="footer-social" aria-label="Social media links">
            <ul className="social-list">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="social-link"
                    aria-label={social.label}
                    target={social.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel={social.href.startsWith('mailto') ? '' : 'noopener noreferrer'}
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}