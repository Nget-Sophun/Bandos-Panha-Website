'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { PublicPageImage } from '@/lib/about-content';

type MomentsOfPrideSliderProps = {
  images: PublicPageImage[];
};

export function MomentsOfPrideSlider({ images }: MomentsOfPrideSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const canSlide = images.length > 1;
  const shouldAutoSlide = images.length > 2;

  useEffect(() => {
    if (!shouldAutoSlide) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [images.length, shouldAutoSlide]);

  if (images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex] ?? images[0];

  function goToPrevious() {
    setActiveIndex((currentIndex) => (currentIndex - 1 + images.length) % images.length);
  }

  function goToNext() {
    setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="group relative overflow-hidden rounded-lg bg-surface-variant shadow-sm">
        <img
          alt={activeImage.alt}
          className="aspect-[4/3] w-full object-cover transition duration-500 md:aspect-[16/7]"
          referrerPolicy="no-referrer"
          src={activeImage.url}
        />

        {canSlide ? (
          <>
            <button
              aria-label="Previous pride image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm transition hover:bg-white"
              onClick={goToPrevious}
              type="button"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next pride image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm transition hover:bg-white"
              onClick={goToNext}
              type="button"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      {canSlide ? (
        <div className="mt-5 flex justify-center gap-2">
          {images.map((image, index) => (
            <button
              aria-label={`Show pride image ${index + 1}`}
              className={`h-2.5 rounded-full transition ${index === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-outline-variant hover:bg-primary/45'}`}
              key={`${image.url}-${index}`}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
