'use client';

import { motion } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Globe, 
  Sparkles, 
  Languages, 
  Route, 
  Download, 
  Edit3, 
  Mic2,
  Mail,
  Trophy
} from 'lucide-react';

const curriculumAreas = [
  {
    title: 'Literary Analysis & Criticism',
    description: 'Diving deep into classic and contemporary literature to foster critical thinking and cultural empathy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOsl0CUc5JDt6GxEK7WeDDaKwAMvjuv5_E12p8ueffEeGeK7jnLH8O0EeAYpgIosfgvkDExWYs-YtS94TkZjTg-q56dcmGf1K2KDsuxeS2G4DjKCqCOStewZ64AYI5HbFByH2WySx2j0qtpXSzhIL0L2KLI_xIXfBCpfxFi_t_cRRvKfliXrClWP4JQbRviOgTnN5MRnBSWzNsJJBZoTeyn3RrC0yF5aZ62AkpwWbJ78_1EWr6dcKu1eHxd5BpQOLUcHfFRl3VnfE',
    isLarge: true,
    tag: 'Major Pillar'
  },
  {
    title: 'Academic Writing',
    description: 'Structuring essays, research papers, and technical reporting.',
    icon: <Edit3 className="text-secondary w-8 h-8" />,
    isSmall: true
  },
  {
    title: 'Oratory Arts',
    description: 'Mastering the art of persuasion and public presentation.',
    icon: <Mic2 className="text-on-secondary-container w-8 h-8" />,
    isSmall: true,
    variant: 'secondary'
  },
  {
    title: 'Digital Literacy',
    description: 'Navigating modern media and information landscapes in English.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkm0lKrc3QJyLdU7ZQXpmTcTBp0ckvV-tvnqF6sO5f40vbq6S1z_vl-JzfOUUnTtwbgQr-qvephG3vBAM9ve8w-YXj3yDBwaUmcqXaYztE9phyGF-Ef19hj6Wva8bgtlDEfEINire-QZh9HqXnlQamZgfaVQ8fWDvwmKlqZhjxL7BB4vmx7FZsEahWTqmNP-TXJAvy7D4H0ON0k7iK0kREuTZkoI6kzFqsJQRaYxwQV7XPbcirtwTO5eXFnIm-EIji35RoiAX1vKc',
    isMedium: true
  }
];

const milestones = [
  {
    grade: 'G1-G6',
    title: 'Foundational Mastery',
    description: 'Establishing core phonics, expansive vocabulary, and basic narrative structures. Focusing on conversational fluency and the joy of reading.'
  },
  {
    grade: 'G7-G9',
    title: 'Analytical Transition',
    description: 'Introduction to formal academic writing, complex grammar, and thematic exploration in literature. Building independence in research.'
  },
  {
    grade: 'G10-G12',
    title: 'Scholarly Sophistication',
    description: 'Advanced rhetoric, critical analysis of global issues, and preparation for university-level English and standardized examinations (IELTS/TOEFL).'
  }
];

const galleryImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCNOzAdqHk16fDvQHyBFiyAQZ46ESn-DAc1EgS4gSJqpTtl495IwDA7C3URnGE2LHZOP-4AfZCFZCNeK_yTuhc624r523ElUQuVucKDsrG22COSXsdMsANgrlp4Artw3NnlAs3w2qwkWmbqfGk-IeerRMZXXIGIPeaHCs6ww7Fk8Z_m45sTTc2qMjNiqhU7EtvRJjmrETZQysZnb1XxNA4_Egqy6jeTtHimzvBLy8I2c_p6vWAwN934KTxWZTZu09ZgG2WWiLcTiCw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMEWmIl8hcEKLVOGrtKvI9kGOT0VH0Ls-PDsCioDZi3Vci8bkE7EC939C-f7OYDEN_tliiJLJEX5evIMZP_vG7nZiy1_QiPysbknhQF_tmbdSYa5lPKavRKMe7Aw2uboyt3cRhtNK-CviXeBxPLVhf_HMWiFBX4fT1GR3ik2AyhWUH0thuiIbereurKVWAXtd6MMkFkzHS7opeSMWCGt5xiYb00LDGPhUuhtWtao0ab57Ly10e6inVIQ12BvvcppoqnKhlnlcbDCU',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDtzHJMY017qYkw_wr_UCXGkDmqO5slDtcZvSR8DsPC3a_OMmFRZ1I4LaBWga0xj9n6l2wozFHf9t6KgdCBvB96ur3orh58ehhojJwtVKiaRpOTx6L8gi5SNYLZ56dz0CXUCV4GPPeQ9rHBgm5zHqbsDV8jzDR9xF3QNCxz-h4krQ8iJhSRsOrNOTwJJwjyKMAM6vVA_gtFeqApSwbaT_kT3AqFvTRvDShY5t9bY42db-ggMRd5OrZDkKDUYr_4r4IKsWhRFbGvKgs',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBqrpZokqY13JIDWH5Q2I8hAi2Bc_mleO0EniwxXmtroSD3aE_calnzNApNRyzQIyLHOJdM3Mu6d2JFScfGjpq48_19ZFOZp8TzAVTj8E1GDxk3BpUSNh3fZUUYM8ToAp_kHPC-4mU4R9cMzgpFBW9G_IeTVcj05HmjRmfzBetrsxYSMnWu9-cU4jkjAbGG4fjaL0KJ4lhKnt5HlZtmp144cAc3etgT1mS1ZuNKHSHb_qhi0hh3ANO9XtGoJc3X0kDOnBVLNMr6R88',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDNN5AJSLVj60TWvUUPM7LflIZJTRfEdD28aL9I6vCkI0R672RenYbfnX1vc4ws_Ut8dxjx_IixH6Yi0JJE97vs8JkgN0BlZqx7-o_CSjsaT1CMicowNlQ3cTkXHaTl3cdITf8HZtlpfJI2lVYUsyLNNRjTjjy2NBGaFcJE2Ub45Idg4fMgiFMVTCLa2m90QY24jxGXTyG6acHJP2GPPzeyuG_scRxTDmd4xgH7jV233WifSnwxGQSbAUTQsnaxIbmN8znJNJY05aM',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCNVJ4LeeSXUikg7NN4dfAuo-JKcoPo-DH-jTWqe2xKtDnKiM4FORZ7ToPye0PxIzIKDWtjZAmqQ7eIKBU0fcsCirb9Z0r7nhTPVlM8HZ52FIoMbAHySxOKicaPX99pJs7Pmei5PhuiksH8zupM_OwhiyoyPqsPMAmjb00cKK4LDJYMlvor7mWmoTyLBQKb99mGZKJVLvMQ2RDepVb_sKqNSRz2S--auCSyLNN7oKGdqTfJ3lqWhmOWmW5ZvQTjNjxKZQzliscNtCk',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuABJo6FQgKhLuLMcOTJ0FNt29Kypsj8GMTrgH2OSX7UO5wxfMUUiced1v-C53jfklejAjQjFCm7IHTWRx2fZU-osTuBCC5LHvbdbCJQfRsh6-atEACNJYyJF47_y3Co6bIHgvme3pPCz0jTPOpbyk8xv0-xe0httiubCC3I0D00yUkfNVUmzeiXCk5n09Vc8NB2FzbgwuX8y66ri0ncFOU4aYQ5QaGMO_nf9o4jsELQOau-mInMVe5fB7TI6MQbUw3kJbmWDfbn4RM',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAlKxQ5UDdH3CUtnt-cw1BdDonH7ZLlu1HHEbRwBIuyzGsXdVETE1rfEFdoAqKXwc0NU4fjd2tUL7uFJMCabIi20zPYB5yYZMDxkTXdJqjmXZjJbQrPKRA3TxP_ab1XWtBoeQfHNDgVR6wmHusZeRiViKE20HjLlqT7Ru56MkpF3bKs5i_DtBk8ZaG2y2UYrb7ZCHwhI1ckjBZtVqtCwDetmkTdMHyH-2wyDvpjp8MoivLVx0KXo2ZcxOBeEGL6oDp81qLYiJFJ6rY'
];

