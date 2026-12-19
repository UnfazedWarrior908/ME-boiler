import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteContent';
import { BrandMark } from './BrandMark';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    if (isMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-16 sm:h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-brand whitespace-nowrap"
        >
          <BrandMark />
          <span className="font-headline text-title-lg sm:text-headline-md text-primary tracking-tight">
            {BUSINESS_INFO.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-3.5 sm:px-gutter-lg py-2.5 rounded-brand bg-secondary text-on-secondary font-body shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <Phone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span className="text-label-md sm:text-label-lg">Call Now</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-brand bg-surface-container text-primary hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change shrink-0"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="py-2 font-body text-label-lg text-primary hover:text-secondary transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
