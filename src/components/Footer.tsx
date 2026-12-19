import { BUSINESS_INFO, NAV_LINKS } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-primary text-on-primary py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-lg text-on-primary">
            {BUSINESS_INFO.name}
          </span>
          <p className="font-body text-label-sm text-primary-container tabular-nums">
            {BUSINESS_INFO.footerSummary}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-gutter-lg font-body text-label-md text-primary-container"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-on-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
