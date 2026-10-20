'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Download,
  GraduationCap, 
  Baby, 
  BookOpen, 
  Edit3,
  Image as ImageIcon, 
  ArrowRight, 
  Castle, 
  Languages, 
  ShieldCheck, 
  Sparkles,
  Trophy,
  Expand
} from 'lucide-react';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import { CoreLearningAreasSection, type CoreLearningAreaItem } from '@/components/CoreLearningAreasSection';
import { DevelopmentalMilestonesSection, type DevelopmentalMilestoneItem } from '@/components/DevelopmentalMilestonesSection';
import { ExpandHorizonsSection } from '@/components/ExpandHorizonsSection';
import { LearningApproachSection, type LearningApproachHighlight } from '@/components/LearningApproachSection';
import { ProgramLevelSection, type ProgramLevelItem } from '@/components/ProgramLevelSection';
import { ProgramBenefitsSection, type ProgramBenefitItem } from '@/components/ProgramBenefitsSection';
import { SectionSidebar, type SectionSidebarItem } from '@/components/SectionSidebar';
import { smoothScrollToElementById } from '@/components/smoothScrollToElement';

const sidebarItems: SectionSidebarItem[] = [
  { icon: <BookOpen />, label: 'Program overview', id: 'program-overview' },
  { icon: <Sparkles />, label: 'Reason to study', id: 'why-it-matters' },
  { icon: <GraduationCap />, label: 'What to learn', id: 'core-learning-areas' },
  { icon: <Edit3 />, label: "Program's Level", id: 'pathways-of-growth' },
  { icon: <Trophy />, label: 'Milestones', id: 'milestones' },
  { icon: <Languages />, label: 'Learning Approach', id: 'learning-approach' },
  { icon: <ShieldCheck />, label: 'Program Benefits', id: 'program-benefits' },
  { icon: <ImageIcon />, label: 'Classroom Life', id: 'life-at-bandos-panha' },
];

const coreLearningAreas: CoreLearningAreaItem[] = [
  {
    title: 'Mathematics',
    description: 'Developing logical reasoning and problem-solving through advanced numeracy concepts.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZw_owXsibcEzwFJYpz5Fpm3MUEAGLD3JyvNtlBoGSvNiv4LxkJ2wiNf8gLP79PcAT2i3wYho96odUP4CHFssYN7EbQIOvP3WAEN_ohUAqPBMlfVjohe0I41tJRWiHtPO5P5BY1nQbmbakkEJGCK2CBpRxiKZ0ZMRy6CrvzZbFak0NPHwFGJ1grIS6piyaTu_duCkIiPF8LX79tDwVbW0NjXxo5tU0MNfgpCKg5YfdsIgP40QUtaq6SfLWKZaQR2K33YR38Fo2bKE'
  },
  {
    title: 'Science & Tech',
    description: 'Exploration of the natural world through experimentation and digital literacy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrdo-BG7pRsOtgDX7FybbKxnKIZso7Dia6Ql4CmRJRDvt3-6Esbt1lkSB7uV1RynksYBrXz0uwu74Fd9hJSJw79A01KQ_ZjbRr_hX53he0elSlSVZ-Tdu0MTKSQSH9pX_OZGHKRcuYP5T_6mU7BIMm9c0wNxw953ZCrrHNSlZD1P2PQBCubKZHgzLQAOtb0OCA6ZpRc2aHINXXsfyHO4vBlo-T6YZORfSXsY1x90Ctt_3l587gxA1vjkGXxmU8QdACMTdhFe8I-BI'
  },
  {
    title: 'Khmer Literature',
    description: 'Deep dive into classic and modern Khmer prose, poetry, and linguistic structures.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5veJ8O7xVHFFa7Qwyt_igt4xJsU_xP1HLmANtI5FCR9JVpGgy0xdbhX335dj9Y7FaXABgaoiXR6SjGByC6Z6PgcfsNMXUplGHHc74D1G5TZTn8Kv0npshBkaHdJkayIjxH8DtfK79MVs6ejukn9XJyPDUkXfi46blJXMUdBr8D6n2t-BdG3QJL5vUHPiIUrXpk8mZKlvuNhD7YU68RBDdlurswNtPVveaCWavRmuZmBK6JiPIXZO8E0t74EeGmKmAxi0_b6OiGRg'
  },
  {
    title: 'Social Studies',
    description: 'Understanding history, geography, and civic duties within the Cambodian context.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqI2ECpcWghzP8VAj-Fvc4QAHxK_8kkG0ai20E8GTN-BPozokcrC3MrTD4fB_bxRbQXxjTRtFXjtQwc-2nvbD1dKM0FL-488NS-VRXODd3xi_m5kVgWwnL_UXxGoZyfiL_ZvxEbFAnSYA8sKn4TkJNCqdYIyH72gYrZ_q5fCJmHdc1t7XwKifo_6LJzviJANsHDWZWP-jsQBqJ4lB-T4KtjseciKLClAv0PgfR9aaxf0czZRMq4tZN72R8T6gRNG6BLCNAr3uvQ3k'
  }
];

