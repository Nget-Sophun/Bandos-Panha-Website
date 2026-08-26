'use client';

import { motion } from 'motion/react';
import { 
  ArrowRight, 
  BookOpen,
  GraduationCap,
  ShieldCheck, 
  Globe, 
  Sparkles, 
  Languages, 
  Download, 
  Edit3, 
  Trophy,
  Image as ImageIcon
} from 'lucide-react';
import { CoreLearningAreasSection, type CoreLearningAreaItem } from '@/components/CoreLearningAreasSection';
import { DevelopmentalMilestonesSection, type DevelopmentalMilestoneItem } from '@/components/DevelopmentalMilestonesSection';
import { ExpandHorizonsSection } from '@/components/ExpandHorizonsSection';
import { LearningApproachSection, type LearningApproachHighlight } from '@/components/LearningApproachSection';
import { ProgramLevelSection, type ProgramLevelItem } from '@/components/ProgramLevelSection';
import { ProgramBenefitsSection, type ProgramBenefitItem } from '@/components/ProgramBenefitsSection';
import { SectionSidebar, type SectionSidebarItem } from '@/components/SectionSidebar';
import { smoothScrollToElementById } from '@/components/smoothScrollToElement';

const curriculumAreas: CoreLearningAreaItem[] = [
  {
    title: 'Literary Analysis & Criticism',
    description: 'Diving deep into classic and contemporary literature to foster critical thinking and cultural empathy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOsl0CUc5JDt6GxEK7WeDDaKwAMvjuv5_E12p8ueffEeGeK7jnLH8O0EeAYpgIosfgvkDExWYs-YtS94TkZjTg-q56dcmGf1K2KDsuxeS2G4DjKCqCOStewZ64AYI5HbFByH2WySx2j0qtpXSzhIL0L2KLI_xIXfBCpfxFi_t_cRRvKfliXrClWP4JQbRviOgTnN5MRnBSWzNsJJBZoTeyn3RrC0yF5aZ62AkpwWbJ78_1EWr6dcKu1eHxd5BpQOLUcHfFRl3VnfE',
  },
  {
    title: 'Academic Writing',
    description: 'Structuring essays, research papers, and technical reporting.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMEWmIl8hcEKLVOGrtKvI9kGOT0VH0Ls-PDsCioDZi3Vci8bkE7EC939C-f7OYDEN_tliiJLJEX5evIMZP_vG7nZiy1_QiPysbknhQF_tmbdSYa5lPKavRKMe7Aw2uboyt3cRhtNK-CviXeBxPLVhf_HMWiFBX4fT1GR3ik2AyhWUH0thuiIbereurKVWAXtd6MMkFkzHS7opeSMWCGt5xiYb00LDGPhUuhtWtao0ab57Ly10e6inVIQ12BvvcppoqnKhlnlcbDCU',
  },
  {
    title: 'Oratory Arts',
    description: 'Mastering the art of persuasion and public presentation.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqrpZokqY13JIDWH5Q2I8hAi2Bc_mleO0EniwxXmtroSD3aE_calnzNApNRyzQIyLHOJdM3Mu6d2JFScfGjpq48_19ZFOZp8TzAVTj8E1GDxk3BpUSNh3fZUUYM8ToAp_kHPC-4mU4R9cMzgpFBW9G_IeTVcj05HmjRmfzBetrsxYSMnWu9-cU4jkjAbGG4fjaL0KJ4lhKnt5HlZtmp144cAc3etgT1mS1ZuNKHSHb_qhi0hh3ANO9XtGoJc3X0kDOnBVLNMr6R88',
  },
  {
    title: 'Digital Literacy',
    description: 'Navigating modern media and information landscapes in English.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkm0lKrc3QJyLdU7ZQXpmTcTBp0ckvV-tvnqF6sO5f40vbq6S1z_vl-JzfOUUnTtwbgQr-qvephG3vBAM9ve8w-YXj3yDBwaUmcqXaYztE9phyGF-Ef19hj6Wva8bgtlDEfEINire-QZh9HqXnlQamZgfaVQ8fWDvwmKlqZhjxL7BB4vmx7FZsEahWTqmNP-TXJAvy7D4H0ON0k7iK0kREuTZkoI6kzFqsJQRaYxwQV7XPbcirtwTO5eXFnIm-EIji35RoiAX1vKc',
  }
];

