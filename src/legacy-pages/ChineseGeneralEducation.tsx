'use client';

import { motion } from 'motion/react';
import { 
  Download, 
  Globe, 
  Handshake, 
  Languages, 
  Palmtree, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Brush,
  BookOpen,
  Briefcase,
  History,
  ShieldCheck,
  Users,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

const curriculumAreas = [
  {
    title: 'Calligraphy',
    description: 'Developing mindfulness, precision, and artistic appreciation through the stroke of the brush.',
    icon: <Brush className="w-6 h-6" />,
  },
  {
    title: 'Mandarin Literature',
    description: 'Connecting with classic and contemporary works that define literary tradition.',
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: 'Business Communication',
    description: 'Equipping students with professional terminology and commercial context.',
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    title: 'Asian History',
    description: 'Analyzing the historical narratives that have shaped modern geopolitics and culture.',
    icon: <History className="w-6 h-6" />,
  },
];

const progressionStages = [
  {
    number: 1,
    title: 'Preschool',
    description: 'Linguistic play and sensory immersion. Building the foundational phonetic awareness (Pinyin) through music and games.',
    active: false
  },
  {
    number: 2,
    title: 'Primary',
    description: 'Core literacy development. Focus on character recognition, sentence structure, and basic calligraphy.',
    active: true
  },
  {
    number: 3,
    title: 'Secondary',
    description: 'Advanced composition and specialized subjects. Preparing for global commerce and higher education benchmarks.',
    active: true
  }
];

const galleryImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAsGQtkYyUkJ6cepM8hk_iQUwOBoGSE92ylcVUBierPLgiwQErvlAOW2HPI-3nVOMttQmNxo5zxEseqq-A3R_fRB8TPx2Dp6FYi2LB1v_nSV-2TwXHP4oS6fYh35FyTHLl8dQ2_Cy183tLRnppvuuy9ujGHE-nkyLb6scWW9ifo6WgvsiJIDfTpeOXn3EPxwvTELu7Gn7sXInmIQHYZ79aAjXq7VJViSwnyK1fpTyH7LJxBFWTUpr2iSek5N0oCwuucywb_EDv5aHk',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBtC-cpQWomgDmiKFSd_GyFaCr2uSttOx4wJIuPdYWQb31a1bVIhY46xQKO5egVEcQBssQ4dRmZ1F5m9INgF_wB4_R8HdCoc5z61Wcdg40aIAAcdPhBKMo_-5buBGl0GD7_ny0eT4bZ8vQR9NHYMqBuorrATJU7izamfnokqpLWFtt7RHJzzJeaOv2_BO0fiRm4D8NZCFlxK4GIfjZHLTYu9zyt9_iBIXhb4_zAwYZ09GmkTyM5pb9gC-m1G8Jj_OwVu2zsasTb6rc',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAGDZE8ANZGg3h_QsDBl1MBalpR_AbSSXvblr0vnyiY65bP3y_OR72GIE51NZXFiLO4ZT9s-jGnBriaNYJRRgtsn9-rkpsdrZxOAeWc61tuXEzeaXRwgi6E99i5Ru_slBsLNhL0OzO9T6IL7BHrdRLLIPkt7OYqmxnMXRN2bckYf0h0cw5Odjea9kVIcZwmevFhzmuGOITFxTdqqidCtYzNBzy9VTIk-2irQnNKerdwr2oKJ-yxfktcWuZYZ-3jHU4yDpHn7vgFVRQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCFdHDDwIn5LgPSLJ6X6feQ2j6q7l-n8bMH9_ws9K3wKz5CM2NIyqLvDvS3Zbax-Z-bhXOdT26edeVWbBuXvhOZF6DCCjfnRBJOnSqpZ0N1KIsZa6pznrKTsV4PcMI3mKaHmHI0rXVz8LcI_ZhNMm6AT9aPF3Ub12pHkNxfUxZBWBstJu16A4Z-M4htpXLvFIfFzTErAsY1Pipz6SV0SxSuDadLktmYJMaR1tzv_NOXGn0FkiDzUM80PmqEQtcmbc6M-6z0gTciHR8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBH6I_4go8GDma1ZHjC3XfT6yJDB_QsIofwxNokzajLYtunzCE9_M_JSWl-0-WyyF4RO1Eckk7lXilJm-iw6bgeNyzV5vM0icNXXV-bzdc4oFdAFYZL2ZrqNe89As3ykidxeNc0bvff1AX1dFhncZDmvUNAv2f-I9LMNyCPeSl7RjaPy2IdBvQPnZOctKWxHCcnVTSQgpqwz6EMgFLGLgubUeCSM5pqFz_VOT8kJ2AQpbLytHjz18DqN1qJ3p1CXA2LLudlAUOs8HA'
];

