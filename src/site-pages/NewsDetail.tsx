'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  Calendar, 
  Share2, 
  Bookmark, 
  Quote, 
  ArrowRight, 
  FileText,
  MapPin,
  User
} from 'lucide-react';

const relatedNews = [
  {
    category: 'Campus Life',
    title: 'New Arts Center Opens at Chbar Ampov',
    desc: 'The latest addition to our campus provides state-of-the-art facilities for theater, music, and visual arts.',
    date: 'Oct 12, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp7Umtw6YM2q7xgOSSNC8XCOY5pUYGI-cGOIFtnjjYgODRFG2aBuyp5G1ArywcFchU2kbIEb9ud_HLpUhC2weQ04Zut8UWldmnfOYYAy5nPEL9EteXAGZjEs4WETP5YLAT2CQsiLzdE84c-vFeP6fsBCn2yifqyLD505vCIrmpKeQEb18RwankXUfDpawhCeE2tigOty1Zic9KesLDegyzd-fUXAsU4MGtJXqxeVPCwa8LQccEgb8w_KuH87Y7BUmBHxNgSxY7zR4'
  },
  {
    category: 'Academic',
    title: 'Annual Literacy Month Launches',
    desc: 'Our commitment to trilingual literacy continues with a month-long celebration of literature and language.',
    date: 'Oct 08, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDMChs89sHkXASydu85ytaSD74BHSiSEsUq89MVnb3gki77I3-E78jQeBYaoGW3bq07-ScDisg9rdoPJf5VujZlOo9xb6E7KUw3YAnx1JgxDuprDVsHo_bHuY7Q34P_hvhw__wVORl6mYKjbM6qeVyo5NoUR89SipXt90j3aDtdUQSP2Bk1DuNmOHjFhOxYn0veJJrc7cwjoboqdjqONQoGOJ9275fLqqeHQ4eEbIpV02M_s4OKVRvLhUv_ADyIDYmu28ShX_SYgQ'
  },
  {
    category: 'Sports',
    title: 'Panthers Secure Regional Football Title',
    desc: 'A triumphant win for our varsity football team after an undefeated season in the regional league.',
    date: 'Oct 05, 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASDqMKBMkGq3CR50ltYQSHicXL9HW0NyUwDREz13MpI1-CmC2H83JXZePlkCaET_ORdiYjDzKC-Z9SlJU_rivXBlmp_35Pv_Pg8MSfbH9lv17ctzcw42n0NBy2rubp5-LKL-u1mLsHSMpIt4LCdAtKhHrCFqq21G1R7areDcPSEZikXbKbAM0724x9bBqFN3zHyry5EgAfak9IybBrQ_v4xZJFlK2L2hOzUsza3ydq1RNJ1JkM_RWJKVGeyWCdFPYbTtwQ3Oa8kQE'
  }
];

