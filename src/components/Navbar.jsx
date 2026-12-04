import { useEffect, useState } from 'react';
import { ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { navigationLinks, profileData } from '../data/portfolioData.js';
import '../styles/Navbar.css';

export default function Navbar({
  theme,
  onToggleTheme,
  activeProjectMode,
  onNavigateSection,
}) {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 18);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (activeProjectMode) {
      setActiveSection('projects');
      return;
    }

    const sectionIds = navigationLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeProjectMode]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(targetId);
    } else {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isLight = theme === 'light';
  const nameParts = profileData.name.trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.pop() : '';
  const firstName = nameParts.join(' ');

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="capsule-nav-shell">
        <div className="navbar-capsule">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="navbar-brand"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label={`${profileData.name} — Home`}
          >
            <span className="brand-name">
              {firstName}
              {lastName && (
                <>
                  {' '}
                  <span className="brand-name-accent">{lastName}</span>
                </>
              )}
            </span>
          </a>

          {/* Zone 2: Capsule Navigation Links */}
          <nav className="navbar-nav" aria-label="Primary Navigation">
            {navigationLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-link ${
                  activeSection === item.id ? 'nav-link--active' : ''
                }`}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle Icon + Resume CTA + Mobile Menu Trigger */}
          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={
                isLight ? 'Switch to dark theme' : 'Switch to light theme'
              }
              title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            >
              {isLight ? (
                <Moon size={17} aria-hidden="true" />
              ) : (
                <Sun size={17} aria-hidden="true" />
              )}
            </button>

            <a
              href={profileData.assets.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-capsule-cta"
            >
              <span>Resume</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Capsule Dropdown Drawer */}
      <nav
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'mobile-drawer--open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-inner">
          {navigationLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`mobile-nav-link ${
                activeSection === item.id ? 'mobile-nav-link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profileData.assets.resumeViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="mobile-nav-link mobile-nav-link--resume"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Resume</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
