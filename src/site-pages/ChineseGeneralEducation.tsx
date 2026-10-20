'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Baby,
  Download,
  Globe, 
  GraduationCap,
  Handshake, 
  Languages, 
  Palmtree, 
  ArrowRight, 
  BookOpen,
  ShieldCheck,
  Trophy,
  Users,
  Sparkles,
  Edit3,
  Expand,
  Image as ImageIcon
} from 'lucide-react';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import { CoreLearningAreasSection, type CoreLearningAreaItem } from '@/components/CoreLearningAreasSection';
import { DevelopmentalMilestonesSection, type DevelopmentalMilestoneItem } from '@/components/DevelopmentalMilestonesSection';
import { LearningApproachSection, type LearningApproachHighlight } from '@/components/LearningApproachSection';
import { ProgramLevelSection, type ProgramLevelItem } from '@/components/ProgramLevelSection';
import { ProgramBenefitsSection, type ProgramBenefitItem } from '@/components/ProgramBenefitsSection';
import { ExpandHorizonsSection } from '@/components/ExpandHorizonsSection';
import { SectionSidebar, type SectionSidebarItem } from '@/components/SectionSidebar';
import { smoothScrollToElementById } from '@/components/smoothScrollToElement';

const curriculumAreas: CoreLearningAreaItem[] = [
  {
    title: 'Calligraphy',
    description: 'Developing mindfulness, precision, and artistic appreciation through the stroke of the brush.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtC-cpQWomgDmiKFSd_GyFaCr2uSttOx4wJIuPdYWQb31a1bVIhY46xQKO5egVEcQBssQ4dRmZ1F5m9INgF_wB4_R8HdCoc5z61Wcdg40aIAAcdPhBKMo_-5buBGl0GD7_ny0eT4bZ8vQR9NHYMqBuorrATJU7izamfnokqpLWFtt7RHJzzJeaOv2_BO0fiRm4D8NZCFlxK4GIfjZHLTYu9zyt9_iBIXhb4_zAwYZ09GmkTyM5pb9gC-m1G8Jj_OwVu2zsasTb6rc',
  },
  {
    title: 'Mandarin Literature',
    description: 'Connecting with classic and contemporary works that define literary tradition.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsGQtkYyUkJ6cepM8hk_iQUwOBoGSE92ylcVUBierPLgiwQErvlAOW2HPI-3nVOMttQmNxo5zxEseqq-A3R_fRB8TPx2Dp6FYi2LB1v_nSV-2TwXHP4oS6fYh35FyTHLl8dQ2_Cy183tLRnppvuuy9ujGHE-nkyLb6scWW9ifo6WgvsiJIDfTpeOXn3EPxwvTELu7Gn7sXInmIQHYZ79aAjXq7VJViSwnyK1fpTyH7LJxBFWTUpr2iSek5N0oCwuucywb_EDv5aHk',
  },
  {
    title: 'Business Communication',
    description: 'Equipping students with professional terminology and commercial context.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBH6I_4go8GDma1ZHjC3XfT6yJDB_QsIofwxNokzajLYtunzCE9_M_JSWl-0-WyyF4RO1Eckk7lXilJm-iw6bgeNyzV5vM0icNXXV-bzdc4oFdAFYZL2ZrqNe89As3ykidxeNc0bvff1AX1dFhncZDmvUNAv2f-I9LMNyCPeSl7RjaPy2IdBvQPnZOctKWxHCcnVTSQgpqwz6EMgFLGLgubUeCSM5pqFz_VOT8kJ2AQpbLytHjz18DqN1qJ3p1CXA2LLudlAUOs8HA',
  },
  {
    title: 'Asian History',
    description: 'Analyzing the historical narratives that have shaped modern geopolitics and culture.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFdHDDwIn5LgPSLJ6X6feQ2j6q7l-n8bMH9_ws9K3wKz5CM2NIyqLvDvS3Zbax-Z-bhXOdT26edeVWbBuXvhOZF6DCCjfnRBJOnSqpZ0N1KIsZa6pznrKTsV4PcMI3mKaHmHI0rXVz8LcI_ZhNMm6AT9aPF3Ub12pHkNxfUxZBWBstJu16A4Z-M4htpXLvFIfFzTErAsY1Pipz6SV0SxSuDadLktmYJMaR1tzv_NOXGn0FkiDzUM80PmqEQtcmbc6M-6z0gTciHR8',
  },
];

const galleryImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAsGQtkYyUkJ6cepM8hk_iQUwOBoGSE92ylcVUBierPLgiwQErvlAOW2HPI-3nVOMttQmNxo5zxEseqq-A3R_fRB8TPx2Dp6FYi2LB1v_nSV-2TwXHP4oS6fYh35FyTHLl8dQ2_Cy183tLRnppvuuy9ujGHE-nkyLb6scWW9ifo6WgvsiJIDfTpeOXn3EPxwvTELu7Gn7sXInmIQHYZ79aAjXq7VJViSwnyK1fpTyH7LJxBFWTUpr2iSek5N0oCwuucywb_EDv5aHk',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBtC-cpQWomgDmiKFSd_GyFaCr2uSttOx4wJIuPdYWQb31a1bVIhY46xQKO5egVEcQBssQ4dRmZ1F5m9INgF_wB4_R8HdCoc5z61Wcdg40aIAAcdPhBKMo_-5buBGl0GD7_ny0eT4bZ8vQR9NHYMqBuorrATJU7izamfnokqpLWFtt7RHJzzJeaOv2_BO0fiRm4D8NZCFlxK4GIfjZHLTYu9zyt9_iBIXhb4_zAwYZ09GmkTyM5pb9gC-m1G8Jj_OwVu2zsasTb6rc',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAGDZE8ANZGg3h_QsDBl1MBalpR_AbSSXvblr0vnyiY65bP3y_OR72GIE51NZXFiLO4ZT9s-jGnBriaNYJRRgtsn9-rkpsdrZxOAeWc61tuXEzeaXRwgi6E99i5Ru_slBsLNhL0OzO9T6IL7BHrdRLLIPkt7OYqmxnMXRN2bckYf0h0cw5Odjea9kVIcZwmevFhzmuGOITFxTdqqidCtYzNBzy9VTIk-2irQnNKerdwr2oKJ-yxfktcWuZYZ-3jHU4yDpHn7vgFVRQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCFdHDDwIn5LgPSLJ6X6feQ2j6q7l-n8bMH9_ws9K3wKz5CM2NIyqLvDvS3Zbax-Z-bhXOdT26edeVWbBuXvhOZF6DCCjfnRBJOnSqpZ0N1KIsZa6pznrKTsV4PcMI3mKaHmHI0rXVz8LcI_ZhNMm6AT9aPF3Ub12pHkNxfUxZBWBstJu16A4Z-M4htpXLvFIfFzTErAsY1Pipz6SV0SxSuDadLktmYJMaR1tzv_NOXGn0FkiDzUM80PmqEQtcmbc6M-6z0gTciHR8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBH6I_4go8GDma1ZHjC3XfT6yJDB_QsIofwxNokzajLYtunzCE9_M_JSWl-0-WyyF4RO1Eckk7lXilJm-iw6bgeNyzV5vM0icNXXV-bzdc4oFdAFYZL2ZrqNe89As3ykidxeNc0bvff1AX1dFhncZDmvUNAv2f-I9LMNyCPeSl7RjaPy2IdBvQPnZOctKWxHCcnVTSQgpqwz6EMgFLGLgubUeCSM5pqFz_VOT8kJ2AQpbLytHjz18DqN1qJ3p1CXA2LLudlAUOs8HA'
];

