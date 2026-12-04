import { useState } from 'react';
import { skillsData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import TechLogo from './TechLogo.jsx';
import '../styles/Skills.css';

export default function Skills() {
  const [sectionRef, isVisible] = useInView();
  const [activeSkillId, setActiveSkillId] = useState(null);

  const handleCardPointerMove = (event) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rotateY = ((px - 0.5) * 14).toFixed(2);
    const rotateX = ((0.5 - py) * 14).toFixed(2);

    card.style.setProperty('--tilt-x', `${rotateX}deg`);
    card.style.setProperty('--tilt-y', `${rotateY}deg`);
  };

  const handleCardPointerLeave = (event) => {
    const card = event.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="skills" ref={sectionRef} className="section-block">
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">04. Technical Skills</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and tools I build with.
          </p>
        </div>

        <div className="skills-groups-stack">
          {skillsData.map((group) => (
            <section
              key={group.id}
              className="skills-group"
              aria-labelledby={`skills-group-${group.id}`}
            >
              <div className="skills-group-header">
                <span className="skills-group-index tabular-nums">
                  {group.index}
                </span>
                <h3
                  id={`skills-group-${group.id}`}
                  className="skills-group-title"
                >
                  {group.category}
                </h3>
                <span className="skills-group-rule" aria-hidden="true" />
              </div>

              <div className="skills-uniform-grid">
                {group.skills.map((skill, idx) => {
                  const isActive = activeSkillId === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      className={`skill-item-card ${
                        isActive ? 'skill-item-card--active' : ''
                      }`}
                      style={{
                        '--skill-brand-rgb': skill.brandRgb,
                        transitionDelay: `${idx * 28}ms`,
                      }}
                      onPointerMove={handleCardPointerMove}
                      onPointerLeave={handleCardPointerLeave}
                      onClick={() =>
                        setActiveSkillId((prev) =>
                          prev === skill.id ? null : skill.id
                        )
                      }
                      aria-pressed={isActive}
                    >
                      <span className="skill-logo-wrap" aria-hidden="true">
                        <TechLogo id={skill.id} name={skill.name} />
                      </span>
                      <span className="skill-item-name">{skill.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
