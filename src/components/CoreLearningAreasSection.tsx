import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CoreLearningAreaItem {
  title: string;
  description: string;
  image: string;
}

interface CoreLearningAreasSectionProps {
  id: string;
  title?: string;
  description: string;
  items: CoreLearningAreaItem[];
  sectionClassName?: string;
  containerClassName?: string;
}

export function CoreLearningAreasSection({
  id,
  title = 'Core Learning Areas',
  description,
  items,
  sectionClassName = 'scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface',
  containerClassName = 'max-w-7xl mx-auto',
}: CoreLearningAreasSectionProps) {
  return (
    <section id={id} className={sectionClassName}>
      <div className={containerClassName}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-4">{title}</h2>
            <p className="text-on-surface-variant max-w-xl">{description}</p>
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              className="p-3 rounded-full border border-outline-variant/30 text-primary hover:bg-surface-container-high transition-colors"
              aria-label="Previous learning area"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="p-3 rounded-full border border-outline-variant/30 text-primary hover:bg-surface-container-high transition-colors"
              aria-label="Next learning area"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((area) => (
            <div key={area.title} className="group cursor-pointer">
              <div className="h-56 overflow-hidden rounded-2xl mb-6 bg-surface-container-low shadow-sm">
                <img
                  alt={area.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src={area.image}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-headline font-bold text-primary mb-2">{area.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}