const progressionPaths: ProgramLevelItem[] = [
  {
    id: 'preschool',
    title: 'Preschool',
    subtitle: 'Language Discovery',
    icon: <Baby />,
    description: 'Linguistic play and sensory immersion help young learners build confidence with Mandarin sounds, rhythm, and early character awareness through joyful routines.',
    features: [
      'Pinyin through songs, stories, and games',
      'Listening and speaking immersion every day',
      'Character awareness through sensory play'
    ],
    image: galleryImages[0]
  },
  {
    id: 'primary',
    title: 'Primary',
    subtitle: 'Core Literacy',
    icon: <BookOpen />,
    description: 'The primary years establish strong Mandarin literacy with careful progression in character recognition, sentence structure, reading fluency, and expressive communication.',
    features: [
      'Character recognition and sentence building',
      'Calligraphy, reading fluency, and vocabulary growth',
      'Practical communication in school life'
    ],
    image: galleryImages[2]
  },
  {
    id: 'secondary',
    title: 'Secondary',
    subtitle: 'Applied Mastery',
    icon: <GraduationCap />,
    description: 'Secondary students move into advanced composition, cultural analysis, and specialized subjects that prepare them for higher education and regional professional opportunities.',
    features: [
      'Advanced composition and analytical reading',
      'Business, history, and cross-cultural studies',
      'Readiness for university and global commerce'
    ],
    image: galleryImages[4]
  }
];

const sidebarItems: SectionSidebarItem[] = [
  { icon: <BookOpen />, label: 'Program Overview', id: 'program-overview' },
  { icon: <Sparkles />, label: 'Reason to study', id: 'why-it-matters' },
  { icon: <GraduationCap />, label: 'What to learn', id: 'learning-areas' },
  { icon: <Edit3 />, label: "Program's Level", id: 'academic-progression' },
  { icon: <Trophy />, label: 'Milestones', id: 'milestones' },
  { icon: <Languages />, label: 'Learning Approach', id: 'learning-approach' },
  { icon: <ShieldCheck />, label: 'Program Benefits', id: 'program-benefits' },
  { icon: <ImageIcon />, label: 'Classroom Life', id: 'life-at-bandos-panha' },
];

const milestones: DevelopmentalMilestoneItem[] = [
  {
    label: 'PS-K',
    title: 'Sound & Symbol Discovery',
    description: 'Children begin with listening confidence, tone awareness, and joyful recognition of Mandarin sounds and symbols through songs, stories, and guided repetition.'
  },
  {
    label: 'G1-G6',
    title: 'Literacy & Expression',
    description: 'Primary students develop reading fluency, character recognition, sentence construction, and confident speaking through calligraphy, storytelling, and classroom interaction.'
  },
  {
    label: 'G7-G12',
    title: 'Applied Mandarin Mastery',
    description: 'Secondary learners use Mandarin for deeper analysis, cultural understanding, and future-facing communication connected to higher education, leadership, and regional commerce.'
  }
];

const learningApproachHighlights: LearningApproachHighlight[] = [
  { title: 'Holistic Growth', description: 'Focusing on emotional intelligence alongside academic success.' },
  { title: 'Critical Thinking', description: 'Encouraging students to analyze and question from multiple perspectives.' },
  { title: 'Global Readiness', description: 'Certifications and standards recognized by international institutions.' }
];

const programBenefits: ProgramBenefitItem[] = [
  {
    title: 'Expert Faculty',
    description: 'Our educators are native-level speakers with international teaching certifications and deep cultural expertise.',
    icon: <ShieldCheck className="w-12 h-12 text-secondary-container" />,
  },
  {
    title: 'Multilingual Advantage',
    description: 'Students achieve mastery in Mandarin while maintaining excellence in their Khmer and English curricula.',
    icon: <Users className="w-12 h-12 text-secondary-container" />,
  },
  {
    title: 'Global Readiness',
    description: 'Preparing students to navigate the complexities of a multi-polar world with confidence and grace.',
    icon: <Sparkles className="w-12 h-12 text-secondary-container" />,
  }
];

