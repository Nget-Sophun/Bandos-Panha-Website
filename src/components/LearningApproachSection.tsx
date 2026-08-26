'use client';

import { Check } from 'lucide-react';

export interface LearningApproachHighlight {
  title: string;
  description: string;
}

interface LearningApproachSectionProps {
  id: string;
  title: string;
  description: string;
  highlights: LearningApproachHighlight[];
  image: string;
  imageAlt: string;
  sectionClassName?: string;
  containerClassName?: string;
}

export function LearningApproachSection({
  id,
  title,
  description,
  highlights,
  image,
  imageAlt,
  sectionClassName = 'scroll-mt-28 py-14 sm:py-24 bg-surface-container-highest',
  containerClassName = 'max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12',
}: LearningApproachSectionProps) {
  return (
    <section id={id} className={sectionClassName}>
      <div className={`${containerClassName} grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center`}>
        <div className="space-y-10 sm:space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary leading-tight">{title}</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed">{description}</p>
          </div>
          <ul className="space-y-8">
            {highlights.map((item) => (
              <li key={item.title} className="flex items-start gap-5">
                <div className="mt-1 bg-primary text-white rounded-full p-1 shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-headline font-bold text-on-surface text-xl mb-1">{item.title}</h5>
                  <p className="text-on-surface-variant leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-2 rounded-3xl shadow-2xl overflow-hidden">
          <img
            alt={imageAlt}
            className="w-full h-full object-cover rounded-2xl"
            src={image}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}