const pathways: ProgramLevelItem[] = [
  {
    id: 'preschool',
    title: 'Preschool Education',
    subtitle: 'Foundational Curiosity',
    icon: <Baby />,
    description: 'Our preschool program focuses on play-based learning and social-emotional development. We introduce basic Khmer literacy and numeracy through engaging activities that spark lifelong curiosity.',
    features: [
      'Motor skill development',
      'Social interaction & etiquette',
      'Introduction to Khmer alphabet'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfRg92NVp2EMevCIfIWOsbZhgz_5hEdiQW8oLH_lrRfb2ZXc2dPhV7IcWGKQNn9C_qnXyBS84mjtJRVai3KAQMyBWSXZlYES6dE4FiN61Z6dArU70FjGrQ4_DXY8nJJ6vw6GSQwOE_0RgwmVPYeAWajlz2ptj3IUKhq_Yy3q3kSE4f9OkTDCiaTl3n_dW5wM70J0J-ItJTM5ShMqnEji_6CUqu6gAy-79xxGOUjeeVx3OD65EINyzMn1AGZPTsE6Y9lT3yHdyh3aQ'
  },
  {
    id: 'primary',
    title: 'Primary School',
    subtitle: 'Core Competency',
    icon: <BookOpen />,
    description: 'The primary years focus on building a strong academic foundation. Students master core subjects while developing critical thinking and collaborative skills in a supportive environment.',
    features: [
      'Advanced literacy and numeracy',
      'Scientific inquiry basics',
      'Cultural and ethical studies'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvOiOUjnoOCJ5aCodaQ13JNw_PCXOVWRIsCXhc8ghEq7YRtZoI1LdszYJsTbT0VIx1JqZ0hosM_4VLzjVTa_isbagLOKbAP7Dlgqef5gceiTjP2pMLCTfFqSf6gc75fUupoH1SX-djMt24Z5EXx9wWhEi3NCebnlIu6v7pcuMP1ltt6Krwk9XupDT3ztssY1dNL_Q6g-79jGQN8-gUjLFKKd_W9vmwCmWVVSd14WCUSfYM7BoxUxIy32zUAYD2-Hk3nN5pzY1hs78'
  },
  {
    id: 'secondary',
    title: 'Secondary School',
    subtitle: 'Academic Mastery',
    icon: <GraduationCap />,
    description: 'Our secondary program prepares students for national examinations and higher education. We emphasize specialized knowledge, research skills, and leadership development.',
    features: [
      'Specialized subject tracks',
      'Exam preparation focus',
      'Career and university guidance'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArI8DviQmJXyA2dIP-bFeYccjK9Fe5Q17G-gUtAGF6Lioc-CUuUTjcu5h-Tw081NVj93rHn5Qfq6_jHTgHhtuTKlzf-jaoFEpeQ3A66XfJ96vptoTc6VOEuONopFXg4NKaVkywsX5tdNHvm0MY5h4Hp3XGuzxQBn31-ZJruGwKS66kfxewSxwXZL0-Nr6NWFsCAkzRhuUtd_h0dKtOK1CCyRxIs2xHIiwUwucjpmj-NVzRrPozTOS7nUwiUN-SrLxiPsk8WGPapDQ'
  }
];

const galleryImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDjIZOgFtmXAcnbfQmNLdH-Lm6Hp3fCYlqKsEJ0lYvHLIXrvjPfyVsAtBFluZdJWDJAHtaqRtwsnKJd7NxUR6nSKb8suRJ9YuzQ3qA3XBBpcPebCzwNtkpZPHmwALCcHHC-oqmNKqn9lGsxsZNUF_HdbHuzGG00-RCKy0OuQuWUDEzQq3xXQCYv0BeOcqxJVnV6WnryCdPz7Wx17IAWaWe7Pwir6fKlkkrxzkFvs9KXEiE9BkUhBXLQcJEMCG75AE3pVSLGJP4dOmI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDSaqXlUTJZKRNrHWJXmi4LmHsmqM0eV6qS3j53DI3zbVLNaR47_9A-Df2XYowot5dqr8FFutYXyBaBuipL4OQZJxxGf6-MyPZpYWKXZOwrlnnF6-BCubZ8-S9nIa4XV4aJLmeOEMRHOLCEDAD3-mIGD-Ar365NyQNr-bim4N2Q2kYtLztpeoityMXfKaT6S34Amd5t0IMrA3qtAW708czOFN-FaddstCWZKyALCK08BGtXxt3MnyaqtluA3zvcIC2RNBFza-tzszY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDP1oHhKDNbsrCsHaQse8VwYBCz-achXId8oss08BWjU3-N8RN5WJD-qJ1kjJSDbB_DM3Tz5rC5aDU2Q30Jgh0QN5e4B-NM-IFtvy1YoyDdy5nYsguPltIe4D4uWBFmTtKbZlySxyOdk00Oo6T6teaPeLqmfXdCisM8Sxd9LL2xjNZHFaX1KRwhgQQxGanZCvi2M1TodzOCYkTdOl_Cqy3tQrv0eMLF7ICt9rcZGtAV00VcJ6261__SoBnP-3cLxOYqD4a11ZmOyn4',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAcLUUqxU-Tfq2SZoziMlLcTl06eqZAMDpWqg-5BkpJAzpP3B-TsTHsNMYPS42WAFApcJ5h3p_jlgj3E8bnkexbnc2nl1SMz8b9aglU9JlZ1T07UPhWJybtLLBpFV8gM7VtVFt4ZGCQmqLzlWsEC_iSAukNEIbISu_VfeB_fqxSUgKYdz1qywqNfD00cqeXhqh9fatJZzSf3yM1Yj9oa5B9PRXo2nlfv6vFgv5RV5YzU9nGgBzFb3CwtOqH0BZVLJkvDzTugBWYmDc',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBxrEhElBdoh1uKKWb-Hcg7i8vdzVL0rwhN1c_iRv2d2pT61BIJc1-chInWxP_RX5_HLhaAb-BTqpm3JDR-G_-MLCBe-4bJVhTQuPjUEuV6zRjTyREHJ-87IRkem0zHlecMRb3oOpScNqI-MjTEV9gkWLdTk_Kb2cd9A4RDMX0GHd2y097Oul-EJ1YfrK-nBOrdfLbh2GQkVxUViI2oGvrUWYy-ZllpD6zFkZt46I0Me5f-Z5pqWb96fXOQ40-Y2ihwjC-BliPKpTo',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuArI8DviQmJXyA2dIP-bFeYccjK9Fe5Q17G-gUtAGF6Lioc-CUuUTjcu5h-Tw081NVj93rHn5Qfq6_jHTgHhtuTKlzf-jaoFEpeQ3A66XfJ96vptoTc6VOEuONopFXg4NKaVkywsX5tdNHvm0MY5h4Hp3XGuzxQBn31-ZJruGwKS66kfxewSxwXZL0-Nr6NWFsCAkzRhuUtd_h0dKtOK1CCyRxIs2xHIiwUwucjpmj-NVzRrPozTOS7nUwiUN-SrLxiPsk8WGPapDQ'
];

const milestones: DevelopmentalMilestoneItem[] = [
  {
    label: 'PS-K',
    title: 'School Readiness',
    description: 'Young learners build comfort with Khmer sounds, classroom routines, early number sense, and social confidence through structured play and guided discovery.'
  },
  {
    label: 'G1-G6',
    title: 'Foundational Fluency',
    description: 'Students strengthen Khmer reading, writing, numeracy, and subject understanding while developing discipline, curiosity, and a steady academic routine.'
  },
  {
    label: 'G7-G12',
    title: 'National Readiness',
    description: 'Secondary learners deepen subject mastery, analytical thinking, and examination preparation so they are ready for higher study, leadership, and civic contribution.'
  }
];

const learningApproachHighlights: LearningApproachHighlight[] = [
  {
    title: 'Active Understanding',
    description: 'Teachers guide students beyond memorization through questioning, discussion, and classroom activities that strengthen real understanding of core subjects.'
  },
  {
    title: 'Cultural Grounding',
    description: 'Lessons connect Khmer language, history, and values to everyday learning so students grow with academic discipline and a strong sense of identity.'
  },
  {
    title: 'Exam & Life Readiness',
    description: 'Students build study habits, independent thinking, and responsible learning behaviors that support success in national assessments and future study.'
  }
];

const programBenefits: ProgramBenefitItem[] = [
  {
    title: 'National Standards',
    description: 'Students learn through a program aligned with MoEYS expectations, building strong academic discipline and dependable preparation for national assessment.',
    icon: <ShieldCheck className="w-12 h-12 text-secondary-container" />,
  },
  {
    title: 'Khmer Identity',
    description: 'Daily learning strengthens Khmer language, history, and values so students grow with pride in their heritage and a clear cultural foundation.',
    icon: <Languages className="w-12 h-12 text-secondary-container" />,
  },
  {
    title: 'Future Readiness',
    description: 'The program prepares learners for higher study, responsible citizenship, and broader academic pathways through steady mastery of essential subjects.',
    icon: <GraduationCap className="w-12 h-12 text-secondary-container" />,
  }
];

export function KhmerGeneralEducation() {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  return (
    <div className="flex min-h-screen bg-surface">
      <SectionSidebar items={sidebarItems} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 pt-20">
        {/* Hero Section */}
        <header className="relative px-6 lg:px-16 py-16 sm:py-24 lg:py-32 overflow-hidden bg-surface">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover opacity-20"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuXMNB8ogMt5dCOp2yH3crd2Cmd9FK92kFi0b_Em6Kvsqy-Qj7jXG6a8Dub0VVof8iuDwYNRTm98xDAM5wZ_y_6hQTtS_caDRst9YhR1mGIsL7lgAqCJCsXArea7z6plKFkzr8jIyYWBlsG75lbZ6H6xZCy8j9tv0zNkN4n2yXuFJ3UaEMBJ7qg1qimO5KkhNV6wbGSZgmKnwbKjYM-SKIypf9YT9cnV0HnW9Fiyr-tkc5-3K7odfzK41xENsrncSXPjFGYZDgRLI"
              referrerPolicy="no-referrer"
              alt="Library"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
          </div>
          <div className="max-w-5xl relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-headline font-bold text-primary mb-6 sm:mb-8 leading-[1.1]"
            >
              Khmer General Education Program
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl lg:text-2xl text-on-surface-variant max-w-2xl font-light leading-relaxed"
            >
              Nurturing a strong academic foundation rooted in national identity, while preparing students for the challenges of a globalized world.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={() => smoothScrollToElementById('pathways-of-growth')}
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
        </header>

        {/* Program Overview */}
        <section id="program-overview" className="scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <img 
                    alt="Students Studying" 
                    className="rounded-2xl shadow-2xl w-full" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvOiOUjnoOCJ5aCodaQ13JNw_PCXOVWRIsCXhc8ghEq7YRtZoI1LdszYJsTbT0VIx1JqZ0hosM_4VLzjVTa_isbagLOKbAP7Dlgqef5gceiTjP2pMLCTfFqSf6gc75fUupoH1SX-djMt24Z5EXx9wWhEi3NCebnlIu6v7pcuMP1ltt6Krwk9XupDT3ztssY1dNL_Q6g-79jGQN8-gUjLFKKd_W9vmwCmWVVSd14WCUSfYM7BoxUxIy32zUAYD2-Hk3nN5pzY1hs78"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-secondary-container rounded-2xl -z-10 hidden md:block"></div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-6">Program Overview</h2>
                <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
                  <p>
                    At Bandos Panha, our Khmer General Education Program is strictly aligned with the <span className="font-bold text-secondary">Ministry of Education, Youth and Sports (MoEYS)</span> standards. We ensure that our students receive a robust education that fulfills all national requirements while integrating modern pedagogical techniques.
                  </p>
                  <p>
                    We believe that true excellence begins with a mastery of one's own language and culture. Our curriculum is designed to bridge the gap between traditional values and future-ready skills, creating graduates who are both culturally grounded and intellectually versatile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why It Matters - Bento Grid */}
        <section id="why-it-matters" className="scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-4">Why It Matters</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Foundational pillars that define our commitment to excellence and heritage.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Cultural Heritage */}
              <div className="md:col-span-2 bg-primary rounded-2xl p-6 sm:p-10 flex flex-col justify-between min-h-[320px] text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <Castle className="text-secondary-container text-5xl mb-6" />
                  <h3 className="text-2xl sm:text-3xl font-headline font-bold mb-4">Deep Cultural Heritage</h3>
                  <p className="text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed">Fostering a sense of pride and understanding of Khmer history, arts, and traditions within every student.</p>
                </div>
                <button className="flex items-center gap-2 font-bold mt-8 hover:gap-4 transition-all w-fit relative z-10">
                  Learn more <ArrowRight />
                </button>
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 group-hover:scale-110 transition-transform duration-700"></div>
              </div>
              {/* Multilingual Readiness */}
              <div className="bg-secondary-container text-on-secondary-container p-6 sm:p-10 rounded-2xl flex flex-col justify-center">
                <Languages className="text-4xl mb-6" />
                <h3 className="text-2xl font-headline font-bold mb-4">Multilingual Readiness</h3>
                <p className="text-lg opacity-90">Fluent mastery of Khmer as a vital foundation for excelling in English and Chinese tracks.</p>
              </div>
              {/* Academic Excellence */}
              <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-outline-variant/20">
                <ShieldCheck className="text-4xl mb-6 text-primary" />
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">Academic Excellence</h3>
                <p className="text-on-surface-variant">Proven track records in national examinations and regional competitions.</p>
              </div>
              {/* Community & Ethics */}
              <div className="md:col-span-2 bg-white p-6 sm:p-10 rounded-2xl flex items-center gap-6 sm:gap-10 border border-outline-variant/20 shadow-sm">
                <div className="flex-1">
                  <h3 className="text-2xl font-headline font-bold text-primary mb-4">Holistic Development</h3>
                  <p className="text-on-surface-variant text-lg">Beyond textbooks, we focus on social-emotional learning, ethics, and community responsibility.</p>
                </div>
                <div className="hidden sm:block w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-surface-container-low">
                  <img 
                    alt="Planting" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqaTNIGd7fvg7XYM2t__zMxII_Kc2beC4fdTFrlpL_JIAX8eUMk236HFGhJkZls4970Mot0JxujZ7QSiNX8bRjrg8uNUGbcekfO9ZjBq22z0G-9KZWVm6zS0E43EcRi3RJw9Zh30JS8_XbGx-GESHkmI4HDoj_OvPyX7uLMa2vNknXXjJRVhwW5Kc3gQM8X43siAzTvBcIQMQqw-1F55cx75CNOxVCaLOAITaBowigSywOIAFluC6YkURbU60NOa-iAfRLxiYS3Rc"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <CoreLearningAreasSection
          id="core-learning-areas"
          description="Our curriculum spans a comprehensive range of disciplines to ensure well-rounded cognitive growth."
          items={coreLearningAreas}
        />

        <ProgramLevelSection
          id="pathways-of-growth"
          title="Level for our Khmer General Program"
          items={pathways}
        />

        <DevelopmentalMilestonesSection
          id="milestones"
          title="Developmental Milestones"
          description="Our Khmer program grows with the learner, from early readiness and core fluency to disciplined mastery for national examinations and future study."
          items={milestones}
          sectionClassName="scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface"
          containerClassName="max-w-7xl mx-auto"
        />

        <LearningApproachSection
          id="learning-approach"
          title="Learning Approach"
          description="Our Khmer program combines strong academic structure with student-centered teaching so learners master national standards while staying curious, disciplined, and culturally grounded."
          highlights={learningApproachHighlights}
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCkvORlCCNfRrtMs37zGhWPpTvVW5gvyZRtElLEy1KeCsEBSttcUhpEcw8EZPqU5Lo7Jba7yJdEQGkxQk4UVJOThO24JyIyc2_24BxDRu6I8BEUaVf0RP-tqTadnFHeEKVYWWLTk7rC4Tpr7Vl9ec5uwq1dblioXzj1-v4RqiZB_Xv7MjfSr2AwhnAjH6rxcP0ttFX09MHZxBesclrHKSFs3Q222U54_8WSNSCUJfr2xtHqZ4GJ2RZhzQ2iqDYHL7Pb7ukvhcSfdUw"
          imageAlt="Khmer classroom learning"
          sectionClassName="scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface-container-highest"
          containerClassName="max-w-7xl mx-auto"
        />

        <ProgramBenefitsSection
          id="program-benefits"
          items={programBenefits}
          sectionClassName="scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-primary text-white"
          containerClassName="max-w-7xl mx-auto"
        />

        {/* Gallery Grid */}
        <section id="life-at-bandos-panha" className="scroll-mt-28 px-6 lg:px-16 py-14 sm:py-24 bg-surface">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-10 sm:mb-12 text-center">Life at Bandos Panha</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((img, idx) => (
                <div
                  aria-label={`View full photo ${idx + 1}`}
                  className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group relative cursor-pointer border border-outline-variant/15 hover:-translate-y-1 aspect-[4/3]"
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
                    alt={`Gallery ${idx + 1}`} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    src={img}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between text-white">
                      <span className="text-xs sm:text-sm font-semibold truncate pr-2 font-headline">{`Khmer Program • Photo ${idx + 1}`}</span>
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
              alt: `Khmer Program Photo ${idx + 1}`,
            }))}
            isOpen={activeLightboxIndex !== null}
            onClose={() => setActiveLightboxIndex(null)}
            onNavigate={(index) => setActiveLightboxIndex(index)}
          />
        </section>

        <ExpandHorizonsSection
          currentProgram="khmer"
          sectionClassName="px-6 lg:px-16 py-14 sm:py-24 bg-surface-container-low"
          containerClassName="max-w-7xl mx-auto"
        />

      </main>
    </div>
  );
}
