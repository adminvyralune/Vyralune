import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '/demo-ads', label: 'Demo Ads' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
      <div className="navbar-inner container">
        <Link to="/" className="logo" aria-label="Vyralune Home">
          <BrandLogo size="md" />
        </Link>

        <input
          type="checkbox"
          id="menu-toggle"
          className="menu-toggle"
          checked={mobileMenuOpen}
          onChange={(e) => setMobileMenuOpen(e.target.checked)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        />
        <label
          htmlFor="menu-toggle"
          className="hamburger"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </label>

        {/* Mobile menu overlay backdrop */}
        {mobileMenuOpen && (
          <div
            className="nav-overlay"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <nav className="nav-links" role="navigation" aria-label="Main navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="btn-primary nav-cta" onClick={() => setMobileMenuOpen(false)}>
                Book a Strategy Call
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
