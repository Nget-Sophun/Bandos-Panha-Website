import { Calendar, ArrowRight } from 'lucide-react';

export function NewsEvents() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <p className="font-label text-secondary font-bold tracking-[0.2em] uppercase mb-4">Stay Updated</p>
          <h2 className="font-headline text-4xl md:text-5xl text-primary mb-4">Latest News & Events</h2>
          <p className="text-on-surface-variant text-lg">Discover what's happening across our campuses, from academic achievements to community gatherings.</p>
        </div>
        <button className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors group whitespace-nowrap">
          View All Updates
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Featured News */}
        <div className="lg:col-span-2 group cursor-pointer">
          <div className="relative rounded-3xl overflow-hidden aspect-video mb-6">
            <img 
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1232&q=80" 
              alt="Graduation Ceremony" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 left-6 bg-white px-4 py-2 rounded-full text-sm font-bold text-primary">
              Campus News
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-on-surface-variant mb-3">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Oct 24, 2024</span>
            <span>•</span>
            <span>5 min read</span>
          </div>
          <h3 className="font-headline text-3xl text-primary mb-3 group-hover:text-secondary transition-colors">Bandos Panha Celebrates 25th Annual Graduation Ceremony</h3>
          <p className="text-on-surface-variant line-clamp-2">Over 500 students from our diverse programs received their diplomas in a grand ceremony attended by distinguished guests and proud families.</p>
        </div>

        {/* Events List */}
        <div className="flex flex-col gap-6">
          <h3 className="font-headline text-2xl text-primary border-b border-outline-variant/30 pb-4">Upcoming Events</h3>
          
          <EventItem 
            day="12" month="Nov" 
            title="Open House & Campus Tour" 
            category="Admissions"
            time="09:00 AM - 12:00 PM"
          />
          <EventItem 
            day="18" month="Nov" 
            title="Science & Innovation Fair" 
            category="Academic"
            time="08:00 AM - 04:00 PM"
          />
          <EventItem 
            day="25" month="Nov" 
            title="Parent-Teacher Conference" 
            category="Community"
            time="01:00 PM - 05:00 PM"
          />
          <EventItem 
            day="05" month="Dec" 
            title="Annual Sports Day" 
            category="Student Life"
            time="07:00 AM - 03:00 PM"
          />
        </div>
      </div>
    </section>
  );
}

function EventItem({ day, month, title, category, time }: { day: string, month: string, title: string, category: string, time: string }) {
  return (
    <div className="flex gap-6 group cursor-pointer p-4 rounded-2xl hover:bg-surface-container-low transition-colors -mx-4">
      <div className="flex flex-col items-center justify-center bg-primary/5 rounded-xl min-w-[4rem] h-[4rem] text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="font-headline text-2xl leading-none">{day}</span>
        <span className="text-xs font-bold uppercase tracking-wider">{month}</span>
      </div>
      <div>
        <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">{category}</span>
        <h4 className="font-headline text-lg text-primary mb-1 group-hover:text-secondary transition-colors">{title}</h4>
        <p className="text-sm text-on-surface-variant">{time}</p>
      </div>
    </div>
  );
}
