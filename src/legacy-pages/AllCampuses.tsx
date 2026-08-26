'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { 
  MapPin, 
  Beaker, 
  BookOpen, 
  ChevronRight, 
  ArrowRight
} from 'lucide-react';

const campuses = [
  {
    id: 2,
    name: 'Campus 2 - Toul Kork',
    location: 'Phnom Penh',
    desc: 'Located in the heart of the educational district, providing easy access for families in central Phnom Penh.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALQ4eitGW4cYcZBdAOl3Zecpj3gHvhmFkHm-wPP_teDBC1cUtRcK3MiAccc_6NTmpPQvbVpjqWntaSyhw3A6VOpFWDbz0QPpqrtRuJWCvM9tIZK-mAJLLOJcGSlB8nZhla8Rf_1_XktBqGfsbw3mtYMo91jckcDOcxXb6I_T6MOaC6S33BmqPDs_J6YSg6IAuyEwyN92yxN_6m_mby_iTDMJ2Dv0aKiuZYRX4evsB1LmHR3hgHxsDzF_yOLTHULXmKrrec76a-ZIQ'
  },
  {
    id: 3,
    name: 'Campus 3 - Siem Reap Central',
    location: 'Siem Reap',
    desc: "Our Northern flagship campus blending modern education with Cambodia's cultural heritage.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeh7MiukguvdoFONZR7f4-GiD6dW7YNdPLfAob927oGaMOWnceji0xNHYkwvGX3_k37aRTFQwN3oeijoo0rB9p9cG66YAO08gCWsNt05CFdqiFuNinOocl-6LXTwU5H3aXSCNm5Z-CDhUOLtmA-AkUQtBCym_V3z4q7HO_Lu3UNl74t-P0qLEF3o0LF2Az5VvThMFHHuHHoUMWKKma4SDx53QvT1vMpJ_4HRtN82-1rjAZLD_qEd7teAeDK7p941MpWbjUHpJv8KQ'
  },
  {
    id: 4,
    name: 'Campus 4 - Boeung Keng Kang',
    location: 'Phnom Penh',
    desc: 'Focusing on early childhood and primary education in a boutique, high-security setting.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVuU4hy-2B7zkljeYJI11Hxbsr86RSwc0E_LvNa9gpJPyZgS5nqvXivL5jPCD2hfH0fTJm79c1PmH0uUtupGpG0utwOr36s2SFU4ej0x4mi4xs9zKKF2aYIyRTgZKRKrQAPQze_H4t5O6pH7pOgHgOYTcXn1a93YGZdeCSMRiJY4fwl-66IdOnxWKBkFPmkNpPsAHYRStt55545LAVmiAiedvljwWYN3siW0my4FWXRuxvTvx2-eoj8mUg-q3FNiJhp_6XMUjyP7E'
  },
  {
    id: 5,
    name: 'Campus 5 - Battambang Town',
    location: 'Battambang',
    desc: 'The leading provider of international standard education in Northwest Cambodia.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrnOzr9KWZnlD1qqvEzMYWUdgfZCmyNPvV6PE8yE_lqkCDcnZ5q5gRAMTIvJxu_iVnVK1ttqxD1FNHubafGET_udXWcMscjk9HjS1ffdcTobEuS7ACHfWxP3lfaIy_vKMo2fDN0mymvB3EwZlV71ugylrHFfNXe7C7CYmK4pE1VzVc8K521G8gDpzh8MKkDLYxqq1h7vpxHC4UH6ZYGLN5EwLYPsix7Fr1Md2QvM-e1OJhRhWqHKzU5DhqDrjQNuNqY6eB9oNswUA'
  },
  {
    id: 6,
    name: 'Campus 6 - Sen Sok',
    location: 'Phnom Penh',
    desc: 'Our newest facility featuring expansive outdoor sports complexes and aquatic centers.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAggMAtC4yK0nXW2DbaEC7Kgt3wnYI62u7m0pTrPQfgcWy7NiqfAf-UiDvIEgB9Ktk_UhaWSRuei48MHqZtmonzGwrplkONnN9ptsV7RZvMwYIkX-iMlZMsxm5EJXbW00lrkOCMHmDR9susXmbsZw03ZC1ZHJ0G0OflHJFlGy3KqbNwj_XjF1oMDSg3XLon21nu3eL9pOUyElaL8B-YIBvBZcnRFS7sHjw4M4G1jjIxJJE1Jm-kYmCNVpzcSG1dWakmKmwLV3HzUM'
  },
  {
    id: 7,
    name: 'Campus 7 - Russey Keo',
    location: 'Phnom Penh',
    desc: 'An eco-forward campus designed to foster environmental awareness among students.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpvwPBf9K_x-G_VpSnkA8Yjgv0twhNB6I7QFJhOzY3vpLTueARXd5CpFufUAN9nn9iCChxWQb69-YKqlUZpRancslBw8zrq0pE0_IfFRDaceQQltgbQ1s-Mt1ociGdTudI3BuZYeJfCbwYdjmxVeHNDTMxwSE1tucMbdVrFKcCHXebdqsksygMJVnRiGiK8vR4Eb1gXY5X_H01bgIPnAXSKiqLCr13enh0X2R50YHIsrSknvNRQCIenhMdXgw4leP3HUoJfxGnaWA'
  },
  {
    id: 8,
    name: 'Campus 8 - Steung Meanchey',
    location: 'Phnom Penh',
    desc: 'Dedicated to providing high-quality bilingual elementary education in a vibrant urban setting.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-g6H_qM4hI5oKzV9Rz4M_S6N-L5x-IuI4lqC-p9N5mI7u9_iI7M4uI5l6N_uI7L5M4uI5l6N_uI7L5M4uI5l6'
  },
  {
    id: 9,
    name: 'Campus 9 - Chroy Changvar',
    location: 'Phnom Penh',
    desc: 'Our riverside campus offering breathtaking views and a tranquil learning environment for secondary students.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-h7I_qM4hI5oKzV9Rz4M_S6N-L5x-IuI4lqC-p9N5mI7u9_iI7M4uI5l6N_uI7L5M4uI5l6N_uI7L5M4uI5l6'
  }
];

