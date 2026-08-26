'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { 
  BookOpen, 
  Globe, 
  Languages, 
  ShieldCheck, 
  Users, 
  MapPin, 
  Trophy,
  GraduationCap,
  Sparkles,
  Heart,
  Lightbulb,
  ArrowRight,
  School,
  Building2,
  BadgeCheck,
  Search
} from 'lucide-react';

const programs = [
  {
    title: 'Khmer General Education',
    desc: 'A curriculum approved by the Ministry of Education, Youth and Sport, emphasizing Cambodian values and identity. We ensure students build a rock-solid foundation in their national heritage while preparing for international horizons.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPb6p9SElZcRnh5rGu4fPCS-HzEhdVxxnfeQCNkgtZ6oTqKfD-O1XGzxh0svjhOo_7NYM5T_si1h3uPxhMnxUvlZ-2Y_92_B8kMdw7vcl3LNPzzn-BjVveShb1q9mEhsPRolRdKNW9_0v7KHgzcr-v_QIotx58r2uhjPbtj4kZdHEcTUowbi9DrhLamZGDFJaKgBsYE5OPuxDmiSkVWKAXYFLy01dsYR43jTiJqClzFpzqmHwvMtOegCGKM_TlNsGKXqdlOu0Thx8',
    icon: <GraduationCap className="w-8 h-8" />,
    color: 'bg-primary'
  },
  {
    title: 'English General Education',
    desc: 'International standards focusing on communication proficiency, critical thinking, and global awareness. Our English program is designed to create articulate and confident speakers who can thrive in any international setting.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzF41yde-U0t3ERqzEdcY2bpx1dQxuQQBvZAztxUhtIfTJE1WGDEZo5XYhP7FE1b50nC0uDIkrArD1ob3sk8TWiRuJ4BbcIK_od9hAPV8kAUcPDLBaU6POg7rhF-7vW0uQbjQaGNoMFOMGZ1yBzEYbJTqG_Ted_2zpUUhGqFFUV0u4e53OyAWluyUfk-JCM17z2KGeY73oRSXzOnOQHL0-OYNS7Kn9CRVtrDRYy9TUzTRGjWJfe1oTJF2QNflnjlRl1e5oDsd3d6s',
    icon: <Globe className="w-8 h-8" />,
    color: 'bg-secondary',
    reverse: true
  },
  {
    title: 'Chinese General Education',
    desc: 'Comprehensive Chinese language program designed to unlock future opportunities in the regional economy. From calligraphy to high-level commerce communication, we provide the tools for Asian integration.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3k3aA21RPB4owe2fGHLapKD1pfh37SPP7wijC4VwdDxlJB9AfTvHVnUntItTfmOROtwjd48L6lcgLh7JQQPx6o6ahwN9QZ4Yvok1GJJzBX7NYetMBFK6056DrMc-vY5FjQUK5oObfu3lvGzPem4iqOXkJ2JqgGHUD54_zB2zxfFsaJHimBcqVt9tz8rvXsBMDrdl-4hUN4wGSQalc2qh1UnuWT83VITFHcbKKd424dOyLBC8cbNaAXRdJYXNCxnKj1QJ5DEOfEDI',
    icon: <Languages className="w-8 h-8" />,
    color: 'bg-tertiary'
  }
];

const trustFactors = [
  { icon: <BookOpen className="w-8 h-8" />, title: '', desc: 'Rigorous curricula that prepare students for higher education and professional success through disciplined study.' },
  { icon: <Languages className="w-8 h-8" />, title: 'Multilingual learning', desc: 'Fluency in Khmer, English, and Chinese to excel in an interconnected global market and diverse cultural settings.' },
  { icon: <Users className="w-8 h-8" />, title: 'Qualified teachers', desc: 'Dedicated educators with international training and a passion for teaching future generations.' },
  { icon: <ShieldCheck className="w-8 h-8" />, title: 'Safe environment', desc: '24/7 security and a supportive community focused on child safety and mental well-being.' },
  { icon: <MapPin className="w-8 h-8" />, title: 'Multiple campuses', desc: 'Conveniently located campuses across the city to serve our diverse and growing student body.' },
  { icon: <Heart className="w-8 h-8" />, title: 'Character development', desc: "Instilling integrity, discipline, and respect as core pillars of every student's daily journey." },
];

