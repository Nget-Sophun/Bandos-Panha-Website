'use client';

import { motion } from 'motion/react';
import { 
  Megaphone, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  CalendarDays,
  Calendar as CalendarIcon,
  Circle,
  ArrowRight,
  Clock,
  MapPin
} from 'lucide-react';

const calendarEvents = [
  { day: 6, title: 'Science Fair Day 1', type: 'academic' },
  { day: 7, title: 'Science Fair Day 2', type: 'academic' },
  { day: 11, title: 'Water Festival Hol.', type: 'holiday', isMain: true },
  { day: 12, title: 'Water Festival Hol.', type: 'holiday' },
  { day: 13, title: 'Water Festival Hol.', type: 'holiday' },
  { day: 15, title: 'Early Dismissal', type: 'urgent' },
];

const academicPeriods = [
  {
    semester: 'Semester 1',
    title: 'Foundational Term',
    date: 'Aug 26, 2024 — Dec 20, 2024',
    milestones: [
      { label: 'Mid-Term Assessment', date: 'Oct 14-18' },
      { label: 'Winter Recess', date: 'Dec 21 - Jan 5' },
    ]
  },
  {
    semester: 'Semester 2',
    title: 'Expansion Term',
    date: 'Jan 6, 2025 — June 13, 2025',
    milestones: [
      { label: 'Mid-Term Assessment', date: 'Mar 10-14' },
      { label: 'Final Examinations', date: 'June 2-10' },
    ]
  }
];

const upcomingHolidays = [
  { month: 'NOV', day: '11', title: 'Water Festival', desc: '3 Day Public Holiday observed nationwide.' },
  { month: 'DEC', day: '25', title: 'Christmas Day', desc: 'International Holiday - Campus Closed.' },
  { month: 'JAN', day: '01', title: "New Year's Day", desc: 'Campus closed for administrative staff.' },
];

const admissionTimeline = [
  { title: 'Application Opens', date: 'January 15, 2025', desc: 'Online portal accepts new registrations for Grade 1 through Grade 10.', active: true },
  { title: 'Open House & Campus Tour', date: 'February 22, 2025', active: false },
  { title: 'Placement Assessments', date: 'March 15-20, 2025', active: false },
];

const schoolEvents = [
  {
    category: 'Culture',
    title: 'Panha Cultural Festival',
    desc: 'Celebrating our diversity through dance, food, and traditional art showcases.',
    date: 'Dec 05, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6bhiEKXMIzyxyVuAvZVrtnlgKmOp5RjUlqSXHDMphQ4RqUqnL8nCpRi_QAjB2SW-AQkccyGiVQsy_lOSbxDmCzhWWLBk3RmKaqKXfSF4RBe-Yck7VNJQQsh_LkMJNWuliJGZ_ZYD0Sk9v3pNdtjvWM4jwXiFGcwMRg5PalqCPsfNRGypmrwSPsAqoIkBXeAyXIISbgh6gj1am0kt1ZWb5J6kxpeUDg7BQhvT8dbup3BZi95SqebTEwzPeZ4cq7_i9bJyEwBELvy4'
  },
  {
    category: 'Innovation',
    title: 'STEM Competition Finals',
    desc: 'Annual showcase of student ingenuity in robotics, engineering, and digital art.',
    date: 'Jan 12, 2025',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyfaU8tIARiV1rQxrKG4jp64PjiAY07OisYGHJ1vfTgda0s6iu9CJpo86yJD4dgPKNLUAKW5zUU-U06vDfS9MCzADIb3UFgeKfQh9YQHdFQcnzV8mjSPTLqEvBMF-m88JPiBqVJ78r-Ai6MGyUAGHRG0iWJlMALCOVtdmQjtW22oKSQtfhWPC9IzNebTlCFlJWzsF8mPkJva3aAOoYf3do1IpgAI8Y_FE3ZtjQ2tUSrEWajmSfzWkH8jWxOUVQy3Dg_zum8J6Rrcc'
  }
];