export function ChineseGeneralEducation() {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  return (
    <div className="flex min-h-screen bg-surface">
      <SectionSidebar items={sidebarItems} />

      <main className="flex-1 overflow-hidden lg:ml-72">
      {/* Hero Section */}
      <section className="relative min-h-[520px] sm:h-[700px] flex items-center overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Library"
            className="w-full h-full object-cover opacity-20"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuXMNB8ogMt5dCOp2yH3crd2Cmd9FK92kFi0b_Em6Kvsqy-Qj7jXG6a8Dub0VVof8iuDwYNRTm98xDAM5wZ_y_6hQTtS_caDRst9YhR1mGIsL7lgAqCJCsXArea7z6plKFkzr8jIyYWBlsG75lbZ6H6xZCy8j9tv0zNkN4n2yXuFJ3UaEMBJ7qg1qimO5KkhNV6wbGSZgmKnwbKjYM-SKIypf9YT9cnV0HnW9Fiyr-tkc5-3K7odfzK41xENsrncSXPjFGYZDgRLI"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-headline font-bold text-primary mb-6 leading-tight"
            >
              Chinese General Education Program
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl text-on-surface-variant font-light leading-relaxed mb-8 max-w-xl"
            >
              Empowering students with multilingual proficiency and a gateway to future opportunities in the regional economy.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={() => smoothScrollToElementById('academic-progression')}
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
              >
                Explore Curriculum
                <ArrowRight />
              </button>
              <button className="bg-white border border-outline-variant/20 text-primary px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2 hover:bg-surface-container-high transition-colors">
                Download Brochure
                <Download />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section id="program-overview" className="scroll-mt-28 py-14 sm:py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary leading-tight">A Legacy of Wisdom, A Future of Opportunity</h2>
                <p className="text-lg text-on-surface-variant leading-relaxed">
                  Our Chinese General Education Program is a meticulously structured, future-ready pathway integrated within Bandos Panha's prestigious 9-campus network. We bridge centuries of cultural heritage with contemporary academic rigour.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-8">
                <div className="p-6 sm:p-8 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                  <span className="text-4xl sm:text-5xl font-headline font-bold text-primary block mb-2">9+</span>
                  <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Modern Campuses</span>
                </div>
                <div className="p-6 sm:p-8 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                  <span className="text-4xl sm:text-5xl font-headline font-bold text-primary block mb-2">100%</span>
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
                animate={{ opacity: 1, x: 0 }}
                className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl hidden md:block max-w-xs border border-outline-variant/10"
              >
                <p className="text-primary italic font-headline text-lg leading-snug">"Preparing students for the next century of Asian leadership."</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Program Matters */}
      <section id="why-it-matters" className="scroll-mt-28 py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary">Why This Program Matters</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Cultivating a generation that moves seamlessly between borders and cultures.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[280px]">
            <div className="md:col-span-2 bg-primary p-6 sm:p-12 rounded-3xl flex flex-col justify-end text-white relative overflow-hidden group">
              <div className="relative z-10">
                <Languages className="text-secondary-container w-12 h-12 mb-6" />
                <h3 className="text-2xl sm:text-3xl font-headline font-bold mb-4">Regional Economic Integration</h3>
                <p className="text-white/80 max-w-md text-lg leading-relaxed">Positioning students at the heart of the world's fastest-growing economic corridor through linguistic fluency and cultural literacy.</p>
              </div>
              <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700"></div>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-outline-variant/20 flex flex-col justify-center shadow-sm group hover:shadow-md transition-shadow min-h-[220px] md:min-h-0">
              <Handshake className="text-primary w-10 h-10 mb-6" />
              <h3 className="text-xl font-headline font-bold text-primary mb-3">Commerce Communication</h3>
              <p className="text-on-surface-variant leading-relaxed">Mastering the high-level etiquette and technical language required for global trade and negotiation.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-outline-variant/20 flex flex-col justify-center shadow-sm group hover:shadow-md transition-shadow min-h-[220px] md:min-h-0">
              <Palmtree className="text-primary w-10 h-10 mb-6" />
              <h3 className="text-xl font-headline font-bold text-primary mb-3">Cultural Immersion</h3>
              <p className="text-on-surface-variant leading-relaxed">Beyond vocabulary, we teach the values, philosophy, and history that shape the Asian mindset.</p>
            </div>
            <div className="md:col-span-2 bg-emerald-900/5 p-6 sm:p-12 rounded-3xl flex flex-col justify-center overflow-hidden relative group border border-emerald-900/10 min-h-[220px] md:min-h-0">
              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-4">Global Readiness</h3>
                <p className="text-on-surface-variant max-w-md text-lg leading-relaxed">Our graduates don't just speak Mandarin; they understand the global landscape they are destined to lead.</p>
              </div>
              <Globe className="absolute -right-8 -bottom-8 text-emerald-900/5 w-64 h-64 leading-none select-none" />
            </div>
          </div>
        </div>
      </section>

      <CoreLearningAreasSection
        id="learning-areas"
        title="Core Learning Areas"
        description="The Mandarin program combines language mastery, cultural literacy, and applied communication to prepare students for academic success across the region."
        items={curriculumAreas}
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-surface"
        containerClassName="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12"
      />

      <ProgramLevelSection
        id="academic-progression"
        title="Level for our Chinese General Program"
        items={progressionPaths}
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-surface-container-low"
        containerClassName="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12"
      />

      <DevelopmentalMilestonesSection
        id="milestones"
        title="Developmental Milestones"
        description="Students progress from early Mandarin discovery to confident literacy and applied communication, with each stage preparing them for deeper mastery."
        items={milestones}
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-surface"
        containerClassName="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12"
      />

      <LearningApproachSection
        id="learning-approach"
        title="Learning Approach"
        description="We utilize an immersive, student-centered methodology that builds confidence and natural fluency. Rather than rote memorization, we focus on interactive inquiry and practical application."
        highlights={learningApproachHighlights}
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuD3dSMAL5Fu3A_anaZx7WUCsc13lqtL_l5a4QupLLRWicGAQj3VAc1guZMCSh1u3Ou_74C1NFplNGagDbl_QUw4tZZRQJiCYhXHr0yId8LMaX1JWxBzsvBnSiKTDHOysYLcnQG5olnqd6YTLwU4jFDllR0n3N8r3tH0qn3-ws6RIXDuC0MT627Aj1U0XLSynXlbz8cO7--Y-lQpO8xqcfVCkDojdfv0NbQpD71YTlPxnAeF4y_Qae5Hdrs21U5VvUhochxCOGi8q3c"
        imageAlt="Interactive learning"
      />

      <ProgramBenefitsSection id="program-benefits" items={programBenefits} />

      {/* Life at Bandos Panha */}
      <section id="life-at-bandos-panha" className="scroll-mt-28 py-14 sm:py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary text-center mb-12 sm:mb-16">Life at Bandos Panha</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {galleryImages.map((img, idx) => (
              <div
                aria-label={`View full photo ${idx + 1}`}
                className="overflow-hidden rounded-3xl bg-surface-container shadow-sm group relative cursor-pointer border border-outline-variant/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl aspect-[4/3]"
                key={idx}
                onClick={() => setActiveLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveLightboxIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <img 
                  alt={`Gallery photo ${idx + 1}`} 
                  className="w-full h-full object-cover object-center hover:scale-105 transition-all duration-700" 
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={img}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between text-white">
                    <span className="text-xs sm:text-sm font-semibold truncate pr-2 font-headline">{`Chinese Program • Photo ${idx + 1}`}</span>
                    <span className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white shrink-0 hover:bg-white/30 transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ImageLightboxModal
          currentIndex={activeLightboxIndex ?? 0}
          images={galleryImages.map((url, idx) => ({
            url,
            alt: `Chinese Program Photo ${idx + 1}`,
          }))}
          isOpen={activeLightboxIndex !== null}
          onClose={() => setActiveLightboxIndex(null)}
          onNavigate={(index) => setActiveLightboxIndex(index)}
        />
      </section>

      <ExpandHorizonsSection
        currentProgram="chinese"
        containerClassName="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12"
      />

      </main>
    </div>
  );
}
