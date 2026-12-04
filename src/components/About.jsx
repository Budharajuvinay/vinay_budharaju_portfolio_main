import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { aboutData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import '../styles/About.css';

function AnimatedStat({ stat, triggerAnimation }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggerAnimation || typeof stat.targetNumber !== 'number') return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCount(stat.targetNumber);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * stat.targetNumber));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [triggerAnimation, stat.targetNumber]);

  return (
    <div className="stat-item">
      <div className="stat-value tabular-nums">
        {typeof stat.targetNumber === 'number'
          ? `${count}${stat.suffix || ''}`
          : stat.displayText}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export default function About() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-block section-block--alt"
    >
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">01. About Me</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Computer Science graduate focused on clean web development and Java
            engineering.
          </p>
        </div>

        <div className="about-normal-grid">
          <div className="about-narrative-col">
            <div className="about-paragraphs">
              {aboutData.paragraphs.map((text) => (
                <p key={text} className="about-paragraph">
                  {text}
                </p>
              ))}
            </div>

            <ul className="about-highlights-list">
              {aboutData.highlights.map((item) => (
                <li key={item} className="about-highlight-item">
                  <CheckCircle2
                    size={17}
                    className="about-highlight-icon"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="highlight-card about-summary-card"
            aria-label="Quick profile details"
          >
            <h3 className="about-summary-title">Profile Snapshot</h3>
            <dl className="about-facts-list">
              {aboutData.quickFacts.map((fact) => (
                <div key={fact.label} className="about-fact-row">
                  <dt className="about-fact-label">{fact.label}</dt>
                  <dd className="about-fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="about-stats-grid" aria-label="Key milestones">
          {aboutData.stats.map((stat) => (
            <AnimatedStat
              key={stat.id}
              stat={stat}
              triggerAnimation={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
