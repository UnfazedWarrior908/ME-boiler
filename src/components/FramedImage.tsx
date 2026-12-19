import { useState } from 'react';
import { Flame } from 'lucide-react';

interface FramedImageProps {
  src: string;
  alt: string;
  containerClassName: string;
  fallbackLabel: string;
  loading?: 'lazy' | 'eager';
}

export function FramedImage({
  src,
  alt,
  containerClassName,
  fallbackLabel,
  loading = 'lazy',
}: FramedImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {hasError ? (
        <div
          className="w-full aspect-[4/3] bg-gradient-to-br from-primary-container via-surface-container to-surface flex flex-col items-center justify-center gap-gutter-sm px-gutter-lg text-center"
          role="img"
          aria-label={alt}
        >
          <Flame className="w-10 h-10 text-primary/70" aria-hidden="true" />
          <span className="font-body text-label-md text-primary/80">{fallbackLabel}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full aspect-[4/3] object-cover block"
        />
      )}
    </div>
  );
}
