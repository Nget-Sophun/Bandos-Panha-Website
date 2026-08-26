'use client';

import { motion } from 'motion/react';

export interface DevelopmentalMilestoneItem {
  label: string;
  title: string;
  description: string;
}

interface DevelopmentalMilestonesSectionProps {
  id: string;
  title: string;
  description: string;
  items: DevelopmentalMilestoneItem[];
  sectionClassName?: string;
  containerClassName?: string;
}

export function DevelopmentalMilestonesSection({
  id,
  title,
  description,
  items,
  sectionClassName = 'scroll-mt-28 py-14 sm:py-24 bg-surface',
  containerClassName = 'max-w-7xl mx-auto px-5 sm:px-8',
}: DevelopmentalMilestonesSectionProps) {
  return (
    <section id={id} className={sectionClassName}>
      <div className={containerClassName}>
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-4">{title}</h2>
          <p className="text-on-surface-variant text-lg">{description}</p>
        </div>
        <div className="space-y-4">
          {items.map((item, idx) => (
            <motion.div
              key={`${item.label}-${item.title}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col md:flex-row gap-6 sm:gap-8 p-6 sm:p-10 rounded-3xl hover:bg-surface-container-low transition-all border border-transparent hover:border-outline-variant/20"
            >
              <div className="md:w-1/4">
                <span className="text-5xl sm:text-6xl font-headline font-bold text-outline-variant/30 group-hover:text-secondary transition-colors duration-500">
                  {item.label}
                </span>
                <h3 className="text-2xl font-headline font-bold text-primary mt-4">{item.title}</h3>
              </div>
              <div className="md:w-3/4 flex items-center">
                <p className="text-on-surface-variant text-lg leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}