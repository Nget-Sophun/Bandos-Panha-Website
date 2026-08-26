'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import {
  Apple,
  ArrowRight,
  Beaker,
  BookOpen,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  Mail,
  MapPin,
  Music,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import type { PublicCampus } from '@/lib/campuses';

function getHighlightIcon(iconKey: string) {
  switch (iconKey) {
    case 'apple':
      return <Apple className="h-5 w-5" />;
    case 'music':
      return <Music className="h-5 w-5" />;
    case 'activity':
      return <Dumbbell className="h-5 w-5" />;
    case 'book':
      return <BookOpen className="h-5 w-5" />;
    case 'lab':
      return <Beaker className="h-5 w-5" />;
    case 'users':
      return <Users className="h-5 w-5" />;
    case 'star':
      return <Star className="h-5 w-5" />;
    case 'shield':
    default:
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export function CampusDetail({ campus, relatedCampuses }: { campus: PublicCampus; relatedCampuses: PublicCampus[] }) {
  const gallery = campus.gallery.length > 0 ? campus.gallery : [{ id: campus.id, url: campus.image, altText: campus.imageAlt, caption: campus.name }];
  const facilities = campus.facilities.length > 0 ? campus.facilities : ['Safe arrival and dismissal', 'Learning spaces', 'Family communication'];

  return (
    <main className="w-full">
      <section className="relative flex h-[440px] sm:h-[600px] items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt={campus.imageAlt} className="h-full w-full object-cover" referrerPolicy="no-referrer" src={campus.image} />
          <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/90 via-primary/70 to-transparent" />
        </div>
        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 font-headline text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
            >
              {campus.name}
            </motion.h1>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 text-lg sm:text-xl font-medium text-emerald-100"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
            >
              <MapPin className="h-6 w-6 text-secondary-container" />
              <span>{campus.address}</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <div className="flex flex-col justify-center rounded-3xl border border-outline-variant/10 bg-surface-container-low p-6 sm:p-10 md:col-span-2">
              <h2 className="mb-6 font-headline text-2xl sm:text-3xl font-bold italic text-primary">Campus Overview</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">{campus.description}</p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-primary p-6 sm:p-10 text-white shadow-xl">
              <Users className="h-10 w-10 text-secondary-container" />
              <div>
                <div className="mb-1 font-headline text-4xl sm:text-5xl font-bold">{campus.capacity}</div>
                <div className="text-sm font-bold uppercase tracking-widest text-emerald-100">Student Capacity</div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-secondary-container p-6 sm:p-10 text-on-secondary-container shadow-lg">
              <GraduationCap className="h-10 w-10" />
              <div>
                <div className="mb-1 font-headline text-4xl sm:text-5xl font-bold">{campus.grades}</div>
                <div className="text-sm font-bold uppercase tracking-widest text-on-secondary-fixed-variant">Grade Levels</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:col-span-2 sm:grid-cols-2">
              <div className="rounded-3xl border border-outline-variant/10 bg-surface-container-highest/50 p-8">
                <Beaker className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-headline text-lg font-bold text-primary">Labs</h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">{campus.labs}</p>
              </div>
              <div className="rounded-3xl border border-outline-variant/10 bg-surface-container-highest/50 p-8">
                <BookOpen className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-headline text-lg font-bold text-primary">Resources</h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">{campus.resources}</p>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-3xl border border-surface-container-high bg-white p-6 sm:p-10 shadow-sm md:col-span-2">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Admissions Inquiry</h3>
                  <p className="flex items-center gap-2 text-xl font-bold text-primary">
                    <Phone className="h-5 w-5 text-secondary" />
                    {campus.phone ?? 'Contact school office'}
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Visit Hours</h3>
                  <p className="font-bold text-xl text-primary">{campus.hours ?? 'Contact campus'}</p>
                </div>
                {campus.email ? (
                  <div className="sm:col-span-2">
                    <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Email</h3>
                    <p className="flex items-center gap-2 font-bold text-primary">
                      <Mail className="h-5 w-5 text-secondary" />
                      {campus.email}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low/50 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 sm:mb-16 text-center">
            <h2 className="mb-6 font-headline text-3xl sm:text-4xl font-bold italic text-primary md:text-5xl">Available Programs</h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              Programs connected by the admissions team for this campus.
            </p>
          </div>
          {campus.programs.length === 0 ? (
            <div className="rounded-3xl border border-outline-variant/10 bg-white p-8 text-center text-on-surface-variant">
              Program availability is being reviewed for this campus.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {campus.programs.map((program) => (
                <Link
                  className="group rounded-3xl border-b-8 border-primary bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-2xl"
                  href={`/programs/${program.slug}`}
                  key={program.id}
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <h3 className="mb-3 font-headline text-2xl font-bold italic text-primary">{program.name}</h3>
                  <p className="mb-6 leading-relaxed text-on-surface-variant">{program.summary}</p>
                  <span className="rounded-full bg-surface-container-low px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    {program.gradeRange ?? program.label ?? 'Program'}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 sm:mb-20 flex flex-col items-center gap-8 sm:gap-14 lg:flex-row">
            <div className="flex-1">
              <span className="mb-6 block text-sm font-bold uppercase tracking-[0.3em] text-secondary">The Atmosphere</span>
              <h2 className="mb-8 font-headline text-3xl sm:text-4xl font-bold italic leading-tight text-primary md:text-5xl">
                The Atmosphere of Discovery
              </h2>
              <p className="mb-10 text-xl leading-relaxed text-on-surface-variant">
                At {campus.label}, {campus.focus}
              </p>
              <ul className="space-y-5">
                {facilities.map((facility) => (
                  <li className="flex items-start gap-4" key={facility}>
                    <div className="mt-1 rounded-full bg-secondary/10 p-1.5">
                      <CheckCircle2 className="h-5 w-5 text-secondary" />
                    </div>
                    <p className="text-lg font-semibold text-on-surface">{facility}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full flex-1">
              <div className="grid grid-cols-2 gap-4">
                {gallery.slice(0, 3).map((image, index) => (
                  <div
                    className={`overflow-hidden rounded-[28px] shadow-lg ${index === 2 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'}`}
                    key={`${image.id}-${index}`}
                  >
                    <img
                      alt={image.altText}
                      className="h-full w-full object-cover transition-transform duration-1000 hover:scale-110"
                      referrerPolicy="no-referrer"
                      src={image.url}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {campus.highlights.map((item, index) => (
              <div className="rounded-3xl border border-outline-variant/20 p-8 transition-all hover:bg-surface-container-low" key={`${item.title}-${index}`}>
                <div className="mb-5 text-secondary">{getHighlightIcon(item.iconKey)}</div>
                <h3 className="mb-3 font-headline text-xl font-bold text-primary">{item.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-on-surface-variant">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary py-14 sm:py-24 text-white">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-8 sm:gap-12 rounded-[28px] sm:rounded-[36px] border border-white/10 bg-white/5 p-6 sm:p-10 shadow-2xl backdrop-blur-xl lg:flex-row lg:p-16">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="mb-6 font-headline text-3xl sm:text-4xl font-bold italic md:text-5xl">Visit {campus.label}</h2>
              <p className="text-xl font-light leading-relaxed text-emerald-100">
                Contact the campus team for tour availability, admissions questions, or program placement guidance.
              </p>
            </div>
            <div className="flex w-full flex-col gap-5 sm:flex-row md:w-auto">
              {campus.mapUrl ? (
                <a className="rounded-2xl bg-secondary-container px-8 py-4 text-center text-lg font-bold text-on-secondary-container shadow-xl transition hover:scale-105" href={campus.mapUrl}>
                  Open Map
                </a>
              ) : null}
              <Link className="rounded-2xl bg-white px-8 py-4 text-center text-lg font-bold !text-primary shadow-xl transition hover:bg-emerald-50" href="/contact">
                Schedule a Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {relatedCampuses.length > 0 ? (
        <section className="bg-surface py-14 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="mb-10 sm:mb-12 font-headline text-2xl sm:text-3xl font-bold italic text-primary">Other Locations</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedCampuses.map((relatedCampus) => (
                <Link
                  className="group relative block h-56 sm:h-64 overflow-hidden rounded-[28px] shadow-xl"
                  href={`/campuses/${relatedCampus.slug}`}
                  key={relatedCampus.id}
                >
                  <img
                    alt={relatedCampus.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    src={relatedCampus.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                  <div className="absolute bottom-8 left-8">
                    <h3 className="mb-2 font-headline text-3xl font-bold italic text-white">{relatedCampus.name}</h3>
                    <p className="text-lg font-light text-emerald-100">{relatedCampus.focus}</p>
                  </div>
                  <div className="absolute bottom-8 right-8 rounded-full bg-white/20 p-3 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                    <ArrowRight className="h-6 w-6 text-white" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
