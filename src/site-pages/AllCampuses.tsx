'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  ArrowRight,
  Beaker,
  BookOpen,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import type { PublicCampus } from '@/lib/campuses';

type AllCampusesProps = {
  campuses: PublicCampus[];
};

const fallbackHeroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDnGq7VKowht9rw2pOs-yFDXQezy0rMljss5rBjzwk-CrE2h81FD-kfuUEvuv7xK9hAcFboPSfFUIxAkWaPLCvO6Xffm3xfVVi4wOGYg9RmlZh8rPfPyoqip_C-dljfIr_nWTfYklrnjsjwjl3ZQg7DilNkkxmxIXXbCppT4APG9YUj6loBYzv4HoaHcVQ55XTKk1P83CFp2KX6rTg9mGjTXyydScgPgCjRrPrTw7ZAbzJQB0VPdEOq8BQrJ54U1yxnAuewGYscHfU';

export function AllCampuses({ campuses }: AllCampusesProps) {
  const featuredCampus = campuses[0] ?? null;

  // Only animate on desktop (>= 1024px). On mobile/tablet the cards render in
  // their final, visible state so every branch always shows.
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setAnimate(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <main className="w-full">
      <header className="relative flex min-h-[440px] items-center justify-center overflow-hidden px-5 py-20 text-center sm:min-h-[600px] sm:px-8 sm:py-28">
        <div className="absolute inset-0 z-0">
          <img
            alt="Campus Background"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
            src={featuredCampus?.image ?? fallbackHeroImage}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 font-headline text-4xl font-bold leading-tight text-white sm:mb-8 sm:text-5xl md:text-7xl"
            initial={animate ? { opacity: 0, y: 20 } : false}
          >
            Our Campuses
          </motion.h1>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-base font-light leading-relaxed text-white/90 sm:text-xl"
            initial={animate ? { opacity: 0, y: 20 } : false}
            transition={{ delay: 0.1 }}
          >
            Discover Bandos Panha campus locations, contact details, facilities, and available learning pathways.
          </motion.p>
        </div>
      </header>

      {featuredCampus ? (
        <section className="px-5 py-14 sm:px-8 sm:py-24 lg:px-24">
          <div className="mx-auto flex max-w-7xl flex-col overflow-hidden rounded-[28px] border border-outline-variant/10 bg-surface-container-low shadow-2xl sm:rounded-[36px] lg:flex-row">
            <div className="relative h-56 overflow-hidden sm:h-[440px] lg:h-auto lg:w-1/2">
              <img
                alt={featuredCampus.imageAlt}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
                src={featuredCampus.image}
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:w-1/2 lg:p-16">
              <h2 className="mb-4 font-headline text-3xl font-bold italic text-primary sm:mb-6 sm:text-4xl">{featuredCampus.name}</h2>
              <p className="mb-8 text-base font-light leading-relaxed text-on-surface-variant sm:mb-10 sm:text-lg">
                {featuredCampus.description}
              </p>
              <div className="mb-8 grid grid-cols-1 gap-5 sm:mb-10 sm:grid-cols-2 sm:gap-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-primary/10 p-3">
                    <Beaker className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold italic text-primary">{featuredCampus.labs}</p>
                    <p className="text-sm text-on-surface-variant">Learning spaces</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-primary/10 p-3">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold italic text-primary">{featuredCampus.resources}</p>
                    <p className="text-sm text-on-surface-variant">Resources</p>
                  </div>
                </div>
              </div>
              <Link
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-4 font-bold !text-white shadow-xl transition hover:scale-105 hover:!text-white sm:w-fit sm:justify-start"
                href={`/campuses/${featuredCampus.slug}`}
              >
                View Campus Details <ArrowRight className="h-5 w-5 text-white" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="px-5 py-14 sm:px-8 sm:py-24 lg:px-24">
        <div className="mx-auto max-w-7xl">
          {campuses.length === 0 ? (
            <div className="rounded-[28px] border border-outline-variant/10 bg-surface-container-low p-6 text-center sm:p-10">
              <MapPin className="mx-auto h-10 w-10 text-secondary" />
              <h2 className="mt-5 font-headline text-2xl font-bold italic text-primary sm:text-3xl">No published campuses yet</h2>
              <p className="mx-auto mt-3 max-w-2xl text-on-surface-variant">
                Campus pages will appear here after records are published by the school team.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:gap-10 md:grid-cols-2 lg:grid-cols-3">
              {campuses.map((campus) => (
                <motion.div
                  className="group flex flex-col overflow-hidden rounded-[28px] border border-outline-variant/10 bg-white transition-all hover:shadow-2xl"
                  initial={animate ? { opacity: 0, y: 30 } : false}
                  key={campus.id}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="relative h-52 overflow-hidden sm:h-64">
                    <img
                      alt={campus.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      src={campus.image}
                    />
                    <div className="absolute inset-0 bg-primary/10 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <div className="flex flex-grow flex-col p-6 sm:p-8">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-secondary sm:mb-4">{campus.location}</p>
                    <h3 className="mb-4 font-headline text-xl font-bold italic text-primary sm:mb-5 sm:text-2xl">{campus.name}</h3>
                    <p className="mb-6 font-light leading-relaxed text-on-surface-variant sm:mb-8">{campus.summary}</p>
                    <Link
                      className="mt-auto flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-outline-variant py-3.5 text-center font-bold text-primary transition-all hover:border-primary hover:bg-primary hover:text-white sm:py-4"
                      href={`/campuses/${campus.slug}`}
                    >
                      View Campus Details <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
