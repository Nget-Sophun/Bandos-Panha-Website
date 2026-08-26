'use client';

import { motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Users,
  type LucideIcon,
} from 'lucide-react';

import type { PublicAdmission } from '@/lib/admission';

type AdmissionDetailProps = {
  admission: PublicAdmission;
};

const stepIconMap: Record<string, LucideIcon> = {
  check: CheckCircle2,
  clipboard: ClipboardCheck,
  document: FileText,
  file: FileText,
  users: Users,
};

export function AdmissionDetail({ admission }: AdmissionDetailProps) {
  return (
    <main className="w-full">
      <header className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 z-0">
          {admission.image ? (
            <img alt={admission.imageAlt} className="h-full w-full object-cover" referrerPolicy="no-referrer" src={admission.image} />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold text-white md:text-7xl"
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: 0.1 }}
          >
            {admission.title}
          </motion.h1>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: 0.2 }}
          >
            {admission.intro}
          </motion.p>
        </div>
      </header>

      <section className="bg-surface-container-low px-5 sm:px-8 py-14 sm:py-24 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-headline text-4xl font-bold italic text-primary md:text-5xl">Admission Steps</h2>
            <p className="mx-auto max-w-2xl text-lg text-on-surface-variant">Published steps from the admissions team.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {admission.steps.map((step) => (
              <article className="rounded-3xl border border-outline-variant/10 bg-white p-8 shadow-sm" key={step.id}>
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-white">
                  {step.iconImage ? (
                    <img alt={step.iconImage.alt} className="h-8 w-8 object-contain" referrerPolicy="no-referrer" src={step.iconImage.url} />
                  ) : step.iconKey && stepIconMap[step.iconKey] ? (
                    (() => {
                      const Icon = stepIconMap[step.iconKey];
                      return <Icon className="h-8 w-8" />;
                    })()
                  ) : (
                    step.stepNumber
                  )}
                </div>
                <h3 className="mb-4 font-headline text-2xl font-bold italic text-primary">{step.title}</h3>
                <p className="leading-relaxed text-on-surface-variant">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-5 sm:px-8 py-14 sm:py-24 lg:px-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-primary p-10 text-white shadow-2xl">
            <div className="mb-8 flex items-center gap-4">
              <FileText className="h-10 w-10 text-secondary-container" />
              <h2 className="font-headline text-3xl font-bold italic">Required Documents</h2>
            </div>
            <ul className="space-y-6">
              {admission.requiredDocuments.map((document) => (
                <li className="flex gap-4" key={document.id}>
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-secondary-container" />
                  <div>
                    <p className="text-lg font-bold">{document.title}</p>
                    {document.description ? <p className="mt-1 text-sm text-emerald-100">{document.description}</p> : null}
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-100">
                      {document.isRequired ? 'Required' : 'Optional'}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-outline-variant/10 bg-surface-container-low p-10">
            <div className="mb-8 flex items-center gap-4">
              <ClipboardCheck className="h-10 w-10 text-primary" />
              <h2 className="font-headline text-3xl font-bold italic text-primary">Eligibility</h2>
            </div>
            {admission.eligibility.length > 0 ? (
              <ul className="space-y-5">
                {admission.eligibility.map((item) => (
                  <li className="flex gap-4" key={item}>
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                    <span className="text-lg leading-relaxed text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-on-surface-variant">Eligibility details are available from the admissions office.</p>
            )}
          </div>
        </div>
      </section>

      {admission.faqs.length > 0 ? (
        <section className="bg-surface-container-low px-5 sm:px-8 py-14 sm:py-24 lg:px-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-12 text-center font-headline text-4xl font-bold italic text-primary">Frequently Asked Questions</h2>
            <div className="space-y-5">
              {admission.faqs.map((faq) => (
                <details className="group rounded-2xl border border-outline-variant/10 bg-white p-7 shadow-sm" key={faq.id}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold text-primary">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-6 w-6 shrink-0 text-secondary transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-5 text-lg leading-relaxed text-on-surface-variant">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

    </main>
  );
}
