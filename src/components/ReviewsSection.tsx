import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { GOOGLE_REVIEWS, type ReviewPhoto } from '../data/siteContent';

function GoogleGMark({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09a6.97 6.97 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
        fill="#EA4335"
      />
    </svg>
  );
}

function ReviewPhotoThumb({ photo }: { photo: ReviewPhoto }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return null;
  }

  return (
    <figure className="mt-gutter-xs flex items-center gap-gutter-sm rounded-brand border border-outline-variant bg-surface-container p-2">
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
        className="w-20 h-15 rounded-sm object-cover shrink-0 border border-outline-variant/60"
      />
      <figcaption className="font-body text-label-sm text-on-surface-variant leading-snug">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getSlideElements = useCallback((): HTMLElement[] => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.querySelectorAll<HTMLElement>('[data-review-slide]'));
  }, []);

  const syncActiveIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = getSlideElements();
    if (slides.length === 0) return;

    const trackLeft = track.scrollLeft;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.offsetLeft - track.offsetLeft - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, [getSlideElements]);

  const handleTrackScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncActiveIndex();
    });
  }, [syncActiveIndex]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const slides = getSlideElements();
      if (!track || slides.length === 0) return;

      const boundedIndex = ((index % slides.length) + slides.length) % slides.length;
      const target = slides[boundedIndex];
      const left = target.offsetLeft - track.offsetLeft;

      track.scrollTo({ left, behavior: 'smooth' });
      setActiveIndex(boundedIndex);
    },
    [getSlideElements]
  );

  const handlePrev = () => scrollToSlide(activeIndex - 1);
  const handleNext = () => scrollToSlide(activeIndex + 1);

  return (
    <section id="reviews" className="bg-surface py-section scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        {/* Google Reviews Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <GoogleGMark className="w-7 h-7 shrink-0" />
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                Google Reviews
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 text-body-md text-on-surface-variant tabular-nums">
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <span>4.9</span>
                <Star
                  className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-normal text-on-surface-variant">(176 reviews)</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-label-md text-on-surface-variant">
                Verified Google Maps reviews
              </span>
            </div>
          </div>

          {/* Slide Navigation Buttons */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface text-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface text-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Native CSS horizontal swipe track — vertical touch scrolling stays unrestricted */}
        <div>
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            role="region"
            aria-roledescription="carousel"
            aria-label="Google Maps customer reviews"
            className="reviews-carousel-track flex items-stretch gap-gutter-md sm:gap-gutter-lg pb-2"
          >
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                data-review-slide
                className="reviews-carousel-card snap-start shrink-0 w-[86%] sm:w-[62%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-surface border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
              >
                {/* Reviewer Header */}
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-body text-label-md font-semibold flex items-center justify-center shrink-0`}
                    >
                      {review.initials}
                    </div>
                    <div className="min-w-0 flex flex-col">
                      <h3 className="font-body text-title-md text-primary truncate">
                        {review.author}
                      </h3>
                      <span className="font-body text-label-sm text-on-surface-variant truncate">
                        {review.meta}
                      </span>
                    </div>
                  </div>
                  <GoogleGMark className="w-4 h-4 shrink-0 mt-1" />
                </header>

                {/* Stars + Relative Date */}
                <div className="flex items-center gap-gutter-sm">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] shrink-0"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-body text-label-sm text-on-surface-variant whitespace-nowrap">
                    {review.date}
                  </span>
                </div>

                {/* Verbatim Review Text */}
                <p className="font-body text-body-md text-on-surface whitespace-pre-line text-pretty">
                  {review.text}
                </p>

                {/* Optional Photo Thumbnail */}
                {review.photo && <ReviewPhotoThumb photo={review.photo} />}

                {/* Optional Owner Reply */}
                {review.ownerReply && (
                  <div className="mt-auto rounded-brand bg-surface-container border border-outline-variant p-3.5 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-body text-label-sm">
                      <span className="font-semibold text-primary">
                        {review.ownerReply.author}
                      </span>
                      <span className="text-on-surface-variant" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-on-surface-variant">
                        {review.ownerReply.date}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface">
                      {review.ownerReply.text}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Pagination Dots */}
          <div
            className="mt-gutter-lg flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Review slide pagination"
          >
            {GOOGLE_REVIEWS.map((review, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to review ${index + 1} by ${review.author}`}
                  onClick={() => scrollToSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-[transform,opacity,background-color] duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary scale-125 opacity-100'
                      : 'bg-outline-variant opacity-75 hover:opacity-100 hover:bg-outline'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
