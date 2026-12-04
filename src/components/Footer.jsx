import {
  ArrowUp,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { navigationLinks, profileData } from '../data/portfolioData.js';
import '../styles/Footer.css';

export default function Footer({ onNavigateSection }) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (event, id) => {
    event.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const nameParts = profileData.name.trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.pop() : '';
  const firstName = nameParts.join(' ');

  return (
    <footer className="site-footer">
      <div className="section-container footer-container">
        <div className="footer-main-grid">
          {/* Column 1: Brand & Location */}
          <div className="footer-brand-col">
            <a
              href="#home"
              className="footer-brand-lockup"
              onClick={(e) => handleNavClick(e, 'home')}
            >
              <span className="footer-monogram" aria-hidden="true">
                {profileData.monogram}
              </span>
              <span className="footer-name">
                {firstName}
                {lastName && (
                  <>
                    {' '}
                    <span className="footer-name-accent">{lastName}</span>
                  </>
                )}
              </span>
            </a>

            <p className="footer-summary">
              {profileData.heroIntro}
            </p>
            <p className="footer-base-location">{profileData.shortLocation}</p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="footer-links-col">
            <h3 className="footer-col-heading">Explore</h3>
            <nav className="footer-nav" aria-label="Footer Quick Links">
              {navigationLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="footer-nav-link"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#experience"
                onClick={(e) => handleNavClick(e, 'experience')}
                className="footer-nav-link"
              >
                Internships
              </a>
              <a
                href={profileData.assets.resumeViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-nav-link footer-nav-link--external"
              >
                <span>Resume</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </nav>
          </div>

          {/* Column 3: Connect & Back to Top */}
          <div className="footer-connect-col">
            <h3 className="footer-col-heading">Connect</h3>
            <a
              href={profileData.socialLinks.email}
              className="footer-direct-email"
            >
              {profileData.email}
            </a>

            <div className="footer-connect-actions">
              <div className="footer-socials" aria-label="Social links">
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="GitHub"
                >
                  <Github size={17} aria-hidden="true" />
                </a>
                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={17} aria-hidden="true" />
                </a>
                <a
                  href={profileData.socialLinks.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="LeetCode"
                >
                  <Code2 size={17} aria-hidden="true" />
                </a>
                <a
                  href={profileData.socialLinks.email}
                  className="footer-social-btn"
                  aria-label="Email"
                >
                  <Mail size={17} aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                className="back-to-top-btn"
                onClick={handleBackToTop}
                aria-label="Back to top"
              >
                <span>Top</span>
                <ArrowUp size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="footer-meta-note">
            React · Vite · Crafted for clarity &amp; speed
          </p>
        </div>
      </div>
    </footer>
  );
}