const milestones: DevelopmentalMilestoneItem[] = [
  {
    label: 'G1-G6',
    title: 'Foundational Mastery',
    description: 'Establishing core phonics, expansive vocabulary, and basic narrative structures. Focusing on conversational fluency and the joy of reading.'
  },
  {
    label: 'G7-G9',
    title: 'Analytical Transition',
    description: 'Introduction to formal academic writing, complex grammar, and thematic exploration in literature. Building independence in research.'
  },
  {
    label: 'G10-G12',
    title: 'Scholarly Sophistication',
    description: 'Advanced rhetoric, critical analysis of global issues, and preparation for university-level English and standardized examinations (IELTS/TOEFL).'
  }
];

const programLevels: ProgramLevelItem[] = [
  {
    id: 'primary',
    title: 'Primary School',
    subtitle: 'Language Foundations',
    icon: <BookOpen />,
    description: 'Students build strong English habits through phonics, vocabulary growth, guided reading, and structured speaking routines that establish confidence in daily classroom communication.',
    features: [
      'Phonics, reading fluency, and vocabulary building',
      'Sentence construction through speaking and writing',
      'Confidence in classroom interaction and storytelling'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNOzAdqHk16fDvQHyBFiyAQZ46ESn-DAc1EgS4gSJqpTtl495IwDA7C3URnGE2LHZOP-4AfZCFZCNeK_yTuhc624r523ElUQuVucKDsrG22COSXsdMsANgrlp4Artw3NnlAs3w2qwkWmbqfGk-IeerRMZXXIGIPeaHCs6ww7Fk8Z_m45sTTc2qMjNiqhU7EtvRJjmrETZQysZnb1XxNA4_Egqy6jeTtHimzvBLy8I2c_p6vWAwN934KTxWZTZu09ZgG2WWiLcTiCw'
  },
  {
    id: 'lower-secondary',
    title: 'Lower Secondary',
    subtitle: 'Academic Transition',
    icon: <Languages />,
    description: 'Learners move into more analytical reading, structured responses, and discussion-based learning so English becomes a tool for interpretation, collaboration, and critical expression.',
    features: [
      'Paragraph writing and guided literary response',
      'Grammar accuracy with close reading strategies',
      'Presentation, dialogue, and collaborative inquiry'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtzHJMY017qYkw_wr_UCXGkDmqO5slDtcZvSR8DsPC3a_OMmFRZ1I4LaBWga0xj9n6l2wozFHf9t6KgdCBvB96ur3orh58ehhojJwtVKiaRpOTx6L8gi5SNYLZ56dz0CXUCV4GPPeQ9rHBgm5zHqbsDV8jzDR9xF3QNCxz-h4krQ8iJhSRsOrNOTwJJwjyKMAM6vVA_gtFeqApSwbaT_kT3AqFvTRvDShY5t9bY42db-ggMRd5OrZDkKDUYr_4r4IKsWhRFbGvKgs'
  },
  {
    id: 'upper-secondary',
    title: 'Upper Secondary',
    subtitle: 'Scholarly Readiness',
    icon: <GraduationCap />,
    description: 'Older students refine advanced writing, argumentation, research, and exam preparation so they can succeed in international academic pathways and university-level expectations.',
    features: [
      'Analytical writing, debate, and evidence-based argument',
      'Independent research and academic presentation skills',
      'Preparation for IELTS, TOEFL, and higher study'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNN5AJSLVj60TWvUUPM7LflIZJTRfEdD28aL9I6vCkI0R672RenYbfnX1vc4ws_Ut8dxjx_IixH6Yi0JJE97vs8JkgN0BlZqx7-o_CSjsaT1CMicowNlQ3cTkXHaTl3cdITf8HZtlpfJI2lVYUsyLNNRjTjjy2NBGaFcJE2Ub45Idg4fMgiFMVTCLa2m90QY24jxGXTyG6acHJP2GPPzeyuG_scRxTDmd4xgH7jV233WifSnwxGQSbAUTQsnaxIbmN8znJNJY05aM'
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

const sidebarItems: SectionSidebarItem[] = [
  { icon: <BookOpen />, label: 'Program Overview', id: 'program-overview' },
  { icon: <Sparkles />, label: 'Reason to study', id: 'why-it-matters' },
  { icon: <GraduationCap />, label: 'What to learn', id: 'curriculum-areas' },
  { icon: <Edit3 />, label: "Program's Level", id: 'program-level' },
  { icon: <Trophy />, label: 'Milestones', id: 'milestones' },
  { icon: <Languages />, label: 'Learning Approach', id: 'learning-approach' },
  { icon: <ShieldCheck />, label: 'Program Benefits', id: 'program-benefits' },
  { icon: <ImageIcon />, label: 'Classroom Life', id: 'classroom-life' },
];

const learningApproachHighlights: LearningApproachHighlight[] = [
  {
    title: 'Immersive Language Use',
    description: 'Students hear, speak, read, and write English every day through discussion, guided reading, collaborative tasks, and authentic classroom routines.'
  },
  {
    title: 'Critical Expression',
    description: 'Debate, presentations, and analytical writing help learners move beyond basic fluency and communicate complex ideas with structure and confidence.'
  },
  {
    title: 'Global Academic Readiness',
    description: 'Research habits, independent thinking, and international academic conventions prepare students for higher study and cross-cultural learning environments.'
  }
];

const programBenefits: ProgramBenefitItem[] = [
  {
    title: 'Expert Educators',
    description: 'Students learn from teachers who combine strong language instruction, academic rigor, and mentoring that builds confidence in every stage of growth.',
    icon: <ShieldCheck className="w-12 h-12 text-secondary-container" />,
  },
  {
    title: 'Academic Confidence',
    description: 'The program strengthens speaking, reading, writing, and analytical thinking so students can participate actively in demanding academic settings.',
    icon: <Languages className="w-12 h-12 text-secondary-container" />,
  },
  {
    title: 'Global Readiness',
    description: 'English fluency opens pathways to international curricula, higher education, and cross-cultural communication with clarity and purpose.',
    icon: <Globe className="w-12 h-12 text-secondary-container" />,
  }
];

export function EnglishGeneralEducation() {
  return (
    <div className="flex min-h-screen bg-surface">
      <SectionSidebar items={sidebarItems} />

      <main className="flex-1 overflow-hidden lg:ml-72">
      {/* Hero Section */}
      <section className="relative min-h-[520px] sm:min-h-[700px] flex items-center overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-20" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuXMNB8ogMt5dCOp2yH3crd2Cmd9FK92kFi0b_Em6Kvsqy-Qj7jXG6a8Dub0VVof8iuDwYNRTm98xDAM5wZ_y_6hQTtS_caDRst9YhR1mGIsL7lgAqCJCsXArea7z6plKFkzr8jIyYWBlsG75lbZ6H6xZCy8j9tv0zNkN4n2yXuFJ3UaEMBJ7qg1qimO5KkhNV6wbGSZgmKnwbKjYM-SKIypf9YT9cnV0HnW9Fiyr-tkc5-3K7odfzK41xENsrncSXPjFGYZDgRLI"
            referrerPolicy="no-referrer"
            alt="Library"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-16 sm:py-20">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-headline font-bold text-primary mb-6 sm:mb-8 leading-tight"
            >
              English General Education Program
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl text-on-surface-variant leading-relaxed font-light mb-10"
            >
              Crafting a structured, future-ready foundation through linguistic mastery and global academic standards. Empowering the next generation of Cambodian scholars.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={() => smoothScrollToElementById('curriculum-areas')}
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
      <section id="program-overview" className="scroll-mt-28 py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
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
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -bottom-4 -right-3 sm:-bottom-6 sm:-right-6 bg-secondary-container p-6 sm:p-8 rounded-2xl shadow-2xl max-w-[260px] sm:max-w-xs"
              >
                <h3 className="text-on-secondary-container font-headline text-2xl font-bold mb-2">Core Foundation</h3>
                <p className="text-on-secondary-container/80 text-sm leading-relaxed">Our English program is more than a language course; it is the cornerstone of our global curriculum.</p>
              </motion.div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-6 leading-tight">A Legacy of Intellectual Growth</h2>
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

      {/* Why It Matters */}
      <section id="why-it-matters" className="scroll-mt-28 py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-4">Why It Matters</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">English is not only a subject here. It is the foundation for confident communication, academic success, and global opportunity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-primary rounded-2xl p-6 sm:p-10 flex flex-col justify-end min-h-[320px] text-white relative overflow-hidden group">
              <div className="relative z-10">
                <Globe className="text-secondary-container text-5xl mb-6" />
                <h3 className="text-2xl sm:text-3xl font-headline font-bold mb-4">Global Communication</h3>
                <p className="text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed">Students build the fluency and confidence to express ideas clearly in discussions, presentations, collaboration, and cross-cultural academic settings.</p>
              </div>
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 group-hover:scale-110 transition-transform duration-700"></div>
            </div>
            <div className="bg-secondary-container text-on-secondary-container p-6 sm:p-10 rounded-2xl flex flex-col justify-center">
              <Languages className="text-4xl mb-6" />
              <h3 className="text-2xl font-headline font-bold mb-4">Cross-Cultural Literacy</h3>
              <p className="text-lg opacity-90">Through literature, dialogue, and context-rich learning, students understand how language connects cultures, ideas, and communities.</p>
            </div>
            <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-outline-variant/20">
              <ShieldCheck className="text-4xl mb-6 text-primary" />
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">Academic Excellence</h3>
              <p className="text-on-surface-variant">Strong English proficiency supports success in research, examinations, and university pathways shaped by international expectations.</p>
            </div>
            <div className="md:col-span-2 bg-white p-6 sm:p-10 rounded-2xl flex items-center gap-6 sm:gap-10 border border-outline-variant/20 shadow-sm">
              <div className="flex-1">
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">Confidence for the Future</h3>
                <p className="text-on-surface-variant text-lg">From debate and analytical writing to collaboration and leadership, students learn to communicate with clarity, empathy, and independence.</p>
              </div>
              <div className="hidden sm:block w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-surface-container-low">
                <img
                  alt="English classroom"
                  className="w-full h-full object-cover"
                  src={galleryImages[0]}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoreLearningAreasSection
        id="curriculum-areas"
        title="Core Learning Areas"
        description="Our English curriculum balances communication, analysis, expression, and digital fluency so students grow into confident global learners."
        items={curriculumAreas}
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-surface-container-low"
        containerClassName="max-w-7xl mx-auto px-5 sm:px-8"
      />

      <ProgramLevelSection
        id="program-level"
        title="Level for our English General Program"
        items={programLevels}
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-surface"
        containerClassName="max-w-7xl mx-auto px-5 sm:px-8"
      />

      <DevelopmentalMilestonesSection
        id="milestones"
        title="Developmental Milestones"
        description="Our program evolves as the student grows, moving from concrete understanding to abstract reasoning."
        items={milestones}
      />

      <LearningApproachSection
        id="learning-approach"
        title="Learning Approach"
        description="Our English program combines immersive practice, structured literacy, and guided discussion so students build fluency with clarity, confidence, and academic purpose."
        highlights={learningApproachHighlights}
        image={galleryImages[4]}
        imageAlt="English learning environment"
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-surface-container-highest"
        containerClassName="max-w-7xl mx-auto px-5 sm:px-8"
      />

      <ProgramBenefitsSection
        id="program-benefits"
        items={programBenefits}
        sectionClassName="scroll-mt-28 py-14 sm:py-24 bg-primary text-white"
        containerClassName="max-w-7xl mx-auto px-5 sm:px-8"
      />

      {/* Classroom Life Gallery */}
      <section id="classroom-life" className="scroll-mt-28 py-14 sm:py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-12 sm:mb-16 text-center">Classroom Life</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            <div className="space-y-3 sm:space-y-6">
              <div className="rounded-2xl overflow-hidden h-44 sm:h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[0]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-36 sm:h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[1]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
            <div className="space-y-3 sm:space-y-6 pt-6 sm:pt-12">
              <div className="rounded-2xl overflow-hidden h-36 sm:h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[2]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-44 sm:h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[3]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
            <div className="space-y-3 sm:space-y-6">
              <div className="rounded-2xl overflow-hidden h-44 sm:h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[4]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-36 sm:h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[5]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
            <div className="space-y-3 sm:space-y-6 pt-6 sm:pt-12">
              <div className="rounded-2xl overflow-hidden h-36 sm:h-56 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[6]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
              <div className="rounded-2xl overflow-hidden h-44 sm:h-72 shadow-md group">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={galleryImages[7]} referrerPolicy="no-referrer" alt="Gallery" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExpandHorizonsSection currentProgram="english" />

      </main>
    </div>
  );
}
