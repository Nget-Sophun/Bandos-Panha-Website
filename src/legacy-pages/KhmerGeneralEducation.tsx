'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Baby, 
  BookOpen, 
  GitBranch, 
  Image as ImageIcon, 
  ArrowRight, 
  Castle, 
  Languages, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2,
  Globe,
  Sprout
} from 'lucide-react';

const sidebarItems = [
  { icon: <Baby />, label: 'Preschool', id: 'preschool' },
  { icon: <BookOpen />, label: 'Primary', id: 'primary' },
  { icon: <GraduationCap />, label: 'Secondary', id: 'secondary' },
  { icon: <GitBranch />, label: 'Curriculum', id: 'curriculum', active: true },
  { icon: <ImageIcon />, label: 'Gallery', id: 'gallery' },
];

const coreLearningAreas = [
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

const pathways = [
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

export function KhmerGeneralEducation() {
  const [activePathway, setActivePathway] = useState(pathways[0]);

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Side Navigation - Desktop only */}
      <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-20 h-[calc(100vh-5rem)] bg-surface-container-low border-r border-outline-variant/10 z-30">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
              <GraduationCap />
            </div>
            <div>
              <div className="font-headline font-bold text-primary leading-tight">Khmer Education</div>
              <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Academic Excellence</div>
            </div>
          </div>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all rounded-lg text-left ${
                  item.active 
                    ? 'bg-primary/5 text-primary font-bold border-r-4 border-primary' 
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="scale-90">{item.icon}</span>
                <span className="font-headline text-base">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-20">
        {/* Hero Section */}
        <header className="relative px-6 lg:px-16 py-24 lg:py-32 overflow-hidden bg-surface-container-low">
          <div className="max-w-5xl relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest mb-6 uppercase"
            >
              National Curriculum
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-headline font-bold text-primary mb-8 leading-[1.1]"
            >
              Khmer General Education Program
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-on-surface-variant max-w-2xl font-light leading-relaxed"
            >
              Nurturing a strong academic foundation rooted in national identity, while preparing students for the challenges of a globalized world.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 flex flex-wrap gap-4"
            >
              <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform">
                Start Your Child's Journey
              </button>
              <button className="bg-white border border-outline-variant/20 text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-high transition-colors">
                Download Brochure
              </button>
            </motion.div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
            <img 
              alt="Khmer Carvings" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBylBKOZuB1pN18xuAWrUaUG8s42570DB1d6pCypwE7OE_5PEzzcqubf66WwDNGXTOBSI1JdTqD-V8XIRbtdXkTTtoiC4VUsAhYrUs_eWClMvX_996kSnw-C8P3SgijiO3NGEW5n11noehCv-zRA5g5D-2S6HNmoR8ssWS9XJMruSPVv3A0blrKOLb-CQF28-mi-mNy3MKfDiPDRGTUT_6ThTn6jdgs4zk-3XnKwnZ_HahAEgUu2cTUKX61NSPW9ydFgAWxqDW_wg"
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        {/* Program Overview */}
        <section className="px-6 lg:px-16 py-24 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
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
                <h2 className="text-4xl font-headline font-bold text-primary mb-6">Program Overview</h2>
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
        <section className="px-6 lg:px-16 py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline font-bold text-primary mb-4">Why It Matters</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Foundational pillars that define our commitment to excellence and heritage.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Cultural Heritage */}
              <div className="md:col-span-2 bg-primary rounded-2xl p-10 flex flex-col justify-between min-h-[320px] text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <Castle className="text-secondary-container text-5xl mb-6" />
                  <h3 className="text-3xl font-headline font-bold mb-4">Deep Cultural Heritage</h3>
                  <p className="text-xl text-white/80 max-w-xl leading-relaxed">Fostering a sense of pride and understanding of Khmer history, arts, and traditions within every student.</p>
                </div>
                <button className="flex items-center gap-2 font-bold mt-8 hover:gap-4 transition-all w-fit relative z-10">
                  Learn more <ArrowRight />
                </button>
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 group-hover:scale-110 transition-transform duration-700"></div>
              </div>
              {/* Multilingual Readiness */}
              <div className="bg-secondary-container text-on-secondary-container p-10 rounded-2xl flex flex-col justify-center">
                <Languages className="text-4xl mb-6" />
                <h3 className="text-2xl font-headline font-bold mb-4">Multilingual Readiness</h3>
                <p className="text-lg opacity-90">Fluent mastery of Khmer as a vital foundation for excelling in English and Chinese tracks.</p>
              </div>
              {/* Academic Excellence */}
              <div className="bg-white p-10 rounded-2xl shadow-sm border border-outline-variant/20">
                <ShieldCheck className="text-4xl mb-6 text-primary" />
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">Academic Excellence</h3>
                <p className="text-on-surface-variant">Proven track records in national examinations and regional competitions.</p>
              </div>
              {/* Community & Ethics */}
              <div className="md:col-span-2 bg-white p-10 rounded-2xl flex items-center gap-10 border border-outline-variant/20 shadow-sm">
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

        {/* Curriculum Grid */}
        <section className="px-6 lg:px-16 py-24 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-4xl font-headline font-bold text-primary mb-4">Core Learning Areas</h2>
                <p className="text-on-surface-variant max-w-xl">Our curriculum spans a comprehensive range of disciplines to ensure well-rounded cognitive growth.</p>
              </div>
              <div className="flex gap-4">
                <button className="p-3 rounded-full border border-outline-variant/30 text-primary hover:bg-surface-container-high transition-colors">
                  <ChevronLeft />
                </button>
                <button className="p-3 rounded-full border border-outline-variant/30 text-primary hover:bg-surface-container-high transition-colors">
                  <ChevronRight />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {coreLearningAreas.map((area, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="h-56 overflow-hidden rounded-2xl mb-6 bg-surface-container-low shadow-sm">
                    <img 
                      alt={area.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      src={area.image}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl font-headline font-bold text-primary mb-2">{area.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Academic Stages Tabs */}
        <section className="px-6 lg:px-16 py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-headline font-bold text-primary mb-12 text-center">Pathways of Growth</h2>
            <div className="flex flex-col md:flex-row gap-8">
              {/* Tab Navigation */}
              <div className="md:w-1/3 flex flex-col gap-4">
                {pathways.map((path) => (
                  <button 
                    key={path.id}
                    onClick={() => setActivePathway(path)}
                    className={`flex items-center gap-4 p-6 rounded-2xl transition-all duration-300 text-left ${
                      activePathway.id === path.id 
                        ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                        : 'bg-white text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      activePathway.id === path.id ? 'bg-white/20' : 'bg-surface-container-low'
                    }`}>
                      {path.icon}
                    </div>
                    <div>
                      <div className="font-headline font-bold text-lg leading-none">{path.title}</div>
                      <div className={`text-xs mt-1 font-medium ${activePathway.id === path.id ? 'text-white/70' : 'text-on-surface-variant/60'}`}>
                        {path.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {/* Tab Content */}
              <div className="md:w-2/3 bg-white p-8 lg:p-12 rounded-3xl shadow-sm border border-outline-variant/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePathway.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid md:grid-cols-2 gap-12"
                  >
                    <div>
                      <h3 className="text-3xl font-headline font-bold text-primary mb-6">{activePathway.title}</h3>
                      <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                        {activePathway.description}
                      </p>
                      <ul className="space-y-4">
                        {activePathway.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="text-secondary text-sm mt-1" />
                            <span className="font-medium text-on-surface">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl overflow-hidden aspect-square md:aspect-auto shadow-md">
                      <img 
                        alt={activePathway.title} 
                        className="w-full h-full object-cover" 
                        src={activePathway.image}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Approach */}
        <section className="px-6 lg:px-16 py-24 bg-primary text-white">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl lg:text-5xl font-headline font-bold mb-8 leading-tight">Student-Centered, Holistic Development</h2>
              <p className="text-xl text-white/80 leading-relaxed mb-12 font-light">
                We shift away from traditional rote memorization. Our teachers act as facilitators, encouraging students to ask questions, explore diverse perspectives, and apply their knowledge in real-world scenarios.
              </p>
              <div className="grid grid-cols-2 gap-12">
                <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm">
                  <div className="text-4xl font-headline font-bold text-secondary-container mb-2">15:1</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-white/60">Student-Teacher Ratio</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm">
                  <div className="text-4xl font-headline font-bold text-secondary-container mb-2">100%</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-white/60">Qualified Educators</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img 
                alt="Learning 1" 
                className="rounded-2xl h-48 w-full object-cover shadow-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkvORlCCNfRrtMs37zGhWPpTvVW5gvyZRtElLEy1KeCsEBSttcUhpEcw8EZPqU5Lo7Jba7yJdEQGkxQk4UVJOThO24JyIyc2_24BxDRu6I8BEUaVf0RP-tqTadnFHeEKVYWWLTk7rC4Tpr7Vl9ec5uwq1dblioXzj1-v4RqiZB_Xv7MjfSr2AwhnAjH6rxcP0ttFX09MHZxBesclrHKSFs3Q222U54_8WSNSCUJfr2xtHqZ4GJ2RZhzQ2iqDYHL7Pb7ukvhcSfdUw"
                referrerPolicy="no-referrer"
              />
              <img 
                alt="Learning 2" 
                className="rounded-2xl h-48 w-full object-cover mt-8 shadow-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsfKjpOWzw-DuihH96OeO6cFA2yocTbaQsaoFz9bqA7b6vkxWnGUfc-ybwnEDym0rXr4722l4qW446KTvoYyZ6Ibs0nd8IIs4LQvaElGhskViqJz8TyjS6Fxzv2xCUWffPTj8gYpS63we_iMvn1FJiPQjsZQO3N8JXGeobjIEh1hrXfzmuGDrmuRFTJpdpPkIszFln3a15IVVO0a0XCPcPiEoqy3UG81t8-V1meMce8e1SCiGLMOT8rNi0jgsN6HxuWp2mA0DDBVs"
                referrerPolicy="no-referrer"
              />
              <img 
                alt="Learning 3" 
                className="rounded-2xl h-48 w-full object-cover shadow-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTa1MgpLPz0w4lg_WqJzG9aFHgNO9sN7vbnHZNcIUG1M8HJ8XMhSzGZjuK0bZJ1nS_5L8ZfNWLSzLDjLFvLk8UfEtP2OFGjoaejXnPZFMZsVuN47iKRNnmvnN_hNq6dy1QHYY-sDf8oLl7VQKKPYp6D4mbkJUFlUEy8T3NwALRZJii9MwLAzQysqXP1dOPBoyDxYYkWYsn3oYyfiMNuokwhrxp55O-JgtRf4D9gRjKQFZjYW9z0nIcBNrJK4b1Xa6u2UVxJzPdraI"
                referrerPolicy="no-referrer"
              />
              <img 
                alt="Learning 4" 
                className="rounded-2xl h-48 w-full object-cover mt-8 shadow-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC_Q7L6cCINb7Ege2ggemk5Y_sJE4GlDcF3lr3T_haxRQX3dNP-AXlIFx2ZugGcU6G5weyBp1hRXLr-hgjl4LXJwhfocBzZ_FatbnFv74IrUwUaGydpPOoRw3rqjY8D0JvKQsXYW7plpL9BdErfNn-9Tc34HY-TXFw6BOAi7cj47as5TrJDssbl0fwLYBYsQ-1MUSdhNwfhoXDJ71RHzwg-HX8u05VEVdT_OSgzsrIH_XGvPr_F9rfDjqkRjc3_CNZfvtSPM3P-Xo"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="px-6 lg:px-16 py-24 bg-surface">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-headline font-bold text-primary mb-12 text-center">Life at Bandos Panha</h2>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group">
                  <img 
                    alt={`Gallery ${idx}`} 
                    className="w-full group-hover:scale-105 transition-transform duration-700" 
                    src={img}
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Programs */}
        <section className="px-6 lg:px-16 py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-headline font-bold text-primary mb-12">Expand Their Horizons</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <a className="group p-10 rounded-3xl bg-white border border-outline-variant/10 hover:border-primary/50 transition-all shadow-sm" href="#">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                    <Globe className="text-4xl" />
                  </div>
                  <ArrowRight className="text-primary group-hover:translate-x-2 transition-transform" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">English General Education</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">An international-standard curriculum focused on English fluency and global perspectives.</p>
              </a>
              <a className="group p-10 rounded-3xl bg-white border border-outline-variant/10 hover:border-primary/50 transition-all shadow-sm" href="#">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                    <Sprout className="text-4xl" />
                  </div>
                  <ArrowRight className="text-primary group-hover:translate-x-2 transition-transform" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">Chinese General Education</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">Mastery of Mandarin Chinese language and heritage for future global commerce and cultural exchange.</p>
              </a>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
