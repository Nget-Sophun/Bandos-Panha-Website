'use client';

import { useRef, useState } from 'react';

import type { PublicAward } from '@/lib/about-content';

function FeaturedAwardCard({ award }: { award: PublicAward }) {
  return (
    <article className="group relative flex aspect-video min-h-64 w-full items-end overflow-hidden rounded-lg bg-surface-container-lowest">
      {award.image ? (
        <img
          alt={award.imageAlt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
          src={award.image}
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07160f]/95 via-[#07160f]/45 to-transparent" />
      <div className="relative z-10 w-full p-5 sm:p-7">
        <span className="mb-3 inline-block rounded-full bg-secondary-container px-3 py-1 text-[11px] font-bold text-on-secondary-container">
          {award.awardType}
        </span>
        <h3 className="break-words font-headline text-xl font-bold leading-snug text-white sm:text-2xl">{award.title}</h3>
        {award.description ? (
          <p className="mt-2 max-w-md break-words text-sm leading-6 text-white/75 line-clamp-2">{award.description}</p>
        ) : null}
      </div>
    </article>
  );
}

type FeaturedRecognitionsSliderProps = {
  awards: PublicAward[];
};

export function FeaturedRecognitionsSlider({ awards }: FeaturedRecognitionsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = awards.length > 1;

  function handleScroll() {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
  }

  return (
    <div>
      {/* Mobile: centered, swipeable scroll-snap carousel. Desktop (md+): 2-column grid. */}
      <div
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:grid md:grid-cols-2 md:gap-6 md:snap-none md:overflow-visible [&::-webkit-scrollbar]:hidden"
        onScroll={handleScroll}
        ref={trackRef}
      >
        {awards.map((award) => (
          <div className="w-full min-w-0 shrink-0 snap-center md:w-auto" key={award.id}>
            <FeaturedAwardCard award={award} />
          </div>
        ))}
      </div>

      {hasMultiple ? (
        <div className="mt-5 flex justify-center gap-2 md:hidden">
          {awards.map((award, index) => (
            <button
              aria-label={`Show recognition ${index + 1}`}
              className={`h-2.5 rounded-full transition ${index === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-outline-variant hover:bg-primary/45'}`}
              key={award.id}
              onClick={() => scrollToIndex(index)}
              type="button"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
