import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 mt-4 mb-24">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container/20 border border-secondary-container/30 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="text-secondary-container font-label text-sm font-bold tracking-wider uppercase">Admissions Open for 2024-2025</span>
          </div>
          
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8">
            Shape Your <br />
            <span className="text-secondary-container italic">Future</span> Here.
          </h1>
          
          <p className="text-white/90 leading-relaxed text-lg md:text-xl max-w-xl mb-10 font-body">
            Bandos Panha provides a world-class education that empowers students to become innovative leaders and compassionate global citizens.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-full font-bold hover:bg-white transition-colors flex items-center justify-center gap-2 group">
              Apply Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 text-white border border-white/20 backdrop-blur-md px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors flex items-center justify-center">
              Explore Programs
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar at the bottom of hero */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary/80 backdrop-blur-md border-t border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 grid grid-cols-4 gap-8 divide-x divide-white/20">
          <div className="px-4">
            <p className="text-4xl font-headline text-secondary-container mb-1">25+</p>
            <p className="text-white/80 text-sm font-label uppercase tracking-wider">Years of Excellence</p>
          </div>
          <div className="px-4">
            <p className="text-4xl font-headline text-secondary-container mb-1">5000+</p>
            <p className="text-white/80 text-sm font-label uppercase tracking-wider">Alumni Worldwide</p>
          </div>
          <div className="px-4">
            <p className="text-4xl font-headline text-secondary-container mb-1">100%</p>
            <p className="text-white/80 text-sm font-label uppercase tracking-wider">University Acceptance</p>
          </div>
          <div className="px-4">
            <p className="text-4xl font-headline text-secondary-container mb-1">9</p>
            <p className="text-white/80 text-sm font-label uppercase tracking-wider">Modern Campuses</p>
          </div>
        </div>
      </div>
    </section>
  );
}
