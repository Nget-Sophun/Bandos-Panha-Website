'use client';

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export interface ProgramLevelItem {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  description: string;
  features: string[];
  image: string;
}

interface ProgramLevelSectionProps {
  id: string;
  title: string;
  items: ProgramLevelItem[];
  sectionClassName?: string;
  containerClassName?: string;
}

export function ProgramLevelSection({
  id,
  title,
  items,
  sectionClassName = 'scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface-container-low',
  containerClassName = 'max-w-7xl mx-auto',
}: ProgramLevelSectionProps) {
  const [activeItem, setActiveItem] = useState(items[0]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section id={id} className={sectionClassName}>
      <div className={containerClassName}>
        <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-10 sm:mb-12 text-center">{title}</h2>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 flex flex-col gap-4">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                className={`flex items-center gap-4 p-6 rounded-2xl transition-all duration-300 text-left ${
                  activeItem.id === item.id
                    ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]'
                    : 'bg-white text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  activeItem.id === item.id ? 'bg-white/20' : 'bg-surface-container-low'
                }`}>
                  {item.icon}
                </div>
                <div>
                  <div className="font-headline font-bold text-lg leading-none">{item.title}</div>
                  <div className={`text-xs mt-1 font-medium ${activeItem.id === item.id ? 'text-white/70' : 'text-on-surface-variant/60'}`}>
                    {item.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="md:w-2/3 bg-white p-6 sm:p-8 lg:p-12 rounded-3xl shadow-sm border border-outline-variant/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-8 md:gap-12"
              >
                <div>
                  <h3 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-6">{activeItem.title}</h3>
                  <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                    {activeItem.description}
                  </p>
                  <ul className="space-y-4">
                    {activeItem.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="text-secondary text-sm mt-1" />
                        <span className="font-medium text-on-surface">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square md:aspect-auto shadow-md">
                  <img
                    alt={activeItem.title}
                    className="w-full h-full object-cover"
                    src={activeItem.image}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}