'use client';

import { motion } from 'motion/react';
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Download,
  RotateCcw,
  ShieldCheck,
  Shirt,
  Users,
  type LucideIcon,
} from 'lucide-react';

import type { PublicTuition } from '@/lib/tuition';

type TuitionDetailProps = {
  tuition: PublicTuition;
};

type ProgramCard = {
  title: string;
  fees: PublicTuition['feeRows'];
  isPopular: boolean;
};

type PaymentSchedule = {
  title: string;
  description: string;
  highlight: string;
  note: string;
};

type PolicyNote = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconImage?: {
    url: string;
    alt: string;
  } | null;
};

const fallbackSchedules: Record<string, PaymentSchedule> = {
  annual: {
    title: 'Annual',
    description: 'Paid in full before August 15th',
    highlight: '5% Discount',
    note: 'Recommended for maximum savings',
  },
  'semi-annual': {
    title: 'Semi-Annual',
    description: 'Two equal installments',
    highlight: 'Aug 15th + Jan 15th',
    note: '2% processing fee applies',
  },
  'semi annual': {
    title: 'Semi-Annual',
    description: 'Two equal installments',
    highlight: 'Aug 15th + Jan 15th',
    note: '2% processing fee applies',
  },
  quarterly: {
    title: 'Quarterly',
    description: 'Four equal installments',
    highlight: 'Aug + Nov + Jan + Apr',
    note: '5% processing fee applies',
  },
};

const defaultPolicyNotes: PolicyNote[] = [
  {
    title: 'Late Payments',
    description: 'A surcharge may be applied to fees paid after the specified due dates.',
    icon: Clock,
  },
  {
    title: 'Refund Policy',
    description: 'Withdrawal and refund requests are reviewed according to the published academic term policy.',
    icon: RotateCcw,
  },
  {
    title: 'Sibling Discounts',
    description: 'Families with multiple enrolled children may qualify for sibling discount consideration.',
    icon: Users,
  },
  {
    title: 'Enrollment Deposits',
    description: 'Seats are secured after the enrollment deposit is received and confirmed by finance.',
    icon: CheckCircle2,
  },
];

function splitProgramLevel(row: PublicTuition['feeRows'][number]) {
  const delimiter = row.levelName.includes(':') ? ':' : row.levelName.includes('/') ? '/' : null;

  if (!delimiter) {
    return {
      programTitle: 'Annual Tuition',
      levelName: row.levelName,
    };
  }

  const [programTitle = '', levelName = ''] = row.levelName.split(delimiter).map((part) => part.trim());

  return {
    programTitle: programTitle || 'Annual Tuition',
    levelName: levelName || row.levelName,
  };
}

function feePrograms(rows: PublicTuition['feeRows']): ProgramCard[] {
  const programs = new Map<string, ProgramCard>();

  rows.forEach((row) => {
    const { programTitle, levelName } = splitProgramLevel(row);
    const existing = programs.get(programTitle);
    const normalizedRow = { ...row, levelName };

    if (existing) {
      existing.fees.push(normalizedRow);
      existing.isPopular = existing.isPopular || row.isPopular;
      return;
    }

    programs.set(programTitle, {
      title: programTitle,
      fees: [normalizedRow],
      isPopular: row.isPopular || programTitle.toLowerCase().includes('english'),
    });
  });

  return Array.from(programs.values());
}

function parsePaymentSchedules(terms: string[]): PaymentSchedule[] {
  if (!terms.length) {
    return [fallbackSchedules.annual, fallbackSchedules['semi-annual'], fallbackSchedules.quarterly];
  }

  return terms.map((term) => {
    const [title = '', description = '', highlight = '', note = ''] = term.split('|').map((part) => part.trim());
    const fallback = fallbackSchedules[title.toLowerCase()];

    return {
      title: title || fallback?.title || 'Payment Plan',
      description: description || fallback?.description || 'Contact finance for schedule details.',
      highlight: highlight || fallback?.highlight || title,
      note: note || fallback?.note || 'Finance office confirmation required',
    };
  });
}

function parsePolicyNotes(notes: PublicTuition['policyNotes']): PolicyNote[] {
  if (!notes.length) {
    return defaultPolicyNotes;
  }

  const icons = [Clock, RotateCcw, Users, CheckCircle2];

  return notes.map((note, index) => ({
    title: note.title || defaultPolicyNotes[index]?.title || 'Policy Note',
    description: note.description || note.title || defaultPolicyNotes[index]?.description || 'Contact finance for current policy details.',
    icon: icons[index] ?? CheckCircle2,
    iconImage: note.iconImage,
  }));
}

function incidentalIcon(title: string) {
  const normalizedTitle = title.toLowerCase();

  if (normalizedTitle.includes('uniform')) {
    return Shirt;
  }

  if (normalizedTitle.includes('health') || normalizedTitle.includes('insurance')) {
    return ShieldCheck;
  }

  if (normalizedTitle.includes('material') || normalizedTitle.includes('book')) {
    return BookOpen;
  }

  return Building2;
}

function incidentalFallbackIcon(title: string, iconKey: string | null) {
  if (iconKey === 'book') {
    return BookOpen;
  }

  if (iconKey === 'building') {
    return Building2;
  }

  if (iconKey === 'check') {
    return CheckCircle2;
  }

  if (iconKey === 'shield') {
    return ShieldCheck;
  }

  if (iconKey === 'shirt') {
    return Shirt;
  }

  return incidentalIcon(title);
}

