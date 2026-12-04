import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
} from 'lucide-react';
import { profileData } from '../data/portfolioData.js';
import '../styles/Hero.css';

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = profileData.typingRoles;
    if (!roles || roles.length === 0) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayedRole(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timer;

    if (!isDeleting && displayedRole === currentRole) {
      timer = window.setTimeout(() => setIsDeleting(true), 1400);
    } else if (isDeleting && displayedRole === '') {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 220);
    } else {
      const speed = isDeleting ? 42 : 78;
      timer = window.setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.slice(0, displayedRole.length - 1)
          : currentRole.slice(0, displayedRole.length + 1);
        setDisplayedRole(nextText);
      }, speed);
    }

    return () => window.clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  const handleScrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nameParts = profileData.name.trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.pop() : '';
  const firstName = nameParts.join(' ');

  return (
    <section id="home" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-grid-pattern" />
        <div className="hero-orb hero-orb--indigo" />
        <div className="hero-orb hero-orb--cyan" />
      </div>

      <div className="section-container hero-container">
        <div className="hero-grid">
          {/* Left Column: Kicker, Name, Typing Role Switcher, Bio, CTAs & Accounts */}
          <div className="hero-content">
            <p className="hero-kicker">{profileData.heroKicker}</p>

            <h1 className="hero-name">
              {firstName}
              {lastName && (
                <>
                  {' '}
                  <span className="hero-name-accent">{lastName}</span>
                </>
              )}
            </h1>

            <p className="hero-role hero-role--typing" aria-live="polite">
              <span className="hero-role-prefix" aria-hidden="true">
                Role
              </span>
              <span className="hero-role-divider" aria-hidden="true">
                ·
              </span>
              <span>{displayedRole}</span>
              <span className="hero-typing-caret" aria-hidden="true" />
            </p>

            <p className="hero-intro">{profileData.heroIntro}</p>

            <div className="hero-cta-group">
              <a
                href={profileData.assets.resumeViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary hero-btn-primary"
              >
                <span>View Resume</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn btn-secondary hero-btn-secondary"
                onClick={handleScrollToContact}
              >
                <span>Contact Me</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="hero-account-links" aria-label="Coding and social accounts">
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-account-link"
                aria-label="GitHub profile"
              >
                <Github size={17} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <span className="hero-account-sep" aria-hidden="true">
                /
              </span>

              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-account-link"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="hero-account-sep" aria-hidden="true">
                /
              </span>

              <a
                href={profileData.socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-account-link"
                aria-label="LeetCode profile"
              >
                <Code2 size={17} aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* Portrait Photo (Top on Mobile/Tablet, Right on Desktop) */}
          <div className="hero-photo-col">
            <div className="hero-photo-stage">
              <div className="hero-photo-aura" aria-hidden="true" />
              <div className="hero-photo-ring">
                <div className="hero-photo-frame">
                  {!imageError ? (
                    <img
                      src={profileData.assets.profileImage}
                      alt={`${profileData.name} — ${profileData.typingRoles.join(' | ')}`}
                      className="hero-photo-image"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div
                      className="hero-photo-fallback"
                      role="img"
                      aria-label={profileData.name}
                    >
                      <span>{profileData.monogram}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
