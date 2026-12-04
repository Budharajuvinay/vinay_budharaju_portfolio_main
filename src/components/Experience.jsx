import { Briefcase, Rocket } from 'lucide-react';
import { experienceData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import '../styles/Experience.css';

export default function Experience() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-block section-block--alt"
    >
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">03. Internship Experience</span>
          <h2 className="section-title">Internships &amp; Campus Leadership</h2>
          <p className="section-subtitle">
            Hands-on web development internships alongside student innovation
            and campus technical leadership during college.
          </p>
        </div>

        <ol className="experience-timeline">
          {experienceData.map((item, idx) => {
            const isLeadership = item.type === 'Leadership & Innovation';
            return (
              <li
                key={item.id}
                className="experience-item"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <div className="experience-node" aria-hidden="true">
                  {isLeadership ? <Rocket size={17} /> : <Briefcase size={17} />}
                </div>

              <article className="experience-card">
                <div className="experience-card-top">
                  <div className="experience-title-group">
                    <div className="experience-meta">
                      <span className="experience-type">{item.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                  </div>
                  <span className="experience-index tabular-nums" aria-hidden="true">
                    0{idx + 1}
                  </span>
                </div>

                <p className="experience-description">{item.description}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="experience-highlights">
                    {item.highlights.map((point) => (
                      <li key={point} className="experience-highlight-item">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