export function TuitionDetail({ tuition }: TuitionDetailProps) {
  const programs = feePrograms(tuition.feeRows);
  const schedules = parsePaymentSchedules(tuition.paymentTerms);
  const policyNotes = parsePolicyNotes(tuition.policyNotes);

  return (
    <main className="w-full overflow-hidden bg-surface">
      <section className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 z-0">
          {tuition.image ? (
            <img alt={tuition.imageAlt} className="h-full w-full object-cover" referrerPolicy="no-referrer" src={tuition.image} />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }}>
            <h1 className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight text-white md:text-7xl">{tuition.title}</h1>
            <p className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90">{tuition.intro}</p>
            {tuition.download ? (
              <a className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-secondary-container px-8 py-4 font-bold text-on-secondary-container shadow-xl transition hover:scale-105" href={tuition.download.url}>
                <Download className="h-4 w-4" />
                {tuition.download.label}
              </a>
            ) : null}
          </motion.div>
        </div>
      </section>

      <section className="bg-surface-container-low px-6 py-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-headline text-3xl font-bold italic text-primary md:text-4xl">Program Fee Structure</h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-on-surface-variant md:text-base">
              Annual tuition rates for the {tuition.academicYear} academic year across our core curriculum tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {programs.map((program, index) => (
              <article
                className={`rounded-lg p-6 shadow-sm transition ${
                  program.isPopular
                    ? 'bg-primary text-white shadow-xl md:-translate-y-2'
                    : index === 2
                      ? 'border-t-4 border-secondary bg-white'
                      : 'border-t-4 border-primary bg-white'
                }`}
                key={program.title}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <h3 className={`font-headline text-xl font-bold italic ${program.isPopular ? 'text-white' : index === 2 ? 'text-secondary' : 'text-primary'}`}>
                    {program.title}
                  </h3>
                  {program.isPopular ? (
                    <span className="rounded-full bg-secondary-container px-3 py-1 text-[10px] font-bold uppercase text-on-secondary-container">
                      Most Popular
                    </span>
                  ) : null}
                </div>
                <div className="space-y-1">
                  {program.fees.map((fee) => (
                    <div className={`flex items-center justify-between gap-4 border-b py-4 text-sm last:border-b-0 ${program.isPopular ? 'border-white/20' : 'border-outline-variant/30'}`} key={fee.id}>
                      <span className={program.isPopular ? 'text-white/90' : 'text-on-surface-variant'}>{fee.levelName}</span>
                      <span className={`font-bold ${program.isPopular ? 'text-white' : index === 2 ? 'text-secondary' : 'text-primary'}`}>{fee.amount}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-xl">
            <h2 className="mb-3 font-headline text-3xl font-bold italic text-primary md:text-4xl">Incidental & Additional Fees</h2>
            <p className="text-sm leading-relaxed text-on-surface-variant md:text-base">Required one-time or annual costs beyond core tuition.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tuition.incidentalFees.map((fee) => {
              const Icon = incidentalFallbackIcon(fee.title, fee.iconKey);

              return (
                <article className="rounded-lg border border-outline-variant/20 bg-white p-6 shadow-sm" key={fee.id}>
                  {fee.iconImage ? (
                    <img alt={fee.iconImage.alt} className="mb-5 h-7 w-7 object-contain" referrerPolicy="no-referrer" src={fee.iconImage.url} />
                  ) : (
                    <Icon className="mb-5 h-7 w-7 text-primary" />
                  )}
                  <h3 className="mb-2 font-headline text-lg font-bold text-primary">{fee.title}</h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">{fee.description}</p>
                  {fee.amount ? <p className="mt-4 font-bold text-primary">{fee.amount}</p> : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center font-headline text-3xl font-bold italic text-primary md:text-4xl">Flexible Payment Schedules</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {schedules.map((schedule, index) => (
              <article className={`rounded-lg border bg-white p-7 text-center shadow-sm ${index === 1 ? 'border-secondary-container' : 'border-transparent'}`} key={`${schedule.title}-${index}`}>
                <h3 className="mb-3 font-headline text-xl font-bold text-primary">{schedule.title}</h3>
                <p className="mb-5 text-sm text-on-surface-variant">{schedule.description}</p>
                <p className="mb-2 font-headline text-2xl font-bold text-secondary">{schedule.highlight}</p>
                <p className="text-xs font-semibold text-on-surface-variant">{schedule.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-6xl rounded-lg bg-primary p-8 text-white shadow-xl md:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div>
              <h2 className="mb-4 font-headline text-3xl font-bold italic">Important Note</h2>
              <p className="text-sm leading-relaxed text-white/80">Key financial policies to ensure smooth enrollment and administrative compliance.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:col-span-2">
              {policyNotes.map(({ title, description, icon: Icon, iconImage }) => (
                <article key={title}>
                  <h3 className="mb-3 flex items-center gap-3 font-bold">
                    {iconImage ? (
                      <img alt={iconImage.alt} className="h-5 w-5 object-contain" referrerPolicy="no-referrer" src={iconImage.url} />
                    ) : (
                      <Icon className="h-5 w-5 text-secondary-container" />
                    )}
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/75">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
