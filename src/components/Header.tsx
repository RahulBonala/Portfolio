import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import './Header.css';

const NAV_LINKS = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'research', label: 'Research', index: '02' },
  { id: 'work', label: 'Work', index: '03' },
  { id: 'youtube', label: 'YouTube', index: '04' },
  { id: 'skills', label: 'Receipts', index: '05' },
  { id: 'approach', label: 'Approach', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const onBookingFlow = (pathname === '/teach' || pathname.startsWith('/teach/'));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const ids = ['home', ...NAV_LINKS.map((l) => l.id)];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.25 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-bar">
        <Link to="/" className="header-mark" aria-label="Rahul Bonala, home">
          <span className="header-mark-name">Rahul Bonala</span>
        </Link>

        <nav className="header-nav" role="navigation" aria-label="Main navigation">
          <ul>
            {NAV_LINKS.map(({ id, label, index }) => {
              const active = onHome && activeSection === id;
              return (
                <li key={id}>
                  <Link
                    to={`/#${id}`}
                    className={`header-link ${active ? 'active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="header-link-index" aria-hidden="true">{index}</span>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          {!onBookingFlow && (
            <Link to="/teach" className="header-book">
              Book a session
            </Link>
          )}
          <button
            type="button"
            className="header-theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" /><path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" /><path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <a href="/resume.pdf" download="Rahul_Bonala_Resume.pdf" className="header-resume" aria-label="Download resume">
            <span className="header-resume-label">Resume</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>

          <button
            className={`header-burger ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      <div className={`menu-overlay ${isMenuOpen ? 'open' : ''}`} aria-hidden={!isMenuOpen}>
        {!onBookingFlow && (
          <Link to="/teach" className="menu-overlay-book" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Book a session
          </Link>
        )}
        <nav aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map(({ id, label, index }, i) => (
              <li key={id} style={{ transitionDelay: isMenuOpen ? `${0.08 + i * 0.05}s` : '0s' }}>
                <Link to={`/#${id}`} onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
                  <span className="menu-overlay-index" aria-hidden="true">{index}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-overlay-foot">
          <a href="https://github.com/rahulbonala" target="_blank" rel="noopener noreferrer" tabIndex={isMenuOpen ? 0 : -1}>GitHub</a>
          <a href="https://www.linkedin.com/in/rahulbonala" target="_blank" rel="noopener noreferrer" tabIndex={isMenuOpen ? 0 : -1}>LinkedIn</a>
          <a href="https://www.youtube.com/channel/UCIfuWTDvEMRy-5Ib68FBcMg" target="_blank" rel="noopener noreferrer" tabIndex={isMenuOpen ? 0 : -1}>YouTube</a>
          <a href="https://www.instagram.com/rahul_bonala/" target="_blank" rel="noopener noreferrer" tabIndex={isMenuOpen ? 0 : -1}>Instagram</a>
          <a href="https://x.com/RahulBonala" target="_blank" rel="noopener noreferrer" tabIndex={isMenuOpen ? 0 : -1}>X</a>
          <a href="mailto:rahulbonala06@gmail.com" tabIndex={isMenuOpen ? 0 : -1}>Email</a>
          <a href="/resume.pdf" download="Rahul_Bonala_Resume.pdf" tabIndex={isMenuOpen ? 0 : -1}>Resume</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