export function AllCampuses() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <header className="relative flex min-h-[600px] items-center justify-center overflow-hidden px-8 py-28 text-center">
        <div className="absolute inset-0 z-0">
          <img 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnGq7VKowht9rw2pOs-yFDXQezy0rMljss5rBjzwk-CrE2h81FD-kfuUEvuv7xK9hAcFboPSfFUIxAkWaPLCvO6Xffm3xfVVi4wOGYg9RmlZh8rPfPyoqip_C-dljfIr_nWTfYklrnjsjwjl3ZQg7DilNkkxmxIXXbCppT4APG9YUj6loBYzv4HoaHcVQ55XTKk1P83CFp2KX6rTg9mGjTXyydScgPgCjRrPrTw7ZAbzJQB0VPdEOq8BQrJ54U1yxnAuewGYscHfU"
            alt="Campus Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 font-headline text-5xl font-bold leading-tight text-white md:text-7xl"
          >
            Our Campuses
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/90"
          >
            Discover our 9 strategically located campuses across Cambodia dedicated to providing high-quality multilingual education. Each environment is curated to inspire academic excellence and personal growth.
          </motion.p>
        </div>
      </header>

      {/* Featured Campus */}
      <section className="py-24 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto bg-surface-container-low rounded-[48px] overflow-hidden flex flex-col lg:flex-row shadow-2xl border border-outline-variant/10">
          <div className="lg:w-1/2 h-[500px] lg:h-auto overflow-hidden relative group">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkXasLvwGuTht33jlKS4Rg_h4miJ3IllI4pVj3cuKGTpWF0x87RKl7IdsDVZRmzlxKAb-yClM7DPFMl3Nm94yrZgAoHGw7qvtQE6oSa3e0Qtgv_pSygqx9Fs_bpvN8nm48-vcvGQQQxjMQS8xJrgWVp6Labi_644W6fgX222X3sx5l2i8_ufRMRNRcs48lVGx0aJ8iOKCBM8wIA0lNG_myWD6BRf2CyPC-wDLnJwjoUvuWymOzZnWCLodqmnf5K0IKYRIkZZ3APK4"
              alt="Campus 1"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
          </div>
          <div className="lg:w-1/2 p-16 lg:p-20 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-8 italic">Campus 1 - Chbar Ampov</h2>
            <p className="text-xl text-on-surface-variant mb-12 leading-relaxed font-light">
              Our flagship campus serves as the hub of our academic community, featuring state-of-the-art STEM laboratories, a professional-grade theater, and expansive Olympic-standard athletic facilities.
            </p>
            <div className="grid grid-cols-2 gap-10 mb-12">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Beaker className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-primary italic">Advanced Labs</p>
                  <p className="text-sm text-on-surface-variant">Robotics & Chemistry</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <BookOpen className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-primary italic">Resource Center</p>
                  <p className="text-sm text-on-surface-variant">50,000+ Titles</p>
                </div>
              </div>
            </div>
            <Link href="/campuses/campus-1" className="w-fit px-10 py-4 bg-primary !text-white font-bold rounded-2xl hover:scale-105 hover:!text-white transition-all shadow-xl flex items-center gap-3 group">
              View Campus Details <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Campus Grid */}
      <section className="py-24 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {campuses.map((campus) => (
              <motion.div 
                key={campus.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group bg-white rounded-[40px] overflow-hidden transition-all hover:shadow-2xl border border-outline-variant/10 flex flex-col"
              >
                <div className="h-72 overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                    src={campus.image} 
                    alt={campus.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <p className="text-secondary font-bold text-xs uppercase tracking-[0.3em] mb-4">{campus.location}</p>
                  <h3 className="text-2xl font-headline font-bold text-primary mb-6 italic">{campus.name}</h3>
                  <p className="text-on-surface-variant leading-relaxed mb-10 font-light">{campus.desc}</p>
                  <Link 
                    href={`/campuses/campus-${campus.id}`} 
                    className="mt-auto w-full py-4 border-2 border-outline-variant text-primary font-bold rounded-2xl hover:bg-primary hover:text-white hover:border-primary transition-all text-center flex items-center justify-center gap-2 group/btn"
                  >
                    View Campus Details <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Me Choose */}
      <section className="py-32 px-8 lg:px-24">
        <div className="max-w-5xl mx-auto text-center bg-white p-16 lg:p-24 rounded-[60px] border border-outline-variant/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-8 italic">Help Me Choose</h2>
          <p className="text-xl text-on-surface-variant mb-16 font-light">
            Finding the right environment for your child is a journey. Consider these factors:
          </p>
          <div className="grid md:grid-cols-2 gap-16 text-left">
            <div className="flex gap-8">
              <div className="text-5xl font-black text-secondary opacity-20 italic shrink-0">01</div>
              <div>
                <h4 className="font-headline font-bold text-2xl text-primary mb-4 italic">Proximity</h4>
                <p className="text-lg text-on-surface-variant font-light leading-relaxed">
                  Choose a campus within 15-20 minutes of your residence to ensure a stress-free morning commute for your child.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="text-5xl font-black text-secondary opacity-20 italic shrink-0">02</div>
              <div>
                <h4 className="font-headline font-bold text-2xl text-primary mb-4 italic">Specialization</h4>
                <p className="text-lg text-on-surface-variant font-light leading-relaxed">
                  While all follow our core curriculum, certain campuses offer unique extracurricular clusters like advanced robotics or swimming.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry CTA */}
      <section className="pb-32 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto rounded-[60px] bg-primary text-white p-20 lg:p-32 relative overflow-hidden text-center shadow-2xl">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3"></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-headline font-bold mb-10 italic">Find your nearest Bandos Panha</h2>
            <p className="text-2xl text-emerald-100/80 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              Take the first step toward a global education. Contact our admissions team today to schedule a personalized campus tour.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <button className="px-12 py-6 bg-secondary hover:bg-secondary-container text-on-secondary-fixed font-bold rounded-2xl transition-all shadow-2xl hover:-translate-y-1 text-xl">
                Book a Tour
              </button>
              <button className="px-12 py-6 bg-white/10 backdrop-blur-md text-white border-2 border-white/20 font-bold rounded-2xl hover:bg-white/20 transition-all text-xl">
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
