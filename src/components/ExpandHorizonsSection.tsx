'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Globe, Sprout } from 'lucide-react';

type ProgramKey = 'khmer' | 'english' | 'chinese';

interface ProgramCard {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
}

interface ExpandHorizonsSectionProps {
  currentProgram: ProgramKey;
  sectionClassName?: string;
  containerClassName?: string;
  title?: string;
}

const programOrder: ProgramKey[] = ['khmer', 'english', 'chinese'];

const programCards: Record<ProgramKey, ProgramCard> = {
  khmer: {
    title: 'Khmer General Education',
    description: 'A nationally grounded curriculum that strengthens Khmer identity, academic confidence, and future-ready learning.',
    href: '/programs/khmer-general-education',
    icon: <BookOpen className="text-4xl" />,
  },
  english: {
    title: 'English General Education',
    description: 'An international-standard curriculum focused on English fluency and global perspectives.',
    href: '/programs/english-general-education',
    icon: <Globe className="text-4xl" />,
  },
  chinese: {
    title: 'Chinese General Education',
    description: 'Mastery of Mandarin Chinese language and heritage for future global commerce and cultural exchange.',
    href: '/programs/chinese-general-education',
    icon: <Sprout className="text-4xl" />,
  },
};

export function ExpandHorizonsSection({
  currentProgram,
  sectionClassName = 'py-14 sm:py-24 bg-surface-container-low',
  containerClassName = 'max-w-7xl mx-auto px-5 sm:px-8',
  title = 'Expand Their Horizons',
}: ExpandHorizonsSectionProps) {
  const relatedPrograms = programOrder
    .filter((program) => program !== currentProgram)
    .map((program) => programCards[program]);

  return (
    <section className={sectionClassName}>
      <div className={containerClassName}>
        <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-10 sm:mb-12">{title}</h2>
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {relatedPrograms.map((program) => (
            <Link
              key={program.href}
              href={program.href}
              className="group block p-6 sm:p-10 rounded-3xl bg-white border border-outline-variant/10 hover:border-primary/50 transition-all shadow-sm"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                  {program.icon}
                </div>
                <ArrowRight className="text-primary group-hover:translate-x-2 transition-transform" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">{program.title}</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed">{program.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}