const campuses = [
  { id: 2, name: 'Campus 2 - Toul Kork', location: 'Phnom Penh', desc: 'Colorful play areas and modern primary facilities.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBPxoDs-XMgfkt-zmuAIqHTQY17xK0sug5olb24GjSCMH7N05WfhKj-87Vpb6zc01LByGem1QTnBFHBPqztIsEXR6qXW10dIIEM2SZQF1vEHVhrCCTmxSE1GwZIxDaLuobYqT8WIFqVXN3reefUxI-pGks4Kis8fl3EmOa2Ft0GR103NDNYH_GzF4yQdZ4s4yW1aRzRYyuT2-toShnnOBl_d3Ep2bKj4XDCLuUkYNeUfzLHFAFDkG_kZo97_SZVmuvPrANaITFXxY' },
  { id: 3, name: 'Campus 3 - BKK', location: 'Phnom Penh', desc: 'Sleek urban campus with rooftop gardens.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeWz55TBe7LWcYO-unMhzDZiFLwMFsYG-ePi_RyjyEtDgcvFqkaa3qx5y2aniOcclyUfkixwvkaKebwIVbugykR8HIFexHuRjNSJLNvsnqD3T6ONLuMkMweT_3vdT9j5wxNRV7dq13ICMW8PSSUjAkXzDGXbDEDWS_A0tJuMNNolPwWTuEKUSf-SYGJZ2fDzYBJms3oy5fowtMjMdJglA4TpRxaoxwPHEb0SJnpCC6DPjnU_2gzcgfsXfxnrHR6AvAuJmhPtgv4Ag' },
  { id: 4, name: 'Campus 4 - Sen Sok', location: 'Phnom Penh', desc: 'Expansive new development with sports auditoriums.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8HH78Llkh7tHIvlkdGMlnOczkcu9rFUHwsIAfv9AqDda9sPgj1rkeZ2IWkFMXaL9cUC2RDjCW_svoi8bkKHPEwt5xe34NYadmXm6MS8kETQK-eDHUyaskLeCaAaFjWkSEZla_lD52PgenhiQO29I4XEnnc1J8olreuhJ1P4JeKihwzRovqRvZAEt5krjtPIKXe6kvSVXcPiZj9EPSsksVgbmXTwCbwR_ExCk3gbVqIKlfWP0HP7kZFAR1DzS-ReQhVa_Ow0cMDg8' },
];