export function EnglishGeneralEducation() {
  return (
    <main className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-20" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuXMNB8ogMt5dCOp2yH3crd2Cmd9FK92kFi0b_Em6Kvsqy-Qj7jXG6a8Dub0VVof8iuDwYNRTm98xDAM5wZ_y_6hQTtS_caDRst9YhR1mGIsL7lgAqCJCsXArea7z6plKFkzr8jIyYWBlsG75lbZ6H6xZCy8j9tv0zNkN4n2yXuFJ3UaEMBJ7qg1qimO5KkhNV6wbGSZgmKnwbKjYM-SKIypf9YT9cnV0HnW9Fiyr-tkc5-3K7odfzK41xENsrncSXPjFGYZDgRLI"
            referrerPolicy="no-referrer"
            alt="Library"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full py-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block py-1 px-4 mb-6 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase"
            >
              Academic Excellence
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-headline font-bold text-primary mb-8 leading-tight"
            >
              English General Education Program
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-on-surface-variant leading-relaxed font-light mb-10"
            >
              Crafting a structured, future-ready foundation through linguistic mastery and global academic standards. Empowering the next generation of Cambodian scholars.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold flex items-center gap-2 hover:shadow-lg transition-all group">
                Explore Curriculum
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-SXs8wWeqAvg1KcLNYPmx120W8mCwIBmBE5ZVQNKc2pWBLxCVLfcvErF_Yc6YAKgJXvZQx6sQ_y5hZDyvR4ez5qvwOu_xGZM1odTPRKTkNTddG5z8DKG-JOluY06RXzyegP8lXzU7gt8OCGOgXT-YLagSxUxcqy4uMS-m7CxAJFHFJbDusiXbONQOz4qJLjChgKQVOB6VUXXzmhdvJIn9iNr5H_lJ-0TgOYLJuC4eIt_MtWS3xYqk7f0N-Vn0dyuZQkjRmWKeGCs"
                  referrerPolicy="no-referrer"
                  alt="Students"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 bg-secondary-container p-8 rounded-2xl shadow-2xl max-w-xs"
              >
                <h3 className="text-on-secondary-container font-headline text-2xl font-bold mb-2">Core Foundation</h3>
                <p className="text-on-secondary-container/80 text-sm leading-relaxed">Our English program is more than a language course; it is the cornerstone of our global curriculum.</p>
              </motion.div>
            </div>
            <div>
              <h2 className="text-4xl font-headline font-bold text-primary mb-6 leading-tight">A Legacy of Intellectual Growth</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
                The English General Education Program at Bandos Panha is meticulously curated to transition students from foundational literacy to complex critical analysis. We combine international pedagogical standards with a deep respect for our local context.
              </p>
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="text-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Accredited Excellence</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">Meeting and exceeding global benchmarks for linguistic proficiency and secondary education.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Globe className="text-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-1">Global Integration</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">Prepares students for smooth transition into international higher education landscapes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultivating Future Pathways */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-headline font-bold text-primary mb-4">Cultivating Future Pathways</h2>
            <p className="text-on-surface-variant text-lg">We don't just teach English; we build the confidence to lead in an interconnected world.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 bg-surface-container-low rounded-3xl border border-outline-variant/10 hover:shadow-xl transition-all group">
              <Sparkles className="text-4xl text-secondary mb-8 block group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">Confidence Building</h3>
              <p className="text-on-surface-variant leading-relaxed">Through public speaking and debate, students find their voice and the courage to articulate complex ideas with clarity.</p>
            </div>
            <div className="p-10 bg-surface-container-low rounded-3xl border border-outline-variant/10 hover:shadow-xl transition-all group">
              <Languages className="text-4xl text-secondary mb-8 block group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">International Standards</h3>
              <p className="text-on-surface-variant leading-relaxed">Curriculum aligned with the CEFR and international boarding school standards, ensuring portable academic credit.</p>
            </div>
            <div className="p-10 bg-surface-container-low rounded-3xl border border-outline-variant/10 hover:shadow-xl transition-all group">
              <Route className="text-4xl text-secondary mb-8 block group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">Seamless Pathways</h3>
              <p className="text-on-surface-variant leading-relaxed">Direct bridges to prestigious global universities and professional career tracks in multinational environments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Bento Grid */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-headline font-bold text-primary">Curriculum Areas</h2>
              <p className="text-on-surface-variant mt-2 text-lg">A holistic approach to academic mastery.</p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 group bg-white px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all">
              Download Prospectus 
              <Download className="group-hover:translate-y-1 transition-transform w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-full md:h-[650px]">
            {/* Large Card */}
            <div className="md:col-span-2 md:row-span-2 bg-primary p-12 rounded-3xl flex flex-col justify-end text-white relative overflow-hidden group">
              <img 
                className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" 
                src={curriculumAreas[0].image}
                referrerPolicy="no-referrer"
                alt="Literature"
              />
              <div className="relative z-10">
                <span className="inline-block px-4 py-1 rounded-full border border-white/30 text-[10px] uppercase tracking-widest font-bold mb-6">
                  {curriculumAreas[0].tag}
                </span>
                <h3 className="text-4xl font-headline font-bold mb-4 leading-tight">{curriculumAreas[0].title}</h3>
                <p className="text-white/70 text-lg max-w-sm mb-0 leading-relaxed">{curriculumAreas[0].description}</p>
              </div>
            </div>
            {/* Small Card 1 */}
            <div className="bg-white p-10 rounded-3xl flex flex-col justify-between border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center">
                {curriculumAreas[1].icon}
              </div>
              <div>
                <h4 className="text-xl font-headline font-bold text-primary mb-2">{curriculumAreas[1].title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">{curriculumAreas[1].description}</p>
              </div>
            </div>
            {/* Small Card 2 */}
            <div className="bg-secondary-container p-10 rounded-3xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                {curriculumAreas[2].icon}
              </div>
              <div>
                <h4 className="text-xl font-headline font-bold text-on-secondary-container mb-2">{curriculumAreas[2].title}</h4>
                <p className="text-sm text-on-secondary-container/70 leading-relaxed">{curriculumAreas[2].description}</p>
              </div>
            </div>
            {/* Medium Card */}
            <div className="md:col-span-2 bg-white p-10 rounded-3xl flex items-center gap-10 border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 shadow-inner">
                <img 
                  className="w-full h-full object-cover" 
                  src={curriculumAreas[3].image}
                  referrerPolicy="no-referrer"
                  alt="Digital"
                />
              </div>
              <div>
                <h4 className="text-2xl font-headline font-bold text-primary mb-3">{curriculumAreas[3].title}</h4>
                <p className="text-lg text-on-surface-variant leading-relaxed">{curriculumAreas[3].description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developmental Milestones */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-headline font-bold text-primary mb-4">Developmental Milestones</h2>
            <p className="text-on-surface-variant text-lg">Our program evolves as the student grows, moving from concrete understanding to abstract reasoning.</p>
          </div>
          <div className="space-y-4">
            {milestones.map((m, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col md:flex-row gap-8 p-10 rounded-3xl hover:bg-surface-container-low transition-all border border-transparent hover:border-outline-variant/20"
              >
                <div className="md:w-1/4">
                  <span className="text-6xl font-headline font-bold text-outline-variant/30 group-hover:text-secondary transition-colors duration-500">
                    {m.grade}
                  </span>
                  <h3 className="text-2xl font-headline font-bold text-primary mt-4">{m.title}</h3>
                </div>
                <div className="md:w-3/4 flex items-center">
                  <p className="text-on-surface-variant text-lg leading-relaxed">{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Classroom Life Gallery */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-headline font-bold text-primary mb-16 text-center">Classroom Life</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[0]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[1]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="rounded-2xl overflow-hidden h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[2]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[3]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[4]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[5]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="rounded-2xl overflow-hidden h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[6]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[7]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Programs CTA */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-surface-container-highest p-1 rounded-3xl">
            <div className="bg-white rounded-[calc(1.5rem-1px)] p-12 flex flex-col md:flex-row justify-between items-center gap-10 shadow-sm">
              <div>
                <h3 className="text-3xl font-headline font-bold text-primary mb-2">Discover Other Academic Tracks</h3>
                <p className="text-on-surface-variant text-lg">Explore our comprehensive linguistic offerings.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-8 py-4 rounded-full border-2 border-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition-all">Khmer Program</button>
                <button className="px-8 py-4 rounded-full border-2 border-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition-all">Chinese Program</button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
