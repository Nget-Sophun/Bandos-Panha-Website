import { CheckCircle2 } from 'lucide-react';

export function AcademicPillars() {
  const pillars = [
    {
      title: "Excellence in Education",
      desc: "Rigorous academic standards combined with innovative teaching methodologies to ensure comprehensive student development."
    },
    {
      title: "Character & Integrity",
      desc: "Fostering moral values, ethical leadership, and a strong sense of social responsibility in every student."
    },
    {
      title: "Cultural Heritage",
      desc: "Deeply rooted in Khmer traditions while embracing global perspectives and international diversity."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 mb-24">
      <div className="bg-surface-container-low rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <p className="font-label text-secondary font-bold tracking-[0.2em] uppercase mb-4">Our Foundation</p>
          <h2 className="font-headline text-4xl md:text-5xl text-primary mb-8">The Pillars of Our Institution</h2>
          <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">
            At Bandos Panha, our educational philosophy is built upon core pillars that guide our curriculum, shape our culture, and define our graduates.
          </p>
          
          <div className="space-y-8">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-primary mb-2">{pillar.title}</h4>
                  <p className="text-on-surface-variant">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:w-1/2 w-full">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80" 
              alt="Students studying" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary-container rounded-full mix-blend-multiply filter blur-2xl opacity-70" />
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-primary rounded-full mix-blend-multiply filter blur-2xl opacity-70" />
          </div>
        </div>
      </div>
    </section>
  );
}
