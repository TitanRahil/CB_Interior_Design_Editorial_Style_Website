import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { STUDIO_CONTACT } from '../../data/studio';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '../../lib/motion';

const FOOTER_LINKS = [
  { label: 'Studio', href: '#studio' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

interface FooterProps {
  onNavigateHome?: (hash?: string) => void;
}

export function Footer({ onNavigateHome }: FooterProps) {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const footer = footerRef.current;
      const content = contentRef.current;
      if (!footer || !content) return;

      gsap.from(content, {
        opacity: 0,
        duration: prefersReducedMotion() ? 0.35 : MOTION_TOKENS.textDuration,
        ease: prefersReducedMotion() ? 'power1.out' : MOTION_TOKENS.easeOut,
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: footer,
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!onNavigateHome) return;
    e.preventDefault();
    onNavigateHome(href === '#top' ? undefined : href);
  };

  return (
    <footer
      ref={footerRef}
      className="bg-espresso text-ivory px-6 sm:px-10 lg:px-16 py-16 md:py-20 border-t border-ivory/10"
    >
      <div ref={contentRef} className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          <div className="md:col-span-5 flex items-center gap-5">
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top')}
              className="shrink-0 hover:opacity-90 transition-opacity"
              aria-label="CB Interior Design home"
            >
              <img
                src="/images/cb-interior-design-logo.png"
                alt="CB Interior Design logo"
                width={96}
                height={96}
                loading="lazy"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
              />
            </a>
            <div className="space-y-2">
              <a
                href="#top"
                onClick={(e) => handleLinkClick(e, '#top')}
                className="inline-block font-serif text-[20px] sm:text-[22px] tracking-[0.14em] uppercase text-ivory"
              >
                CB INTERIOR DESIGN
              </a>
              <p className="font-sans text-[11px] sm:text-[12px] tracking-[0.2em] uppercase text-taupe">
                {STUDIO_CONTACT.principal} &nbsp;·&nbsp; {STUDIO_CONTACT.location}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-taupe mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-sans text-[13px] text-stone/85 hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-taupe mb-4">
              Inquiries
            </p>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="block font-sans text-[13.5px] text-ivory hover:text-stone transition-colors break-all"
            >
              {STUDIO_CONTACT.email}
            </a>
            <p className="font-sans text-[13px] text-stone/70 mt-2">
              {STUDIO_CONTACT.location}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans text-[11px] tracking-[0.16em] uppercase text-taupe">
          <p>© {year} CB Interior Design. All rights reserved.</p>
          <p>Residential Interior Design</p>
        </div>
      </div>
    </footer>
  );
}