export function SchoolCalendar() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <header className="relative bg-surface py-24 px-8 lg:px-24 border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase"
            >
              Academic Year 2024-2025
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-headline font-bold text-primary leading-tight"
            >
              School Calendar
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-on-surface-variant max-w-xl leading-relaxed"
            >
              Navigate the path to excellence. Stay informed about key dates, holidays, and academic milestones that define our scholarly journey.
            </motion.p>
          </div>
          <div className="flex-1 w-full max-w-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-10 rounded-[32px] shadow-2xl border border-outline-variant/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="flex items-start gap-5 mb-8 relative z-10">
                <div className="bg-secondary-container/20 p-3 rounded-2xl">
                  <Megaphone className="text-secondary w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-xl text-primary">Important Notice</h3>
                  <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">Early Dismissal on Friday, Nov 15th for Faculty Professional Development at 12:30 PM.</p>
                </div>
              </div>
              <div className="h-px bg-outline-variant/20 mb-8"></div>
              <a href="#" className="flex items-center gap-3 text-sm font-bold text-primary hover:text-secondary transition-colors group">
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                <span>Download Annual PDF</span>
              </a>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Intro Section */}
      <section className="bg-surface-container-low py-24 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl relative group">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh8h49N3sJRT-kXoLf7m8HBcF3os4PzebN1q2L4-HY1vi1p8uVNtzIBDggexCjkeclu-doJZ8YSPVQpibWZMoPoYuw9se3k3z9ePsm_wcrtKa9O52rUmdLW82KmuwITwi4lM1pDpZLDOi-4ndLX-Hsj2ATd9b5t0GXp1NAsuGj86OocK172evl6QwU7PCjTv-Ryt0uv5vMPN_br6bRYKRc55kBt21RgeSVr37MQerlg2ZSbN_6Sa8s75PNglX5dcx-BYQgPxPCXx8"
              alt="School Library"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-headline font-bold text-primary italic">The Foundation of Success</h2>
            <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
              <p>
                Consistency and preparation are the hallmarks of our academic philosophy. Our school calendar serves as a strategic roadmap for students and parents alike, ensuring that every cultural celebration, academic assessment, and rest period is integrated seamlessly into your family's schedule.
              </p>
              <p>
                By staying informed, you contribute to a harmonious learning environment where every student has the space to thrive and every accomplishment is shared by the entire Bandos Panha community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="bg-surface py-24 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-5xl font-headline font-bold text-primary italic">November 2024</h2>
              <p className="text-on-surface-variant mt-3 text-lg font-medium">Current Month View</p>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex bg-surface-container-high p-1.5 rounded-2xl shadow-inner">
                <button className="px-8 py-2.5 bg-white rounded-xl shadow-md font-bold text-sm text-primary">Grid</button>
                <button className="px-8 py-2.5 text-on-surface-variant font-bold text-sm hover:text-primary transition-colors">List</button>
              </div>
              <div className="flex gap-3">
                <button className="p-3 rounded-2xl bg-surface-container-low hover:bg-primary hover:text-white transition-all shadow-sm">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button className="p-3 rounded-2xl bg-surface-container-low hover:bg-primary hover:text-white transition-all shadow-sm">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-outline-variant/10">
            <div className="grid grid-cols-7 bg-surface-container-low/50 border-b border-outline-variant/10">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-6 text-center font-bold text-xs text-on-surface-variant uppercase tracking-[0.2em]">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 auto-rows-[160px]">
              {/* Previous month days */}
              {[27, 28, 29, 30, 31].map(d => (
                <div key={d} className="p-6 border-r border-b border-outline-variant/10 bg-surface-container-low/20 text-on-surface-variant/30 font-medium">{d}</div>
              ))}
              {/* Current month days */}
              {Array.from({ length: 23 }, (_, i) => i + 1).map(day => {
                const event = calendarEvents.find(e => e.day === day);
                return (
                  <div 
                    key={day} 
                    className={`p-6 border-r border-b border-outline-variant/10 font-bold transition-all hover:bg-surface-container-low/30 relative group ${event?.isMain ? 'bg-secondary-container/5 ring-2 ring-inset ring-secondary-container/30' : ''}`}
                  >
                    <span className={`text-lg ${event?.type === 'urgent' ? 'text-error' : 'text-primary'}`}>{day}</span>
                    {event && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-3 text-[10px] p-2 rounded-lg font-bold leading-tight shadow-sm ${
                          event.type === 'academic' ? 'bg-primary/10 text-primary border border-primary/20' :
                          event.type === 'holiday' ? 'bg-secondary-container text-on-secondary-container' :
                          'bg-error-container text-on-error-container border border-error/20'
                        }`}
                      >
                        {event.title}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend & Sync */}
          <div className="mt-12 flex flex-col lg:flex-row justify-between items-center gap-10 bg-surface-container-low/50 p-10 rounded-[32px] border border-outline-variant/10">
            <div className="flex flex-wrap justify-center gap-10">
              <div className="flex items-center gap-3">
                <Circle className="w-3 h-3 fill-primary text-primary" />
                <span className="text-sm font-bold text-primary uppercase tracking-widest">Academic</span>
              </div>
              <div className="flex items-center gap-3">
                <Circle className="w-3 h-3 fill-secondary-container text-secondary-container" />
                <span className="text-sm font-bold text-primary uppercase tracking-widest">Holiday</span>
              </div>
              <div className="flex items-center gap-3">
                <Circle className="w-3 h-3 fill-error text-error" />
                <span className="text-sm font-bold text-primary uppercase tracking-widest">Urgent</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 bg-white px-8 py-3.5 rounded-2xl border border-outline-variant/20 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                <CalendarIcon className="w-5 h-5" /> Sync Google Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Periods & Holidays */}
      <section className="bg-surface-container-low py-24 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Academic Periods */}
            <div className="lg:col-span-2 space-y-12">
              <h2 className="text-4xl font-headline font-bold text-primary italic">Academic Periods</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {academicPeriods.map((period, idx) => (
                  <div key={idx} className="bg-white p-10 rounded-[32px] shadow-xl border border-outline-variant/10 group hover:-translate-y-2 transition-all duration-500">
                    <span className="text-xs font-bold text-secondary uppercase tracking-[0.2em]">{period.semester}</span>
                    <h3 className="text-2xl font-headline font-bold text-primary mt-4 italic">{period.title}</h3>
                    <p className="text-on-surface-variant mt-3 text-sm font-medium">{period.date}</p>
                    <div className="h-px bg-outline-variant/10 my-8"></div>
                    <ul className="space-y-5">
                      {period.milestones.map((m, midx) => (
                        <li key={midx} className="flex justify-between items-center text-sm">
                          <span className="text-on-surface-variant font-medium">{m.label}</span>
                          <span className="font-bold text-primary bg-surface-container-low px-3 py-1 rounded-lg">{m.date}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Holiday Sidebar */}
            <div className="bg-primary text-white p-12 rounded-[40px] flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-headline font-bold mb-12 italic">Upcoming Holidays</h2>
                <div className="space-y-10">
                  {upcomingHolidays.map((holiday, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 flex flex-col items-center justify-center font-bold text-[10px] shrink-0 border border-white/20 group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-colors duration-500">
                        <span className="opacity-70 uppercase tracking-widest">{holiday.month}</span>
                        <span className="text-xl font-headline">{holiday.day}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg leading-tight">{holiday.title}</h4>
                        <p className="text-xs text-emerald-100/70 mt-2 leading-relaxed">{holiday.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-12 relative z-10">
                <button className="w-full py-4 bg-secondary-container text-on-secondary-container font-bold rounded-2xl hover:scale-105 transition-all shadow-lg">
                  View All Holidays
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Timeline & Events */}
      <section className="bg-surface py-24 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
          {/* Admissions Timeline */}
          <div className="space-y-16">
            <div>
              <h2 className="text-4xl font-headline font-bold text-primary italic">Prospective Families</h2>
              <p className="text-on-surface-variant mt-4 text-lg">Enrolment cycle and admission milestones.</p>
            </div>
            <div className="relative pl-10 border-l-2 border-outline-variant/20 space-y-16">
              {admissionTimeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className={`absolute -left-[51px] top-0 w-5 h-5 rounded-full border-4 border-surface ring-4 ring-background transition-colors duration-500 ${item.active ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
                  <h4 className="font-headline font-bold text-2xl text-primary">{item.title}</h4>
                  <p className="text-sm font-bold text-secondary mt-2 uppercase tracking-widest">{item.date}</p>
                  {item.desc && <p className="mt-4 text-on-surface-variant leading-relaxed">{item.desc}</p>}
                </div>
              ))}
            </div>
            <button className="bg-primary text-white px-12 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105 transition-all flex items-center gap-3">
              Apply for 2025 <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Event Cards */}
          <div className="space-y-16">
            <h2 className="text-4xl font-headline font-bold text-primary italic">School Life & Events</h2>
            <div className="space-y-10">
              {schoolEvents.map((event, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-8 group cursor-pointer bg-surface-container-low/30 p-6 rounded-[32px] hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-outline-variant/10">
                  <div className="w-full sm:w-40 h-40 rounded-2xl overflow-hidden shrink-0 shadow-lg">
                    <img 
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em] mb-2">{event.category}</span>
                    <h4 className="text-2xl font-headline font-bold text-primary group-hover:text-secondary transition-colors italic">{event.title}</h4>
                    <p className="text-on-surface-variant mt-3 leading-relaxed line-clamp-2">{event.desc}</p>
                    <div className="mt-5 flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                      <CalendarIcon className="w-4 h-4 text-secondary" /> {event.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
