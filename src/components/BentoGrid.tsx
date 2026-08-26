import { ArrowRight, BookOpen, Globe, Users } from 'lucide-react';

export function BentoGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-24">
      <div className="flex justify-between items-end mb-12">
        <div>
          <p className="font-label text-secondary font-bold tracking-[0.2em] uppercase mb-4">Discover</p>
          <h2 className="font-headline text-4xl md:text-5xl text-primary">Experience Bandos Panha</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
        {/* Large Image Card */}
        <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-10 w-full">
            <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider rounded-full mb-4">Campus Life</span>
            <h3 className="font-headline text-3xl text-white mb-3">A Vibrant Community of Learners</h3>
            <p className="text-white/80 max-w-md mb-6">Explore our state-of-the-art facilities and diverse student organizations that foster growth beyond the classroom.</p>
            <button className="flex items-center gap-2 text-white font-bold group-hover:text-secondary-container transition-colors">
              Take a Virtual Tour <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Top Right Card - Programs */}
        <div className="md:col-span-2 bg-surface-container-low rounded-3xl p-10 flex flex-col justify-between group hover:bg-surface-container-highest transition-colors cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <BookOpen className="w-7 h-7" />
            </div>
            <ArrowRight className="w-6 h-6 text-outline-variant group-hover:text-primary transition-colors group-hover:-rotate-45" />
          </div>
          <div>
            <h3 className="font-headline text-2xl text-primary mb-2">Academic Programs</h3>
            <p className="text-on-surface-variant">From Khmer General Education to international English and Chinese curricula.</p>
          </div>
        </div>

        {/* Bottom Middle Card - Global */}
        <div className="bg-primary rounded-3xl p-8 text-white flex flex-col justify-between relative overflow-hidden group cursor-pointer">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-secondary-container/20 transition-colors" />
          <Globe className="w-10 h-10 text-secondary-container mb-4 relative z-10" />
          <div className="relative z-10">
            <h3 className="font-headline text-xl mb-2">Global Perspective</h3>
            <p className="text-white/70 text-sm">Preparing students for universities worldwide.</p>
          </div>
        </div>

        {/* Bottom Right Card - Community */}
        <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80')" }}
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <Users className="w-8 h-8 text-white mb-3" />
            <h3 className="font-headline text-xl text-white">Alumni Network</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
