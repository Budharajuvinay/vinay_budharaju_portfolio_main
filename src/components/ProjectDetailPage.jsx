import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Github,
  Info,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData.js';
import ProjectVisual from './ProjectVisual.jsx';
import '../styles/ProjectDetailPage.css';

export default function ProjectDetailPage({
  projectId,
  onBackToProjects,
  onSelectProject,
}) {
  const currentIndex = projectsData.findIndex((item) => item.id === projectId);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : projectsData[0];

  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [projectId]);

  if (!project) return null;

  return (
    <section className="project-detail-page" aria-labelledby="project-detail-title">
      <div className="section-container project-detail-container">
        <div className="project-detail-topbar">
          <button
            type="button"
            className="btn btn-secondary detail-back-btn"
            onClick={onBackToProjects}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <span className="detail-meta-kicker">
            {project.category} · {project.role}
          </span>
        </div>

        <article className="project-detail-card">
          <div className="detail-hero-media">
            <ProjectVisual theme={project.visualTheme} title={project.title} />
          </div>

          <div className="detail-content">
            <header className="detail-header">
              <h1 id="project-detail-title" className="detail-title">
                {project.title}
              </h1>
              <p className="detail-tagline">{project.tagline}</p>
            </header>

            <div className="detail-links-bar">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Open Live Project</span>
                </a>
              ) : (
                <span className="detail-link-pending">
                  <Info size={16} aria-hidden="true" />
                  <span>{project.placeholderNote}</span>
                </span>
              )}
            </div>

            <div className="detail-sections-grid">
              <div className="detail-block">
                <h2 className="detail-block-heading">Project Overview</h2>
                <p className="detail-description">{project.description}</p>
              </div>

              <div className="detail-block">
                <h2 className="detail-block-heading">Technology Stack</h2>
                <p className="detail-stack-list">
                  {project.techStack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="detail-features-block">
              <h2 className="detail-block-heading">Key Highlights &amp; Features</h2>
              <ul className="detail-features-list">
                {project.features.map((feature) => (
                  <li key={feature} className="detail-feature-item">
                    <Check size={16} className="detail-feature-check" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Next / Previous Project Navigation */}
        <nav className="detail-pagination" aria-label="Other projects">
          {prevProject ? (
            <button
              type="button"
              className="detail-page-nav-btn"
              onClick={() => onSelectProject(prevProject.id)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <div className="detail-page-nav-text">
                <span className="detail-page-nav-label">Previous Project</span>
                <span className="detail-page-nav-title">{prevProject.title}</span>
              </div>
            </button>
          ) : (
            <span />
          )}

          {nextProject && (
            <button
              type="button"
              className="detail-page-nav-btn detail-page-nav-btn--next"
              onClick={() => onSelectProject(nextProject.id)}
            >
              <div className="detail-page-nav-text">
                <span className="detail-page-nav-label">Next Project</span>
                <span className="detail-page-nav-title">{nextProject.title}</span>
              </div>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </nav>
      </div>
    </section>
  );
}
