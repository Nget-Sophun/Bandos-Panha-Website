'use client';

import { motion } from 'motion/react';
import { 
  Eye, 
  Rocket, 
  CheckCircle2, 
  Scale, 
  Lightbulb, 
  MapPin, 
  Languages, 
  Users, 
  GraduationCap, 
  ShieldCheck, 
  Beaker, 
  Handshake,
  Trophy,
  Building2,
  Cpu
} from 'lucide-react';

const stats = [
  { icon: <MapPin className="w-12 h-12" />, value: '9', label: 'Premium Campuses' },
  { icon: <Languages className="w-12 h-12" />, value: 'Trilingual', label: 'Khmer, English, & Chinese' },
  { icon: <Users className="w-12 h-12" />, value: '5000+', label: 'Active Students' },
];

const values = [
  { icon: <CheckCircle2 className="w-6 h-6" />, title: 'Academic Integrity', desc: 'Upholding the highest standards of truth and honesty.' },
  { icon: <Scale className="w-6 h-6" />, title: 'Cultural Respect', desc: 'Nurturing pride in Cambodian identity.' },
  { icon: <Lightbulb className="w-6 h-6" />, title: 'Innovative Spirit', desc: 'Always seeking new paths to understanding.' },
];

const timeline = [
  { 
    year: '2005', 
    title: 'Foundation Year', 
    desc: 'Bandos Panha opened its first campus in Phnom Penh with a vision for educational reform.', 
    color: 'bg-secondary',
    icon: <Trophy className="w-5 h-5 text-white" />
  },
  { 
    year: '2012', 
    title: 'Expansion Milestone', 
    desc: 'Successfully launched our 5th campus and integrated the Chinese Language track.', 
    color: 'bg-primary',
    icon: <Building2 className="w-5 h-5 text-white" />
  },
  { 
    year: '2024', 
    title: 'Digital Transformation', 
    desc: 'Opening our 9th campus featuring a fully digitized Smart Learning Lab.', 
    color: 'bg-primary',
    icon: <Cpu className="w-5 h-5 text-white" />
  },
];

const trustCards = [
  { icon: <GraduationCap className="w-10 h-10" />, title: 'Qualified Faculty', desc: 'Teachers are subject-matter experts with regular pedagogical training.' },
  { icon: <ShieldCheck className="w-10 h-10" />, title: 'Safe Environment', desc: '24/7 security and health protocols to ensure child well-being.' },
  { icon: <Beaker className="w-10 h-10" />, title: 'Modern Facilities', desc: 'Advanced labs, sports courts, and digital library resources.' },
  { icon: <Handshake className="w-10 h-10" />, title: 'Strong Community', desc: 'Active parent-teacher associations and regular progress reporting.' },
];

