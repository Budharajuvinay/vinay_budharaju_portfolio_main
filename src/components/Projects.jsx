import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import GitHubActivity from './GitHubActivity.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import '../styles/Projects.css';

export default function Projects({ onOpenProject }) {
  const [sectionRef, isVisible] = useInView();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const categories = [
    'All',
    ...Array.from(new Set(projectsData.map((project) => project.category))),
  ];

  const categoryMatches =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  const shouldCapAtThree =
    selectedCategory === 'All' && categoryMatches.length > 3;
  const visibleProjects =
    shouldCapAtThree && !showAllProjects
      ? categoryMatches.slice(0, 3)
      : categoryMatches;
  const hiddenCount = Math.max(0, categoryMatches.length - 3);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-block section-block--alt"
    >
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="projects-top-row">
          <div className="section-header projects-header">
            <span className="section-eyebrow">05. Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Alternating showcase of web and engineering builds featuring visual
              previews, tech stack, and interactive case studies.
            </p>
          </div>

          <div
            className="projects-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${
                  selectedCategory === category ? 'filter-tab--active' : ''
                }`}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAllProjects(false);
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const projectNum = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className={`project-card ${
                  isReversed ? 'project-card--reversed' : ''
                }`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <a
                  href={`#project/${project.id}`}
                  className="project-media"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProject(project.id);
                  }}
                  aria-label={`Read more about ${project.title}`}
                >
                  <ProjectVisual
                    theme={project.visualTheme}
                    title={project.title}
                  />
                </a>

                <div className="project-body">
                  <span className="project-index-label tabular-nums" aria-hidden="true">
                    Project {projectNum}
                  </span>

                  <h3 className="project-title">{project.title}</h3>

                  <div className="project-stack-block">
                    <span className="project-stack-caption">Tech Stack</span>
                    <ul className="project-stack-list" aria-label="Technologies used">
                      {project.techStack.map((tech, tIdx) => (
                        <li key={tech} className="project-stack-item">
                          <span>{tech}</span>
                          {tIdx < project.techStack.length - 1 && (
                            <span className="project-stack-dot" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-body-footer">
                    <div className="project-card-links">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-inline-link"
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-inline-link"
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          <span>Live Project</span>
                        </a>
                      ) : (
                        <a
                          href={`#project/${project.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenProject(project.id);
                          }}
                          className="project-inline-link"
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          <span>Live Project</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary project-readmore-btn"
                      onClick={() => onOpenProject(project.id)}
                    >
                      <span>Read More</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {shouldCapAtThree && (
          <div className="projects-view-more-row">
            <button
              type="button"
              className="btn btn-secondary view-more-btn"
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={showAllProjects}
            >
              <span>
                {showAllProjects
                  ? 'Show Fewer Projects'
                  : `View More Projects (${hiddenCount} More)`}
              </span>
              {showAllProjects ? (
                <ChevronUp size={17} aria-hidden="true" />
              ) : (
                <ChevronDown size={17} aria-hidden="true" />
              )}
            </button>
          </div>
        )}

        <GitHubActivity />
      </div>
    </section>
  );
}
