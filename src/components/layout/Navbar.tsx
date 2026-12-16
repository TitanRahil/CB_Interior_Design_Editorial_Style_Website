import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, X } from 'lucide-react';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '../../lib/motion';

const NAV_LINKS = [
  { label: 'Studio', href: '/#studio' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Process', href: '/#process' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
] as const;

interface NavbarProps {
  onNavigateHome?: (hash?: string) => void;
  solidOnTop?: boolean;
}

function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  return (
    <img
      src="/images/cb-interior-design-mark.png"
      alt=""
      aria-hidden="true"
      className={`${dim} shrink-0 object-contain`}
    />
  );
}

export function Navbar({ onNavigateHome, solidOnTop = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);

  const desktopHeaderRef = useRef<HTMLElement | null>(null);
  const tabletHeaderRef = useRef<HTMLElement | null>(null);
  const mobileHeaderRef = useRef<HTMLElement | null>(null);
  const hasMountedAnimRef = useRef(false);
  const isHiddenRef = useRef(false);
  const lastScrollYRef = useRef(0);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!onNavigateHome) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHome(href === '#top' ? undefined : href);
  };

  const handleFocusCapture = () => {
    setHasFocusWithin(true);
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setHasFocusWithin(false);
    }
  };

  // First-load fade-down entrance
  useGSAP(() => {
    if (hasMountedAnimRef.current) return;
    hasMountedAnimRef.current = true;

    const headers = [
      desktopHeaderRef.current,
      tabletHeaderRef.current,
      mobileHeaderRef.current,
    ].filter(Boolean) as HTMLElement[];

    if (headers.length === 0) return;

    if (prefersReducedMotion()) {
      gsap.fromTo(
        headers,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.25, ease: 'power1.out', clearProps: 'opacity,visibility' }
      );
      return;
    }

    gsap.fromTo(
      headers,
      { y: -22, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        ease: MOTION_TOKENS.easeOut,
        clearProps: 'transform,opacity,visibility',
      }
    );
  }, []);

  // Scroll direction hide/show — never hides when mobile menu is open or nav has keyboard focus
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const setNavVisibility = (visible: boolean) => {
      if (isHiddenRef.current === !visible) return;
      isHiddenRef.current = !visible;

      const headers = [
        desktopHeaderRef.current,
        tabletHeaderRef.current,
        mobileHeaderRef.current,
      ].filter(Boolean) as HTMLElement[];

      if (headers.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(headers, { yPercent: 0, autoAlpha: visible ? 1 : 0 });
        return;
      }

      gsap.to(headers, {
        yPercent: visible ? 0 : -135,
        autoAlpha: visible ? 1 : 0,
        duration: MOTION_TOKENS.hoverDuration,
        ease: MOTION_TOKENS.easeOut,
        overwrite: 'auto',
      });
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (mobileMenuOpen || hasFocusWithin) {
        setNavVisibility(true);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (currentY <= 80) {
        setNavVisibility(true);
      } else if (delta > 6) {
        setNavVisibility(false);
      } else if (delta < -6) {
        setNavVisibility(true);
      }

      lastScrollYRef.current = currentY;
    };

    if (mobileMenuOpen || hasFocusWithin) {
      setNavVisibility(true);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen, hasFocusWithin]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Desktop Floating Espresso Pill Navigation */}
      <header
        ref={desktopHeaderRef}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        className="hidden lg:block fixed top-5 inset-x-0 z-50 px-10 pointer-events-none"
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto max-w-[1340px] mx-auto flex items-center justify-between rounded-full px-9 py-3.5 transition-colors duration-300 border ${
            scrolled
              ? 'bg-espresso border-ivory/15 shadow-[0_14px_34px_rgba(0,0,0,0.34)]'
              : 'bg-espresso/90 border-ivory/10 shadow-[0_10px_28px_rgba(0,0,0,0.24)]'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="inline-flex items-center gap-3 font-serif text-[19px] tracking-[0.14em] uppercase text-ivory whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <BrandMark />
            <span>CB INTERIOR DESIGN</span>
          </a>

          <ul className="flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-ivory/80 hover:text-ivory transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-ivory hover:text-stone transition-colors whitespace-nowrap"
          >
            <span>Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
          </a>
        </nav>
      </header>

      {/* Tablet Compact Floating Espresso Pill (768px - 1023px) */}
      <header
        ref={tabletHeaderRef}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        className="hidden md:block lg:hidden fixed top-5 inset-x-0 z-50 px-6 pointer-events-none"
      >
        <nav
          aria-label="Tablet navigation"
          className={`pointer-events-auto flex items-center justify-between rounded-full px-7 py-3.5 transition-colors duration-300 border ${
            scrolled
              ? 'bg-espresso border-ivory/15 shadow-[0_14px_34px_rgba(0,0,0,0.34)]'
              : 'bg-espresso/90 border-ivory/10 shadow-[0_10px_28px_rgba(0,0,0,0.24)]'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="inline-flex items-center gap-2.5 font-serif text-[17px] tracking-[0.14em] uppercase text-ivory whitespace-nowrap"
          >
            <BrandMark size="sm" />
            <span>CB INTERIOR DESIGN</span>
          </a>

          <div className="flex items-center gap-6">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-ivory hover:text-stone transition-colors whitespace-nowrap"
            >
              <span>Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="p-1.5 -mr-1.5 text-ivory focus:outline-none focus-visible:ring-1 focus-visible:ring-ivory"
            >
              <span className="flex flex-col gap-[5px] w-6" aria-hidden="true">
                <span className="block h-[1.5px] w-full bg-ivory" />
                <span className="block h-[1.5px] w-full bg-ivory" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Compact Header (< 768px) */}
      <header
        ref={mobileHeaderRef}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
        className={`md:hidden fixed top-0 inset-x-0 z-50 px-5 py-4 transition-colors duration-300 ${
          scrolled || solidOnTop
            ? 'bg-espresso/95 border-b border-ivory/10'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="inline-flex items-center gap-2.5"
            aria-label="CB Interior Design home"
          >
            <BrandMark size="sm" />
            <span>
              <span className="block font-serif text-[16px] tracking-[0.14em] uppercase text-ivory leading-tight">
                CB INTERIOR DESIGN
              </span>
              <span className="block font-sans text-[9px] tracking-[0.26em] uppercase text-ivory/75 mt-0.5">
                CELINA BASAGOITIA · MIAMI
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 -mr-2 text-ivory focus:outline-none focus-visible:ring-1 focus-visible:ring-ivory"
          >
            <span className="flex flex-col gap-[6px] w-6" aria-hidden="true">
              <span className="block h-[1.5px] w-full bg-ivory" />
              <span className="block h-[1.5px] w-full bg-ivory" />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Full-Screen Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          data-lenis-prevent
          className="lg:hidden fixed inset-0 z-50 bg-espresso text-ivory flex flex-col justify-between px-6 py-7"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2.5">
              <BrandMark size="sm" />
              <div>
                <span className="block font-serif text-[16px] tracking-[0.14em] uppercase text-ivory">
                  CB INTERIOR DESIGN
                </span>
                <span className="block font-sans text-[9px] tracking-[0.26em] uppercase text-taupe mt-0.5">
                  CELINA BASAGOITIA · MIAMI
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 text-ivory hover:text-stone transition-colors"
            >
              <X className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="my-auto">
            <ul className="space-y-6">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="group flex items-baseline gap-4 font-serif text-3xl text-ivory hover:text-stone transition-colors"
                  >
                    <span className="font-sans text-[11px] tracking-[0.22em] text-taupe">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-ivory/15 pt-5 space-y-3">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory text-espresso py-3.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <p className="text-center font-sans text-[11px] tracking-[0.12em] text-taupe">
              cbinteriordesignfl@gmail.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
