import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutCelina } from './components/sections/AboutCelina';
import { Consultation } from './components/sections/Consultation';
import { DesignProcess } from './components/sections/DesignProcess';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { StudioIntro } from './components/sections/StudioIntro';
import { PageTransition } from './components/ui/PageTransition';
import { FEATURED_PROJECTS } from './data/projects';
import { gsap, prefersReducedMotion, scrollToAnchor, ScrollTrigger } from './lib/motion';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function getProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [transitionState, setTransitionState] = useState<{
    active: boolean;
    slug: string;
    label: string;
  }>({ active: false, slug: '', label: '' });
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion()) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Handle initial hash on direct load (e.g., /#contact)
    if (window.location.hash) {
      requestAnimationFrame(() => {
        scrollToAnchor(window.location.hash, lenis);
      });
    }

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Refresh ScrollTrigger cleanly whenever route changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => {
      setTransitionState({ active: false, slug: '', label: '' });
      setPathname(window.location.pathname);
      if (window.location.hash) {
        requestAnimationFrame(() => {
          scrollToAnchor(window.location.hash, lenisRef.current);
        });
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = useCallback((hash?: string) => {
    const normalizedHash = hash
      ? hash.startsWith('#')
        ? hash
        : `#${hash.replace(/^\/?#/, '')}`
      : undefined;

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', normalizedHash ? `/${normalizedHash}` : '/');
      setPathname('/');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (normalizedHash) {
            scrollToAnchor(normalizedHash, lenisRef.current);
          } else if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      });
      return;
    }

    if (normalizedHash) {
      window.history.replaceState({}, '', `/${normalizedHash}`);
      scrollToAnchor(normalizedHash, lenisRef.current);
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Ensure any anchor link (#section or /#section) across homepage or project pages uses Lenis + nav offset
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;
      const hash = rawHref.startsWith('/#') ? rawHref.slice(1) : rawHref;
      if (hash === '#' || hash === '#top') {
        e.preventDefault();
        navigateHome();
        return;
      }

      e.preventDefault();
      navigateHome(hash);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [navigateHome]);

  const commitProjectNavigation = useCallback((slug: string) => {
    const targetPath = `/projects/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateProject = useCallback(
    (slug: string) => {
      if (transitionState.active) return;
      const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
      setTransitionState({
        active: true,
        slug,
        label: project ? project.title : '',
      });
    },
    [transitionState.active]
  );

  const handleTransitionMidpoint = useCallback(() => {
    if (transitionState.slug) {
      commitProjectNavigation(transitionState.slug);
    }
  }, [commitProjectNavigation, transitionState.slug]);

  const handleTransitionComplete = useCallback(() => {
    setTransitionState({ active: false, slug: '', label: '' });
  }, []);

  const activeSlug = getProjectSlugFromPath(pathname);
  const activeProject = activeSlug
    ? FEATURED_PROJECTS.find((p) => p.slug === activeSlug) ?? null
    : null;

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar onNavigateHome={navigateHome} solidOnTop={Boolean(activeProject)} />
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
      <PageTransition
        active={transitionState.active}
        label={transitionState.label}
        onMidpoint={handleTransitionMidpoint}
        onComplete={handleTransitionComplete}
      />
    </div>
  );
}