export function ChineseGeneralEducation() {
  return (
    <main className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Students studying in a modern classroom" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhjYloCLv6MzBC8_mqKVyIRicx52n54zKw5mDgvUcue0WvhJvZYmKP8R_j2YOxx8Z158VtVCDtpCqJDTSispS4rG-DXL_vlCyasMs3eq2ftjhiywSXj4UQksrV70jam1zdOCy9yy_2Pk_6GAWPtAMswHuDPmX0OHSuNy8V7xYLcIJj1rBpX3zaW4gqh--ldW0eKkWB7ug7pG7VL0g0ZUQ5b7enaAlrYV4TZlIav9s3sxehP5OlTB2Uc4pA0fCGeYABAXiBHaVjIW4"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/60 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-8 lg:px-12 w-full">
          <div className="max-w-2xl text-white">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-widest mb-6"
            >
              Academic Excellence
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-headline font-bold mb-6 leading-tight"
            >
              Chinese General Education Program
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90 font-light leading-relaxed mb-8 max-w-xl"
            >
              Empowering students with multilingual proficiency and a gateway to future opportunities in the regional economy.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg">
                Download Brochure <Download className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-headline font-bold text-primary leading-tight">A Legacy of Wisdom, A Future of Opportunity</h2>
                <p className="text-lg text-on-surface-variant leading-relaxed">
                  Our Chinese General Education Program is a meticulously structured, future-ready pathway integrated within Bandos Panha's prestigious 9-campus network. We bridge centuries of cultural heritage with contemporary academic rigour.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                  <span className="text-5xl font-headline font-bold text-primary block mb-2">9+</span>
                  <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Modern Campuses</span>
                </div>
                <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                  <span className="text-5xl font-headline font-bold text-primary block mb-2">100%</span>
                  <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Immersive Learning</span>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                <img 
                  alt="Student portrait" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDns1GxVLY4N9LhivxLTbAPutMpiYj1kOIYmxn3_n7KnE-bbHnTAwMhz6Dyo4dWg0yPdCTACxIIm37bjZVLTWIayU4lmp8LfTp9BVp5CQS4pyVTVjImMVvlIpSoRq8VUFN74RjWJqcfR-_SCJb_6lF2RFc3CA5EvtJkbNS0AuzVnX5PypU5TsSkKCDJnE9I0tGlOEdjtDLb9icc8J1Z2CiI8AhYatC0IfXYz8tpO-BxQ5sRRSefbc41XTodWAY9SLVPiMncgaarRXI"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl hidden md:block max-w-xs border border-outline-variant/10"
              >
                <p className="text-primary italic font-headline text-lg leading-snug">"Preparing students for the next century of Asian leadership."</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Program Matters */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-headline font-bold text-primary">Why This Program Matters</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Cultivating a generation that moves seamlessly between borders and cultures.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
            <div className="md:col-span-2 bg-primary p-12 rounded-3xl flex flex-col justify-end text-white relative overflow-hidden group">
              <div className="relative z-10">
                <Languages className="text-secondary-container w-12 h-12 mb-6" />
                <h3 className="text-3xl font-headline font-bold mb-4">Regional Economic Integration</h3>
                <p className="text-white/80 max-w-md text-lg leading-relaxed">Positioning students at the heart of the world's fastest-growing economic corridor through linguistic fluency and cultural literacy.</p>
              </div>
              <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700"></div>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-outline-variant/20 flex flex-col justify-center shadow-sm group hover:shadow-md transition-shadow">
              <Handshake className="text-primary w-10 h-10 mb-6" />
              <h3 className="text-xl font-headline font-bold text-primary mb-3">Commerce Communication</h3>
              <p className="text-on-surface-variant leading-relaxed">Mastering the high-level etiquette and technical language required for global trade and negotiation.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-outline-variant/20 flex flex-col justify-center shadow-sm group hover:shadow-md transition-shadow">
              <Palmtree className="text-primary w-10 h-10 mb-6" />
              <h3 className="text-xl font-headline font-bold text-primary mb-3">Cultural Immersion</h3>
              <p className="text-on-surface-variant leading-relaxed">Beyond vocabulary, we teach the values, philosophy, and history that shape the Asian mindset.</p>
            </div>
            <div className="md:col-span-2 bg-emerald-900/5 p-12 rounded-3xl flex flex-col justify-center overflow-hidden relative group border border-emerald-900/10">
              <div className="relative z-10">
                <h3 className="text-3xl font-headline font-bold text-primary mb-4">Global Readiness</h3>
                <p className="text-on-surface-variant max-w-md text-lg leading-relaxed">Our graduates don't just speak Mandarin; they understand the global landscape they are destined to lead.</p>
              </div>
              <Globe className="absolute -right-8 -bottom-8 text-emerald-900/5 w-64 h-64 leading-none select-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Learning Areas */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl font-headline font-bold text-primary mb-4">Curriculum & Learning Areas</h2>
              <p className="text-on-surface-variant text-lg">A holistic academic framework designed to challenge and inspire at every stage of development.</p>
            </div>
            <div className="flex gap-4">
              <button className="p-3 rounded-full border border-outline-variant hover:bg-primary hover:text-white transition-all duration-300">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full border border-outline-variant hover:bg-primary hover:text-white transition-all duration-300">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {curriculumAreas.map((area, idx) => (
              <div key={idx} className="bg-white p-10 rounded-2xl shadow-sm border border-transparent hover:border-secondary-container hover:shadow-md transition-all group">
                <div className="w-14 h-14 bg-secondary-container/10 rounded-xl flex items-center justify-center mb-8 text-secondary">
                  {area.icon}
                </div>
                <h4 className="text-xl font-headline font-bold text-primary mb-4">{area.title}</h4>
                <p className="text-on-surface-variant leading-relaxed mb-8">{area.description}</p>
                <Link href="#" className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section className="py-24 bg-surface-container-highest">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12 grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-headline font-bold text-primary leading-tight">Learning Approach</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                We utilize an immersive, student-centered methodology that builds confidence and natural fluency. Rather than rote memorization, we focus on interactive inquiry and practical application.
              </p>
            </div>
            <ul className="space-y-8">
              {[
                { title: 'Holistic Growth', desc: 'Focusing on emotional intelligence alongside academic success.' },
                { title: 'Critical Thinking', desc: 'Encouraging students to analyze and question from multiple perspectives.' },
                { title: 'Global Readiness', desc: 'Certifications and standards recognized by international institutions.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-5">
                  <div className="mt-1 bg-primary text-white rounded-full p-1 shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-headline font-bold text-on-surface text-xl mb-1">{item.title}</h5>
                    <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-2 rounded-3xl shadow-2xl overflow-hidden">
            <img 
              alt="Interactive learning" 
              className="w-full h-full object-cover rounded-2xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3dSMAL5Fu3A_anaZx7WUCsc13lqtL_l5a4QupLLRWicGAQj3VAc1guZMCSh1u3Ou_74C1NFplNGagDbl_QUw4tZZRQJiCYhXHr0yId8LMaX1JWxBzsvBnSiKTDHOysYLcnQG5olnqd6YTLwU4jFDllR0n3N8r3tH0qn3-ws6RIXDuC0MT627Aj1U0XLSynXlbz8cO7--Y-lQpO8xqcfVCkDojdfv0NbQpD71YTlPxnAeF4y_Qae5Hdrs21U5VvUhochxCOGi8q3c"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Academic Progression */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12">
          <h2 className="text-4xl font-headline font-bold text-primary text-center mb-24">Academic Progression</h2>
          <div className="relative flex flex-col md:flex-row gap-12">
            <div className="absolute top-0 bottom-0 left-6 md:left-0 md:right-0 md:h-[2px] bg-outline-variant/30 md:top-8 -z-10"></div>
            {progressionStages.map((stage) => (
              <div key={stage.number} className="flex-1 space-y-8">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center font-headline font-bold text-2xl relative z-10 mx-auto md:mx-0 shadow-lg transition-colors duration-500 ${stage.number === 1 ? 'bg-secondary text-on-secondary' : 'bg-primary text-on-primary'}`}>
                  {stage.number}
                </div>
                <div className="bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-all">
                  <h4 className="text-2xl font-headline font-bold text-primary mb-4">{stage.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed text-lg">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 text-center">
            <div className="space-y-8">
              <div className="mx-auto w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                <ShieldCheck className="w-12 h-12 text-secondary-container" />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-headline font-bold">Expert Faculty</h3>
                <p className="text-white/70 text-lg font-light leading-relaxed">Our educators are native-level speakers with international teaching certifications and deep cultural expertise.</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="mx-auto w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                <Users className="w-12 h-12 text-secondary-container" />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-headline font-bold">Multilingual Advantage</h3>
                <p className="text-white/70 text-lg font-light leading-relaxed">Students achieve mastery in Mandarin while maintaining excellence in their Khmer and English curricula.</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="mx-auto w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-12 h-12 text-secondary-container" />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-headline font-bold">Global Readiness</h3>
                <p className="text-white/70 text-lg font-light leading-relaxed">Preparing students to navigate the complexities of a multi-polar world with confidence and grace.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Life at Bandos Panha */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12">
          <h2 className="text-4xl font-headline font-bold text-primary text-center mb-16">Life at Bandos Panha</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="overflow-hidden rounded-3xl bg-surface-container shadow-sm group">
                <img 
                  alt={`Gallery ${idx}`} 
                  className="w-full h-auto hover:scale-105 transition-all duration-700" 
                  src={img}
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Programs Navigation */}
      <section className="py-16 bg-surface-container-low border-y border-outline-variant/10">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12 flex flex-col md:flex-row justify-center items-center gap-12">
          <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Explore More</span>
          <div className="flex flex-wrap justify-center gap-12">
            <Link href="/programs/khmer-general-education" className="group flex items-center gap-3 text-primary font-bold text-lg hover:text-secondary transition-colors">
              Khmer General Education <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/programs/english-general-education" className="group flex items-center gap-3 text-primary font-bold text-lg hover:text-secondary transition-colors">
              English General Education <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
