import { GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import '../styles/Education.css';

export default function Education() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section id="education" ref={sectionRef} className="section-block">
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">02. Education</span>
          <h2 className="section-title">Academic Foundation</h2>
          <p className="section-subtitle">
            Academic qualifications and formal education history.
          </p>
        </div>

        <ol className="education-timeline">
          {educationData.map((item, idx) => (
            <li
              key={item.id}
              className="education-item"
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <div className="education-node" aria-hidden="true">
                <GraduationCap size={18} />
              </div>

              <article className="education-card">
                <div className="education-meta">
                  <span className="education-period tabular-nums">
                    {item.period}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="education-status">{item.status}</span>
                  {item.metric && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="education-metric tabular-nums">
                        {item.metric}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="education-degree">{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
                {item.details && (
                  <p className="education-details">{item.details}</p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