export function AboutBandosPanha() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover brightness-[0.85]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWONzuHk8LIQqsWF45rSOsgFnyUNl_SxGxlLL7nb0z_roT0TTm3XDAVJXRlgaggfo9b_Xeqlz-ZJ1WxiMw6sXQM9stqD4JeQMsoQkumT-tPR_W-2tO7QJbAmhsfDkubaPBd3VM2TBRTc2NM8h1h5if0kRtU1eYUgdgODBtbAB-R4XEqkWGx49sKBo5NOCE0Bbc_AVO90M9S3KtmPbchRsbQlq2qp9lf_oVQBMjv6MzgQjJOo28kZ3q6DoIcqZutikat-N4w_zayro"
            alt="Library"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-8 w-full">
          <div className="max-w-2xl text-white">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1 mb-6 rounded-full bg-secondary text-on-secondary text-xs font-bold uppercase tracking-widest"
            >
              Since 2005
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-headline font-bold mb-6 leading-tight italic"
            >
              About Bandos Panha
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl font-light opacity-90 leading-relaxed max-w-xl"
            >
              Discover our vision, values, and commitment to excellence in the pursuit of knowledge.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-32 bg-surface px-8">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-4xl md:text-5xl text-primary font-headline font-bold mb-10 leading-tight italic">
              A Legacy of Academic Integrity and Cambodian Cultural Heritage
            </h2>
            <div className="space-y-8 text-on-surface-variant text-lg leading-loose font-body">
              <p>
                Bandos Panha Educational Institution stands as a beacon of intellectual growth in Cambodia. For nearly two decades, we have dedicated ourselves to curating an educational environment that balances global standards with deep local roots.
              </p>
              <p>
                Our curriculum is designed not just to transmit information, but to foster critical thinking, ethical leadership, and a lifelong passion for discovery in every student who enters our halls.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative group">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmLihjlqMHVHKSIvt6fSfg-7sqO5ZHV2jM3dvb5gcdsX5YjbYRRZudb2pHzpGM3E8o-HxRWddgWoaiVgb9zVPGXwukp6Y33-07d421kyWpeCYR_kOp4eiIcX4QI_raJVOLVjT9iY4R3Cp8CdspW6Se3XEbiaj_quWq77x0rAASBLbk3Cgc8Yqon1_OpdNaiz_ZO4AzADWZ1HelFo7NvXV0wdNykp-X6O5M2rNq3sKNMjhWFFdXtbZsJ1rQHiCHR9ad0i_pJ2FArhY"
                alt="Heritage Sculpture"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -left-10 bg-secondary-container p-10 rounded-[32px] shadow-2xl max-w-[300px] border-4 border-white"
            >
              <p className="font-headline text-5xl text-on-secondary-container font-black mb-2 italic">19+</p>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-on-secondary-container/70">Years of Excellence</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-surface-container-low px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-12 bg-white rounded-[40px] shadow-xl text-center group hover:-translate-y-2 transition-all duration-500 border border-outline-variant/10">
                <div className="text-primary mb-8 flex justify-center group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-headline font-bold text-primary mb-3 italic">{stat.value}</h3>
                <p className="text-on-surface-variant font-bold uppercase tracking-widest text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Vision */}
            <div className="group p-16 bg-white rounded-[48px] shadow-2xl hover:bg-primary transition-all duration-700 border border-outline-variant/10">
              <div className="bg-primary/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-white/20 transition-colors">
                <Eye className="w-10 h-10 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-4xl font-headline font-bold mb-8 group-hover:text-white transition-colors italic">Our Vision</h3>
              <p className="text-xl text-on-surface-variant leading-relaxed group-hover:text-white/80 transition-colors">
                To be the most respected curator of knowledge in Southeast Asia, shaping future leaders through a fusion of tradition and innovation.
              </p>
            </div>
            {/* Mission */}
            <div className="group p-16 bg-white rounded-[48px] shadow-2xl hover:bg-secondary transition-all duration-700 border border-outline-variant/10">
              <div className="bg-secondary/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-white/20 transition-colors">
                <Rocket className="w-10 h-10 text-secondary group-hover:text-white" />
              </div>
              <h3 className="text-4xl font-headline font-bold mb-8 group-hover:text-white transition-colors italic">Our Mission</h3>
              <p className="text-xl text-on-surface-variant leading-relaxed group-hover:text-white/80 transition-colors">
                Empowering students with multilingual proficiency and robust moral character to thrive in a complex global society.
              </p>
            </div>
            {/* Values */}
            <div className="p-16 bg-surface-container-high rounded-[48px] shadow-xl border border-outline-variant/10">
              <h3 className="text-4xl font-headline font-bold mb-12 italic text-primary">Core Values</h3>
              <ul className="space-y-10">
                {values.map((v, idx) => (
                  <li key={idx} className="flex gap-6">
                    <div className="text-primary shrink-0 mt-1">{v.icon}</div>
                    <div>
                      <h4 className="font-bold text-xl text-primary mb-2">{v.title}</h4>
                      <p className="text-on-surface-variant leading-relaxed">{v.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-primary text-white px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-center gap-24 relative z-10">
          <div className="w-full lg:w-1/2">
            <div className="rounded-[48px] overflow-hidden shadow-2xl border-8 border-white/10">
              <img 
                className="w-full h-[600px] object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0jG5KqkH9_JZ4_6LmrAx3Fx71uBtMFRNdzTgDtbS1Ykrkh0QN0KUCK5r3boQ9t2b52lMWNCiI95OzlNzRKj_QyhBQ_heJtEtnNzpjDdaK-E7EGaKzGRbBMAVtUQ_pnqV8IKjJQYlr5aQropdJabTWm1JkJ8JSoh28FyQRjv5FHgcLzNQW6ZNyOEWZiPSl6Ad62vB4yVt1_tquXnJoHuuKdukuYTP_yKicHBQ5YueYvZnjIAXPE1nSdkct05OKhzvGdZyqK2rsnAA"
                alt="Philosophy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-10">
            <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight italic">The Holistic Growth Philosophy</h2>
            <p className="text-2xl opacity-90 leading-loose font-light">
              We believe education is more than just grades; it's the development of the 'Whole Child'. At Bandos Panha, we focus on emotional intelligence, physical health, and creative expression alongside rigorous academic study.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
              <div className="border-l-4 border-secondary-container pl-8">
                <h4 className="text-2xl font-bold mb-4 italic">Analytical Minds</h4>
                <p className="text-lg opacity-70 leading-relaxed">Focus on critical thinking and problem-solving skills.</p>
              </div>
              <div className="border-l-4 border-secondary-container pl-8">
                <h4 className="text-2xl font-bold mb-4 italic">Kind Hearts</h4>
                <p className="text-lg opacity-70 leading-relaxed">Developing empathy and social responsibility.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Paths */}
      <section className="py-32 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-20">
            <h2 className="text-5xl font-headline font-bold text-primary mb-6 italic">Our Three Curriculum Paths</h2>
            <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
              Tailored learning journeys designed to give students a competitive edge in domestic and international spheres.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-auto lg:h-[650px]">
            <div className="lg:col-span-2 relative rounded-[40px] overflow-hidden group shadow-2xl">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEpnb9TckxZI7_Ffe28wmFecV1vdJyJTYpHpF6vQqczZXQJ6ONT-Z1W65rvfzOvtV8x6bXFbF3X_jBUTb5bkBo5jSzNJngUPFqTOy-CH3W63mjS3t2eaHBzzOAwHRdF7HTcXhvfgUV08DMWXcOmwEDLxXu1lY4Qm4LOV2NDV1HeEWBr9Yl5pI4eCZVqXgB420cRgiyfzEw5azF3ChsnzMfoZDErc9S4PbDZv6j-Gk5fDRSiBtCGwsAqA-Fbk1mD_ePznXl6IgMXbo"
                alt="Khmer Curriculum"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-16 flex flex-col justify-end">
                <h3 className="text-4xl text-white font-headline font-bold mb-6 italic">Khmer National Curriculum</h3>
                <p className="text-xl text-white/80 max-w-md leading-relaxed">Deeply rooted in the Ministry of Education standards, enriched with our own academic rigor.</p>
              </div>
            </div>
            <div className="relative rounded-[40px] overflow-hidden group shadow-2xl">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB694LMV5_wlq71haaEsRawRAr8Cs1c6inuvEVZYsoFg3v9WiW6CbwqxDDVSIwDf60tnU50JSGMMdhN4vjXJTets4hrubRfiESkwMI5X0BsopP5cCrbTg9q8PL5lCzb0VQXqvvt66htqUxP4fzf4f7NdAWSY3iBuRM86dIxhhsJNow6345erYUlS9mY-d0K8hWsx0Cs612gEXcQYKxnI1oX00LP6EuJEOUnlZD2QkxBel9bHllNI7tzdBLKOZbZOA7UXSQ9wn0sGlk"
                alt="English Immersion"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/95 via-emerald-950/20 to-transparent p-12 flex flex-col justify-end">
                <h4 className="text-3xl text-white font-headline font-bold mb-4 italic">English Immersion</h4>
                <p className="text-lg text-white/70 leading-relaxed">International standards for global communication excellence.</p>
              </div>
            </div>
            <div className="relative rounded-[40px] overflow-hidden group shadow-2xl">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9tLtbdHfDBteJ0N3Kp4maGf8pUuzZ5b_tjyHH24xzONhM7dhnX69kMhZ5TbYtV0WkpxKnXZz9AwXbG9SoLaGFx-QX9DsrbASlfmdiMEESToIs4DbGQkdb5Zm7tTcPACmxW7GS7K2LBw6tC4y6xvbTUZuavWm7_f8sqaV8plla2U7_Gm_46-OuJLmFFpYHZrHnz0dTr07Q_nRxFdYQcwmPQkCGSD7CjSgPdW1vSFB8HDSZng8yxAN0HUV0oEmyIUeMcSDpTqYf4ts"
                alt="Mandarin Chinese"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/20 to-transparent p-12 flex flex-col justify-end">
                <h4 className="text-3xl text-white font-headline font-bold mb-4 italic">Mandarin Chinese</h4>
                <p className="text-lg text-white/70 leading-relaxed">Unlocking opportunities in the region's dynamic economy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 bg-surface-container-low px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-headline font-bold text-primary mb-6 italic">Why Parents Trust Bandos Panha</h2>
            <div className="w-32 h-1.5 bg-secondary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {trustCards.map((card, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[40px] shadow-xl border-b-8 border-transparent hover:border-primary transition-all duration-500 group">
                <div className="text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                  {card.icon}
                </div>
                <h4 className="font-headline text-2xl font-bold mb-4 italic text-primary">{card.title}</h4>
                <p className="text-on-surface-variant leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 px-8 bg-surface overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-headline font-bold italic text-primary mb-4"
            >
              Our Journey of Growth
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1.5 bg-secondary mx-auto rounded-full"
            ></motion.div>
          </div>

          <div className="relative">
            {/* Animated Vertical Line */}
            <div className="absolute left-6 md:left-1/2 md:-ml-0.5 w-1 h-full bg-outline-variant/20 rounded-full overflow-hidden">
              <motion.div 
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="w-full bg-gradient-to-b from-secondary via-primary to-primary"
              ></motion.div>
            </div>

            <div className="space-y-24">
              {timeline.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: idx * 0.2 }}
                  className="relative flex flex-col md:flex-row items-center"
                >
                  {/* Marker */}
                  <div className={`absolute left-6 md:left-1/2 md:-ml-6 w-12 h-12 ${item.color} rounded-full border-4 border-white shadow-xl z-10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {item.icon}
                    <div className={`absolute inset-0 rounded-full ${item.color} animate-ping opacity-20`}></div>
                  </div>

                  {/* Content */}
                  <div className={`ml-20 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:translate-x-full'}`}>
                    <div className="bg-white p-8 rounded-[32px] shadow-xl border border-outline-variant/10 hover:shadow-2xl transition-all group cursor-default">
                      <span className="text-4xl font-black text-primary italic opacity-20 block mb-2 group-hover:opacity-40 transition-opacity">{item.year}</span>
                      <h4 className="text-2xl font-headline font-bold text-primary mb-4 italic">{item.title}</h4>
                      <p className="text-on-surface-variant text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
