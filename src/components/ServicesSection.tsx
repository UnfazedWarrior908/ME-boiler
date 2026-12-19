import {
  Droplets,
  Flame,
  ShieldCheck,
  Thermometer,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceIconKey } from '../data/siteContent';

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  switch (icon) {
    case 'boiler-install':
      return <Thermometer className="w-5 h-5" aria-hidden="true" />;
    case 'boiler-repair':
      return <Wrench className="w-5 h-5" aria-hidden="true" />;
    case 'gas-appliances':
      return <Flame className="w-5 h-5" aria-hidden="true" />;
    case 'cooker-hob':
      return <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />;
    case 'safety-cert':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'leak-pipework':
      return <Droplets className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-surface py-section scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary text-balance">
            Complete Boiler, Gas &amp; Plumbing Services
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            From urgent late-night breakdowns to full high-efficiency boiler installations, every job is carried out safely and cleanly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="h-full bg-surface border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <header className="flex items-start gap-gutter-md">
                <div
                  className={
                    service.accent === 'secondary'
                      ? 'w-11 h-11 rounded-brand bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0'
                      : 'w-11 h-11 rounded-brand bg-primary-container text-on-primary-container flex items-center justify-center shrink-0'
                  }
                >
                  <ServiceIcon icon={service.icon} />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-body text-title-lg text-primary">{service.title}</h3>
                </div>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