export function NewsDetail() {
  return (
    <main className="w-full">
      {/* Article Header */}
      <header className="bg-surface-container-low pt-16 sm:pt-24 pb-14 sm:pb-20 px-5 sm:px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-on-surface-variant text-sm mb-10">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/news-and-events" className="hover:text-primary transition-colors">News & Events</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-bold">News Detail</span>
          </nav>
          
          <div className="max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-6xl font-headline font-bold text-primary leading-tight mb-6 sm:mb-8 italic"
            >
              Bandos Panha Students Excel in International STEM Competition
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 text-on-surface-variant font-bold text-sm uppercase tracking-widest"
            >
              <Calendar className="w-5 h-5 text-secondary" />
              <span>October 15, 2024</span>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 -mt-12 sm:-mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl sm:rounded-[40px] overflow-hidden shadow-2xl aspect-[21/9]"
        >
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQQpNGYP9MpqhXlTPQdSFjTYI10qo3XXvW3PWauiC8_RAuNAAjxRgwzUTXbAIVd-h4XZsAnbGBDpIw8KPx9AoaMDsDajVRK8uPa5yDLKCOFCjJYF_WF73L7Of4QlVgFYGNXXc_F4ceWUBrQZFU2YT4BUPXLxk3DQxWMKhgRxtxWbAs2xGR2hXqnnDP74UOSariDwLtn51tuYnxnppcTz-Rt81vBS6u6NRiHVK_ClYzXNCeqpdXxT8bv6rxYNio9e8Zgp5FMvv2Nsw"
            alt="Students with medals"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Article Body */}
          <div className="lg:col-span-8">
            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between border-b border-outline-variant/20 pb-8 sm:pb-10 mb-10 sm:mb-12 gap-6">
              <div className="flex gap-8 sm:gap-12">
                <div>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-[0.2em] mb-2">Author</p>
                  <div className="flex items-center gap-2 font-bold text-primary">
                    <User className="w-4 h-4 text-secondary" />
                    <span>Academic Department</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-[0.2em] mb-2">Campus</p>
                  <div className="flex items-center gap-2 font-bold text-primary">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>Chbar Ampov</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mr-2">Share</span>
                <button className="p-3 rounded-2xl bg-surface-container-low hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-2xl bg-surface-container-low hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Editorial Content */}
            <article className="prose prose-lg max-w-none text-on-surface font-body leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-headline font-bold mb-8 text-primary italic">Global Recognition for Local Innovation</h2>
              <p className="mb-8 text-xl text-on-surface-variant leading-relaxed">
                The Bandos Panha student body continues to demonstrate its formidable intellectual capacity on the world stage. Last week, our delegation of young innovators returned from the International STEM Olympiad in Singapore, having secured some of the competition's highest honors.
              </p>
              <p className="mb-10 text-lg">
                Competing against elite institutions from across the globe, our students presented solutions focused on sustainable urban agriculture and AI-driven resource management. These projects, developed within the specialized laboratories at our Chbar Ampov campus, highlight the practical application of our rigorous curriculum.
              </p>

              {/* Pull Quote */}
              <div className="relative py-10 sm:py-16 px-6 sm:px-12 my-10 sm:my-12 bg-surface-container-low/50 rounded-3xl sm:rounded-[32px] border-l-8 border-secondary overflow-hidden">
                <Quote className="absolute top-6 left-6 text-secondary/10 w-24 h-24 -rotate-12" />
                <blockquote className="text-2xl sm:text-3xl font-headline italic text-primary relative z-10 leading-tight">
                  "The dedication of our students reflects our core commitment to multilingual and academic excellence."
                </blockquote>
              </div>

              <h3 className="text-2xl font-headline font-bold mb-6 text-primary italic">Preparation and Dedication</h3>
              <p className="mb-10 text-lg">
                Preparation for this event spanned over eight months, involving countless hours of research, prototyping, and refining presentations in English, Khmer, and Mandarin. This multilingual approach allowed our students to communicate their complex scientific concepts to a diverse panel of international judges with unprecedented clarity.
              </p>

              {/* Key Takeaways */}
              <div className="bg-primary/5 rounded-3xl sm:rounded-[32px] p-6 sm:p-10 border border-primary/10 mb-12 sm:mb-16">
                <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-xs mb-8">Key Takeaways</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
                  <div className="flex flex-col">
                    <span className="text-primary font-headline font-bold text-3xl italic mb-1">Singapore</span>
                    <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Location</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-primary font-headline font-bold text-3xl italic mb-1">12 Students</span>
                    <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Participants</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-primary font-headline font-bold text-3xl italic mb-1">3 Gold Medals</span>
                    <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Achievement</span>
                  </div>
                </div>
              </div>

              {/* Gallery */}
              <section className="mt-16">
                <h3 className="text-2xl font-headline font-bold mb-10 text-primary italic">Event Gallery</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                    <img className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9pn7OInMwU3KzE1A9Kd_LManvO3GG1ULYGENFlZ-eqWSJFoJy0b1b2asvf5V7K18G3ktkXBqjwjB8c8krImlPNJsCRe-f3NYgPaMttoSu5aw9BgCGa3RqM9h-CHQ1iiTSTCRVdd7TuUW16D9EqC5jOwaRC3BqLJ3eafNPisFpyulyp1DtIYaCjTUVw2Qlhb6s18lzzPgZvuIOIMnuWouK-lFjYtl4LCwouTzUV5mmNvODlpl_4rOOnyfHzUDEFbwsm0TmEXysH9A" alt="Gallery 1" referrerPolicy="no-referrer" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                    <img className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB_l3FPUes5smYpH9RK-Dc7ggmGov7h7zQon9-7yfHpTn6eaGI0quxiti2c5stdQFNWLG1qPE-5ynYzJdZmpOyyelWU5BvgwJa6lIbO1Z1iqAzWuf_S6DdgrLYgubbUQcyUiRCOPp2wXZKEMnoeMpymGTtudT5nr6BksB00K01vNAGWuZoZgc0JKkrc4Nmmny6hjpKPvbVqQas4KZixdqcpZgGBZ-CD32u1CpyVbWQGnvouEGzXBTU82z_Ax2OdCkj0b-pIEDlqRs" alt="Gallery 2" referrerPolicy="no-referrer" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                    <img className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtNUU1zhM6zKkaQdhM1XLOtkSTh8YQB9sgkFr74W1M1ZYhPQUcdIxfBv6NpZi-oFDbzYO5BSvk5uQkEqB0Q92Sz0FDudq7FHaY_IfVRpYMQJNPOpwpCXZGO6veELvwMNJeXzRNINEficnDIUvcrspAOsl_WPDf_kKx8PENJ0gmEwmtwe14BrA9Bvxwy3j69lui3NVrUI_xL83Co-IFu1AVV0Tbuf9JnVhTUeZd8vIueiP9dfhCEJ8Pw8aRrwg1QGZ-iG5OijEgf1s" alt="Gallery 3" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </section>
            </article>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8 lg:space-y-10">
            {/* Related Program */}
            <div className="bg-surface-container-low/50 p-6 sm:p-10 rounded-3xl sm:rounded-[32px] border border-outline-variant/10">
              <h4 className="text-primary font-headline font-bold text-2xl mb-8 italic">Related Program</h4>
              <div className="group cursor-pointer">
                <div className="h-48 w-full rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ_fDe3hPmkmSWz3DTKVbRXfehoBPc55z7_-FTSQxc64uI2paM3L1pDHSt7Y4zCFS-tGgS5pI8t0tSEZ5yHCKzNjTN9Js6j-1JXdpnO-6l8T4ejO7RlCs-9z92hWrOnJITPnkVtO6R5ObcAgBHAa1JXLLHwMqFFXahHKKCN4nKnyeRAWXltOqwlC_lbFqJoA3eCaTdIeNkM4LNVA_RuMoFG6ayE9bob6qdpFYsD-hdp0Qr76a45K1lh_XQO5Okb6C6uAWAeOr4JAk" 
                    alt="Science"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h5 className="font-bold text-xl text-primary mb-3 group-hover:text-secondary transition-colors">Science & Technology</h5>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">Explore our world-class STEM curriculum designed to foster critical thinking and innovation.</p>
                <Link href="/programs/english-general-education" className="inline-flex items-center text-secondary font-bold text-sm uppercase tracking-widest group-hover:gap-3 transition-all">
                  View Curriculum <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Downloadable */}
            <div className="bg-surface-container-low/50 p-6 sm:p-10 rounded-3xl sm:rounded-[32px] border border-outline-variant/10">
              <h4 className="text-primary font-headline font-bold text-2xl mb-8 italic">Downloadable</h4>
              <div className="flex items-center gap-5 p-5 bg-white rounded-2xl border border-outline-variant/10 hover:border-secondary transition-all cursor-pointer group shadow-sm">
                <div className="bg-error/10 p-3 rounded-xl text-error group-hover:bg-error group-hover:text-white transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-primary group-hover:text-secondary transition-colors">Event Report 2024</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">PDF • 4.2 MB</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* More Updates */}
      <section className="bg-surface-container-low/30 py-14 sm:py-24 px-5 sm:px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary italic">More Updates</h2>
              <p className="text-on-surface-variant mt-3 text-lg">Stay informed about our latest achievements and events.</p>
            </div>
            <Link href="/news-and-events" className="text-secondary font-bold hover:underline flex items-center gap-2 uppercase tracking-widest text-sm">
              All News <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
            {relatedNews.map((news, idx) => (
              <div key={idx} className="flex flex-col group cursor-pointer">
                <div className="h-52 sm:h-64 rounded-3xl overflow-hidden mb-6 shadow-lg">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    src={news.image} 
                    alt={news.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em] mb-3">{news.category}</span>
                <h3 className="font-headline font-bold text-xl mb-4 text-primary group-hover:text-secondary transition-colors italic leading-tight">{news.title}</h3>
                <p className="text-sm text-on-surface-variant mb-6 line-clamp-2 leading-relaxed">{news.desc}</p>
                <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{news.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-24">
        <div className="relative bg-primary rounded-[32px] sm:rounded-[48px] p-8 sm:p-16 lg:p-20 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            <div className="text-center lg:text-left max-w-2xl">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-white mb-6 italic">Ready to join our community?</h2>
              <p className="text-emerald-100/80 text-xl leading-relaxed font-light">Shape your future with Cambodia's leading multilingual academic institution. Enroll for the 2025 academic year today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
              <button className="w-full sm:w-auto bg-secondary-container text-on-secondary-container font-bold px-10 py-5 rounded-2xl hover:scale-105 transition-all text-lg shadow-xl whitespace-nowrap">
                Apply Now
              </button>
              <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold px-10 py-5 rounded-2xl hover:bg-white/20 transition-all text-lg whitespace-nowrap">
                Explore Programs
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
