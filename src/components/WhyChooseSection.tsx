import { Clock, FileText, Hammer, ThumbsUp } from 'lucide-react';
import {
  BUSINESS_INFO,
  WHY_US_PILLARS,
  type PillarIconKey,
} from '../data/siteContent';
import { FramedImage } from './FramedImage';

function PillarIcon({ icon, className }: { icon: PillarIconKey; className: string }) {
  switch (icon) {
    case 'satisfaction':
      return <ThumbsUp className={className} aria-hidden="true" />;
    case 'availability':
      return <Clock className={className} aria-hidden="true" />;
    case 'transparent':
      return <FileText className={className} aria-hidden="true" />;
    case 'workmanship':
      return <Hammer className={className} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="bg-surface-container py-section border-y border-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <FramedImage
            src={BUSINESS_INFO.whyUsImage}
            alt={BUSINESS_INFO.whyUsImageAlt}
            fallbackLabel="Combi Boiler & Copper Pipework"
            loading="lazy"
            containerClassName="rounded-lg overflow-hidden shadow-md border border-outline-variant bg-surface"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary text-balance">
              Why Choose M.E Boilers
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Customer satisfaction is our main priority on every callout across Daubhill and the surrounding area.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {WHY_US_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-surface rounded-md p-gutter-md border border-outline-variant flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center gap-gutter-sm text-primary">
                  <PillarIcon
                    icon={pillar.icon}
                    className={
                      pillar.accent === 'secondary'
                        ? 'w-5 h-5 text-secondary shrink-0'
                        : 'w-5 h-5 text-primary shrink-0'
                    }
                  />
                  <h3 className="font-body text-title-md text-primary">{pillar.title}</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
