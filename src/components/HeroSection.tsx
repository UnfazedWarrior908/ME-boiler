import { useState } from 'react';
import { ArrowRight, Clock, Phone, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteContent';

export function HeroSection() {
  const [bgError, setBgError] = useState(false);

  return (
    <section className="relative bg-hero-navy text-on-primary">
      {/* Upper full-bleed photo area: top 55% stays bright and completely clear */}
      <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] overflow-x-clip">
        {!bgError && (
          <img
            src={BUSINESS_INFO.heroImage}
            alt={BUSINESS_INFO.heroImageAlt}
            decoding="async"
            fetchPriority="high"
            onError={() => setBgError(true)}
            className="w-full h-full object-cover object-[56%_14%] sm:object-[center_16%] block"
          />
        )}

        {/* Gradient starts strictly in the bottom half so engineer's face stays clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 29, 51, 0) 0%, rgba(11, 29, 51, 0) 54%, rgba(11, 29, 51, 0.58) 76%, rgba(11, 29, 51, 0.94) 92%, #0B1D33 100%)',
          }}
        />
      </div>

      {/* Lower headline, subheading, and compact CTA card seated inside #0B1D33 */}
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl -mt-20 sm:-mt-24 lg:-mt-28 pb-8 sm:pb-10 lg:pb-12">
        <div className="max-w-xl flex flex-col gap-2 sm:gap-2.5">
          <h1 className="font-headline text-[32px] leading-[37px] sm:text-[42px] sm:leading-[48px] lg:text-[48px] lg:leading-[54px] text-white tracking-tight text-balance">
            Boiler, Gas &amp; Plumbing in Daubhill
          </h1>
          <p className="font-body text-[16px] leading-[22px] sm:text-[18px] sm:leading-[26px] text-[#CBD5E1]">
            24/7 installations, repairs &amp; gas safety.
          </p>
        </div>

        {/* Compact dark rounded CTA & trust card matching target layout */}
        <div className="mt-5 sm:mt-6 max-w-xl rounded-2xl bg-[#102238]/95 border border-white/15 p-3 sm:p-4 shadow-lg">
          {/* Side-by-side buttons in a single horizontal row */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1 sm:gap-2 rounded-[10px] bg-white text-[#0B1D33] px-2 sm:px-4 py-3 font-body text-[12px] min-[390px]:text-[13px] sm:text-[15px] font-semibold leading-none hover:bg-[#F1F5F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1 sm:gap-2 rounded-[10px] bg-transparent border border-white/30 text-white px-2 sm:px-4 py-3 font-body text-[12px] min-[390px]:text-[13px] sm:text-[15px] font-semibold leading-none hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>Emergency Callout</span>
            </a>
          </div>

          {/* Single-line trust bar beneath subtle horizontal divider */}
          <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-center gap-1.5 min-[390px]:gap-2 sm:gap-3 text-[10.5px] min-[390px]:text-[11px] sm:text-[13px] text-[#CBD5E1] whitespace-nowrap tabular-nums">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Star
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FBBF24] fill-[#FBBF24] shrink-0"
                aria-hidden="true"
              />
              <span className="font-medium text-white">4.9</span>
              <span>Google</span>
            </span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <ShieldCheck
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#CBD5E1] shrink-0"
                aria-hidden="true"
              />
              <span>Gas Safe Registered</span>
            </span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Clock
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#CBD5E1] shrink-0"
                aria-hidden="true"
              />
              <span>24/7 Support</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
