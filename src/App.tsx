import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutCelina } from './components/sections/AboutCelina';
import { Consultation } from './components/sections/Consultation';
import { DesignProcess } from './components/sections/DesignProcess';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { StudioIntro } from './components/sections/StudioIntro';
import { FEATURED_PROJECTS } from './data/projects';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function getProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = useCallback((hash?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', hash ? `/${hash}` : '/');
      setPathname('/');
      requestAnimationFrame(() => {
        if (hash) {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'auto' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
      return;
    }

    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateProject = useCallback((slug: string) => {
    const targetPath = `/projects/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const activeSlug = getProjectSlugFromPath(pathname);
  const activeProject = activeSlug
    ? FEATURED_PROJECTS.find((p) => p.slug === activeSlug) ?? null
    : null;

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar onNavigateHome={navigateHome} />
      <main>
        {activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            onNavigateHome={navigateHome}
            onNavigateProject={navigateProject}
          />
        ) : (
          <>
            <Hero />
            <StudioIntro />
            <FeaturedProjects onSelectProject={navigateProject} />
            <Services />
            <DesignProcess />
            <AboutCelina />
            <Consultation />
          </>
        )}
      </main>
      <Footer onNavigateHome={navigateHome} />
    </div>
  );
}
