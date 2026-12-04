import { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { projectsData } from './data/portfolioData.js';
import { useCardLighting } from './utils/useCardLighting.js';

const ProjectDetailPage = lazy(() => import('./components/ProjectDetailPage.jsx'));

function getProjectIdFromHash() {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#project\/([^/]+)$/);
  if (!match) return null;
  const exists = projectsData.some((item) => item.id === match[1]);
  return exists ? match[1] : null;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [selectedProjectId, setSelectedProjectId] = useState(() =>
    getProjectIdFromHash()
  );

  useCardLighting(selectedProjectId || 'home');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProjectId(getProjectIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenProject = (projectId) => {
    window.history.pushState(null, '', `#project/${projectId}`);
    setSelectedProjectId(projectId);
  };

  const handleNavigateSection = (sectionId) => {
    if (selectedProjectId) {
      window.history.pushState(null, '', `#${sectionId}`);
      setSelectedProjectId(null);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="portfolio-app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeProjectMode={Boolean(selectedProjectId)}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content" className="portfolio-main">
        {selectedProjectId ? (
          <Suspense fallback={null}>
            <ProjectDetailPage
              projectId={selectedProjectId}
              onBackToProjects={() => handleNavigateSection('projects')}
              onSelectProject={handleOpenProject}
            />
          </Suspense>
        ) : (
          <>
            <Hero />
            <About />
            <Education />
            <Experience />
            <Skills />
            <Projects onOpenProject={handleOpenProject} />
            <Certifications />
            <Contact />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />
    </div>
  );
}
