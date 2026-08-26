'use client';

import type { ReactNode } from 'react';

export interface ProgramBenefitItem {
  title: string;
  description: string;
  icon: ReactNode;
}

interface ProgramBenefitsSectionProps {
  id: string;
  items: ProgramBenefitItem[];
  sectionClassName?: string;
  containerClassName?: string;
}

export function ProgramBenefitsSection({
  id,
  items,
  sectionClassName = 'scroll-mt-28 py-14 sm:py-24 bg-primary text-white',
  containerClassName = 'max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12',
}: ProgramBenefitsSectionProps) {
  return (
    <section id={id} className={sectionClassName}>
      <div className={containerClassName}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-16 lg:gap-20 text-center">
          {items.map((item) => (
            <div key={item.title} className="space-y-8">
              <div className="mx-auto w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                {item.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-headline font-bold">{item.title}</h3>
                <p className="text-white/70 text-lg font-light leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}