const news = [
  { date: 'October 15, 2024', title: 'International STEM Competition Finals', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXdkgD6TOR5aCf_k1XKg2j6LOto1qybvphONuVfzi4fqi8lRmwXyMJLO3iHILEXYc4rB5Xb4wqwPYBV1teFzEV-DV8ttZzTrfoHFTfi5KhgrKh9bS260BUk6kKGanKLOHGfL_9YRvdSuwUrIR5sCrsUZfnu0H6PoF2V7k2Ks31SK5rnCIHqLyPJUm-wbLZM2OY7JP-2gcONdSklEvUmj6BSHGGitBk3J2uQ6c2KxXOF8SwXAPz5btdpeI3nYkTH9qDrzLUbFYeE7g' },
  { date: 'September 30, 2024', title: 'Cultural Heritage Festival 2024', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7eHixhQdP3UiG2uzocscWm5mn1B4WZpARfTuONIWdBPcklUdjEHPEMOC8CpPShBi0oFpmU6YLBEN3aWLLYV2zzoGSUoyx8oGY7zLFJFHoQwMKahmjcTzJLjcYV_L_lym1Wswr9wnl6J0gdhRevJbffD7rXtDjQBTrqakUq-k_AxgX5kCPtj6QuNB-NE15hwZayQNvG2CL4y8OS2evBFq8fwkvnTNHWzSqQLB3Hh88fE3ortWgTUZtSQO5DuU8Kc5YTyukbdAkV9I' },
];

const gallery = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC1rVS1uM7InbnRsnZDFyxRWUrLSK_g2hczAjVDA5mhdwOvlWoLrh47hsAfHlKNqez_27o_XWpL2ZAZpoqt_xB0nfWXQ9xxnBIUFJl7kKzqmN4lTqGUTOhxBfU-qw2itSBSVQ8mAN1oh_oYHMGRl_bjvTv8skPprX0VZrCbs4M_Rr7XgwAKDnNDplKGSm_yHoCBprdSumqyOv9AVDR2qbPKwxDQaURAQe9ugKd7zF046aecSBYZ7seWT_INjZqnb34nRg3F-9YKLq8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBa9Om2pHLlF-5-5MxmUxALOZLhoBuK29XIP79W1xFeMFtmSZjuwZZqiLtL3oEHi7cy_8yN5sco2L8O9k8boYlLwNxqc2zlwYIrDNv1UvlsElMoLIHteJ-wmM1cHKC7s2xrAQV33gvJ9L7ZQAX_FnkZbNTxz2j2dL-GsWbBn_L1YUSHzmGy8WKjWkk27xW9x57PWoM_SVI0_Mcwxra9FDOzNLzZ3O3BHE8bjo1GsQ6IA6dJiRYlTcl6C2HS6IktABgWpD7YoZnKIpQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBOQidebWfGZqz4RJYdQtHGJrVngjB7-FC6uC4ehJwYd0yVNaFObvHs5tpOHmFkde3YxuwRnhaYdjmq6C0CfrnzV3l1NoJt83UR6w5TO_dTxJrmFl8gYE89uGjxBQEojuEiRWyNjesme5enCuHs6s2UBDyIN_RCVKBUve9ZycGXKO20_kkCXGKEoGt4BufU3gnMbjB_wIc9y31oUUExEfdbr1NdRx7TwKhtW-BDaQcNBYL088wr2bmVi8Hj99ZARmggbRo1uO57nMI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAYlibVocb4NmX2zQZygCFdKLys62KKRYGc4vHX0opDPqm5rLy744MNAzNtP6GOsIU2bZ02KsAJonXB5JgmWEHB9VFCKRazrpsQrxmwhNsobv8YqdNUvTWZkhV1KuOO0pqx2f4QOv3FQnTcwzZCsgWaJ0ZPk0rOObafqPlu1dSJFvf-Ypty5ZlI2WLti01pTum6-3hfxKJuGkV0FkfdM315u0-Gj0riIX2Cm5ZN5J8m6WNDQywkFm3tkldJ68xrohLcCpJl_UYXO74',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBUQdxGBJ8uYq5h0fceW1lijG4Wuwo13s_mqiBOe0yflb8mEDEDuknKhJjNeUYEb2odnXw53Vl9koMRjnBtomZCjB9pPXwBUYs0R6kO5xOhfZTrSn6UwYIbfMH_zx8gSkT5TmXw0Qe_ctYSiEGUAe8NccHKEVqg0xpXsOM8Twav06T8UhEPj4BopyJRGThB7liYC5xaLlf2VLY0tdsID_M7Za7W19Pv8-sLQm_4QP3NoMZoMEdpS9_watYj2DbVqMLawbU0AUfpjWU',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCZLoSnD0UGKnTun4Deyb0UcFPaufahXd04FYiIMIjJ0xEVRJTG2MwoL9v1f3PuVUc3sar_IYU85cC4a_fE3Jwfrtwlm8rVoT4oyUCv04xVGoRpP_lDBOfYhnaOfUtsSBi9_f6g8EH-XzovypzrRKQVlpWctaxU0zN9LlnFaVHEHJgkPj6-vihzgdNBIYn8XPWhiS0gGnJ2EjujmMRoUxX8-b2A7KJOdvk2lsQRLB6g-FaFjkyG15ELSgiLVRo5zfoYqCI4RCnShyU',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA4JlGdgh5QrHOKmn2E1F_jCrteCW2yEvRIQyHDhcligOgW3WayISLuszPTCPQe7Y5BdtfsOT7oV9w3nuEbUCc_hNUWefU2WmHsYDR-5IE34JdASUo39iBNgTRXpkFE0VKF5Qn1S3bt7ZvvEgQE943R3BQLmT-H_PI9aeM5PFm8RPRN_2uOeKEguUBIzo2xhXtkgoqg9xrA5he2gc1lkAcXZ-cLCDXC7p96eF-l6PkTdR64qcazYExJ6ZZ0mOr_LHwDpyU1GTGKOJg'
];

export function Home() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative h-[921px] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3s-t60kqVryuTdi_STtgYXxqdJmaarHmjq5wGE94QHnyCnjCFMn7_u9Jb8Fe3zRzzMmmTr3fGTSJFculwSh1HgpMeMfwZ1hDnG8TqoaygwVltPwUbuLl1c50Wv7-2hEdNEY9NnudqlL0xcuXjPdC22KcWAQtKbDn-qebDQNRvErOETm9G0IVLM3UD1sw6C2vpNLsfAAwFholJ7RdnjSdUQxFbd4WlpGCn6adiPpuGEJYN-XFaUSj3nOuouihW5hyK6SBl1AKHElc"
            alt="School Campus"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-8 lg:px-12 pb-20 flex justify-end text-right">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-7xl font-headline font-black text-white leading-[1.1] mb-6 tracking-tighter"
            >
              Nurturing Knowledge, Character, and Multilingual Excellence
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90 font-body font-light mb-10 leading-relaxed ml-auto max-w-2xl"
            >
              Bandos Panha is a trusted school in Cambodia with 9 campuses offering Khmer, English, and Chinese education programs designed for global citizenship.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap justify-end gap-4"
            >
              <button className="border-2 border-white/40 hover:border-white text-white px-8 py-4 rounded-lg font-bold backdrop-blur-md transition-all">
                View Campuses
              </button>
              <button className="bg-secondary-container hover:bg-secondary text-on-secondary-container px-8 py-4 rounded-lg font-bold transition-all shadow-xl">
                Explore Programs
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32 bg-surface">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-12">
            <img
              alt="Bandos Panha logo"
              className="mx-auto mb-6 h-20 w-auto object-contain"
              src="/logo-bandospanha.svg"
            />
            <h2 className="text-4xl lg:text-6xl font-headline font-extrabold text-primary mb-12 leading-tight tracking-tight">
              Defining the Standard of Modern Cambodian Education
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-on-surface-variant font-body leading-relaxed space-y-8">
            <p className="text-lg">
              Since our founding, Bandos Panha has been committed to creating an environment where academic rigor meets character building. Our holistic approach ensures that students are not only bilingual but multi-culturally adept, ready to navigate the complexities of a globalized world. 
            </p>
            <div className="hidden">
              <div className="w-full md:w-1/2">
                <img 
                  className="rounded-2xl shadow-2xl w-full aspect-square object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaH5ktkEAPPVxn3qocY2tufiQ8YJKfg7EIqxO9-lxD-8Ap3pXmDWjOz_7yXaUrauCbpIYuxtYE9FREAYR3e2ACo-3RJLngMQq0gXM5ReSEB-4VrKCQhF8sA2-dBeWRIa2BQaFXGgBDPvvH9N8TtO2uKhIkdv5pR395SDm_eTlIf37X9OGLp56i2It2o7QBaxS34O2UXeVPQI24yXfvMjdY_tU2eQcJei-dU82QNsTcb_LmIYUVHK7kg0sHsN6nqa7Hy17O23_tsvM" 
                  alt="Students"
                  referrerPolicy="no-referrer"
                />
              </div>
              <blockquote className="w-full md:w-1/2 border-l-4 border-secondary pl-8 py-4">
                <p className="text-2xl font-headline font-bold text-primary italic mb-4 leading-snug">"Education is the foundation of our future."</p>
                <cite className="text-xs font-bold text-on-surface-variant uppercase tracking-widest not-italic">— Dr. Som Nang, Founder</cite>
              </blockquote>
            </div>
            <p className="hidden">
              We provide an accredited multilingual curriculum encompassing Khmer, English, and Chinese. Our state-of-the-art facilities across 9 strategically located campuses serve as a beacon of academic excellence. We believe that by nurturing both intellect and integrity, we empower the next generation of Cambodian leaders to make a meaningful impact on the global stage.
            </p>
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl lg:text-5xl font-headline font-black text-primary mb-6 tracking-tight">Academic Programs</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto font-body">Providing a comprehensive pathway from preschool through high school, specializing in linguistic mastery and cultural depth.</p>
          </div>
          <div className="space-y-24">
            {programs.map((program, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-12 lg:gap-20 ${program.reverse ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    className="w-full aspect-[4/3] object-cover" 
                    src={program.image} 
                    alt={program.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-full md:w-1/2">
                  <div className={`w-16 h-16 ${program.color} text-white rounded-2xl flex items-center justify-center mb-8`}>
                    {program.icon}
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-headline font-extrabold text-primary mb-6 tracking-tight">{program.title}</h3>
                  <p className="text-lg text-on-surface-variant mb-8 leading-relaxed font-body">{program.desc}</p>
                  <button className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="py-32 bg-surface">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="mb-20">
            <h2 className="text-4xl lg:text-5xl font-headline font-black text-primary mb-6 text-left tracking-tight">Why Families Trust Us</h2>
            <p className="text-on-surface-variant max-w-2xl text-left font-body">We combine traditional values with modern pedagogy to provide a safe and nurturing environment for every student.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {trustFactors.map((factor, idx) => (
              <div key={idx} className="flex items-start gap-6 border-b border-outline-variant/30 pb-8">
                <div className="text-primary flex-shrink-0">
                  {factor.icon}
                </div>
                <div>
                  <h4 className="text-xl font-headline font-bold text-primary mb-2">{factor.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed font-body text-sm">{factor.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Testimonial */}
      <section className="py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
              <img
                className="rounded-2xl shadow-2xl w-full aspect-square object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaH5ktkEAPPVxn3qocY2tufiQ8YJKfg7EIqxO9-lxD-8Ap3pXmDWjOz_7yXaUrauCbpIYuxtYE9FREAYR3e2ACo-3RJLngMQq0gXM5ReSEB-4VrKCQhF8sA2-dBeWRIa2BQaFXGgBDPvvH9N8TtO2uKhIkdv5pR395SDm_eTlIf37X9OGLp56i2It2o7QBaxS34O2UXeVPQI24yXfvMjdY_tU2eQcJei-dU82QNsTcb_LmIYUVHK7kg0sHsN6nqa7Hy17O23_tsvM"
                alt="Students"
                referrerPolicy="no-referrer"
              />
            </div>
            <blockquote className="w-full md:w-1/2 border-l-4 border-secondary pl-8 py-4">
              <p className="text-2xl font-headline font-bold text-primary italic mb-4 leading-snug">"Education is the foundation of our future."</p>
              <cite className="text-xs font-bold text-on-surface-variant uppercase tracking-widest not-italic">â€” Dr. Som Nang, Founder</cite>
            </blockquote>
          </div>
          <div className="prose prose-lg max-w-none text-on-surface-variant font-body leading-relaxed space-y-8 mt-16">
            <p className="text-lg">
              We provide an accredited multilingual curriculum encompassing Khmer, English, and Chinese. Our state-of-the-art facilities across 9 strategically located campuses serve as a beacon of academic excellence. We believe that by nurturing both intellect and integrity, we empower the next generation of Cambodian leaders to make a meaningful impact on the global stage.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Campuses */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl lg:text-5xl font-headline font-black text-primary tracking-tight">Featured Campuses</h2>
            <Link href="/campuses" className="bg-primary hover:bg-primary-container text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg text-sm">
              View All 9 Campuses
            </Link>
          </div>
          <div className="grid lg:grid-cols-12 gap-8 h-[600px]">
            <div className="lg:col-span-8 relative overflow-hidden rounded-3xl group">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtGlkOx_OOEu9oVvGSHqbyUdG9CAofyR-3_FTlmxf0u-n0yUuBrxbeKeDN9Tckzf1gKNsTK4VRWf46QuzyBJPzcKbFZXKPm2b32R8OAY4-XVihPqI1FE_ZjN5EVTrFuSNWCvsIDRshrYxgVT-01fdkLajEhIOo6hECQZnQYDaoeY_bltW6kBVeuy-f2Er6HWdCKD9fcy0D_p6kMSW5t0NZj7MnSAbYg6oR4jBOdYvBWNFWpZqFIGYtZCuqjHQOFgQK6Nw6DoTBVQc" 
                alt="Main Campus"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12">
                <h3 className="text-3xl font-headline font-black text-white mb-2 tracking-tight">Campus 1 - Chbar Ampov</h3>
                <p className="text-white/80 flex items-center gap-2 font-body text-sm">
                  <MapPin className="w-4 h-4" /> Phnom Penh, Main District
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 overflow-y-auto pr-4 space-y-6 custom-scrollbar">
              {campuses.map((campus) => (
                <div key={campus.id} className="group bg-white p-4 rounded-2xl flex gap-4 hover:shadow-xl transition-all cursor-pointer">
                  <img 
                    className="w-24 h-24 rounded-xl object-cover" 
                    src={campus.image} 
                    alt={campus.name}
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-headline font-bold text-primary tracking-tight">{campus.name}</h4>
                    <p className="text-[11px] text-on-surface-variant flex items-center gap-1 mt-1 font-body">
                      <MapPin className="w-3 h-3" /> {campus.location}
                    </p>
                    <p className="text-xs mt-2 text-on-surface-variant line-clamp-2 font-body">{campus.desc}</p>
                  </div>
                </div>
              ))}
              <div className="group bg-white p-4 rounded-2xl flex gap-4 hover:shadow-xl transition-all cursor-pointer">
                <div className="w-24 h-24 rounded-xl bg-surface-container-high flex items-center justify-center">
                  <Building2 className="text-3xl text-outline" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-primary tracking-tight">Campus 5 - Daun Penh</h4>
                  <p className="text-[11px] text-on-surface-variant flex items-center gap-1 mt-1 font-body">
                    <MapPin className="w-3 h-3" /> Phnom Penh
                  </p>
                  <p className="text-xs mt-2 text-on-surface-variant line-clamp-2 font-body">Opening Soon: A blend of historic architecture and modern tech.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-32 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-headline font-black text-primary tracking-tight">News & Updates</h2>
            <a className="text-secondary font-bold hover:underline font-headline text-sm tracking-wide" href="#">See All News</a>
          </div>
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <article className="group cursor-pointer">
                <div className="rounded-3xl overflow-hidden mb-8 aspect-[21/9]">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuALTe92GA5kAe4obb45pFx8JKov4SstJC-FeK-4e_NAunTFh6sD4evT2LSzJuIMCZ_wpdSbzuZJt0WreHJA5AwaXnLwGQkjkY-KiYPbACwPGD7XR6T5x7CWUM9oz3io6rP3wY0IZ2JEXfBlZ7Mfyu9TBSyH16UabjISalNqe_OVyQ4yALFiN9mXM9EGKv_hH0C6t4vWHJ4kcrf1VaY2fdVd-XXPLdxRMlr3lB56JtgF1P_vbvD4Jk0wJXaeKhR38anU4yWwDLm1Qhc" 
                    alt="Awards Ceremony"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-4">
                  <time className="text-secondary font-bold text-[10px] uppercase tracking-[0.2em] font-headline">October 24, 2024</time>
                  <h3 className="text-4xl font-headline font-black text-primary group-hover:text-secondary transition-colors tracking-tight">Annual Academic Achievement Awards Ceremony</h3>
                  <p className="text-lg text-on-surface-variant leading-relaxed font-body">Celebrating the hard work and dedication of our top-performing students across all 9 campuses this academic year. This gala event honors the academic rigor and creative spirit that defines the Bandos Panha community.</p>
                  <Link href="/news-detail" className="inline-block text-primary font-bold border-b-2 border-primary mt-4 font-headline text-sm tracking-wide">Read Full Story</Link>
                </div>
              </article>
            </div>
            <div className="lg:col-span-4 space-y-12">
              {news.map((item, idx) => (
                <article key={idx} className="group cursor-pointer flex flex-col gap-4">
                  <div className="rounded-2xl overflow-hidden aspect-video">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={item.image} 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <time className="text-secondary font-bold text-[10px] uppercase tracking-[0.2em] font-headline">{item.date}</time>
                    <h4 className="text-xl font-headline font-bold text-primary group-hover:text-secondary mt-2 tracking-tight">{item.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-32 bg-surface-container-low overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 mb-12">
          <h2 className="text-4xl lg:text-5xl font-headline font-black text-primary text-center tracking-tight">Life at Bandos Panha</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
          <div className="space-y-4">
            <img className="w-full h-64 object-cover rounded-xl shadow-lg" src={gallery[0]} alt="Gallery 1" referrerPolicy="no-referrer" />
            <img className="w-full h-96 object-cover rounded-xl shadow-lg" src={gallery[1]} alt="Gallery 2" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4 pt-12">
            <img className="w-full h-80 object-cover rounded-xl shadow-lg" src={gallery[2]} alt="Gallery 3" referrerPolicy="no-referrer" />
            <img className="w-full h-72 object-cover rounded-xl shadow-lg" src={gallery[3]} alt="Gallery 4" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4">
            <img className="w-full h-[500px] object-cover rounded-xl shadow-lg" src={gallery[4]} alt="Gallery 5" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4 pt-8">
            <img className="w-full h-64 object-cover rounded-xl shadow-lg" src={gallery[5]} alt="Gallery 6" referrerPolicy="no-referrer" />
            <img className="w-full h-80 object-cover rounded-xl shadow-lg" src={gallery[6]} alt="Gallery 7" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

    </main>
  );
}
