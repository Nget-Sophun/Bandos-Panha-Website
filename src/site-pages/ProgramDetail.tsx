'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import {
  ArrowRight,
  Baby,
  BookOpen,
  Castle,
  Download,
  Expand,
  GraduationCap,
  Image as ImageIcon,
  Languages,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';

import { CoreLearningAreasSection, type CoreLearningAreaItem } from '@/components/CoreLearningAreasSection';
import { DevelopmentalMilestonesSection, type DevelopmentalMilestoneItem } from '@/components/DevelopmentalMilestonesSection';
import { LearningApproachSection, type LearningApproachHighlight } from '@/components/LearningApproachSection';
import { ProgramBenefitsSection, type ProgramBenefitItem } from '@/components/ProgramBenefitsSection';
import { ProgramLevelSection, type ProgramLevelItem } from '@/components/ProgramLevelSection';
import { SectionSidebar, type SectionSidebarItem } from '@/components/SectionSidebar';
import { smoothScrollToElementById } from '@/components/smoothScrollToElement';
import type { PublicProgram } from '@/lib/programs';

type ProgramDetailProps = {
  program: PublicProgram;
  relatedPrograms: PublicProgram[];
};

const fallbackLearningAreas: CoreLearningAreaItem[] = [
  {
    title: 'Mathematics',
    description: 'Develop logical reasoning and problem-solving through strong numeracy foundations.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZw_owXsibcEzwFJYpz5Fpm3MUEAGLD3JyvNtlBoGSvNiv4LxkJ2wiNf8gLP79PcAT2i3wYho96odUP4CHFssYN7EbQIOvP3WAEN_ohUAqPBMlfVjohe0I41tJRWiHtPO5P5BY1nQbmbakkEJGCK2CBpRxiKZ0ZMRy6CrvzZbFak0NPHwFGJ1grIS6piyaTu_duCkIiPF8LX79tDwVbW0NjXxo5tU0MNfgpCKg5YfdsIgP40QUtaq6SfLWKZaQR2K33YR38Fo2bKE',
  },
  {
    title: 'Science & Tech',
    description: 'Explore the natural world through experimentation, observation, and digital literacy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrdo-BG7pRsOtgDX7FybbKxnKIZso7Dia6Ql4CmRJRDvt3-6Esbt1lkSB7uV1RynksYBrXz0uwu74Fd9hJSJw79A01KQ_ZjbRr_hX53he0elSlSVZ-Tdu0MTKSQSH9pX_OZGHKRcuYP5T_6mU7BIMm9c0wNxw953ZCrrHNSlZD1P2PQBCubKZHgzLQAOtb0OCA6ZpRc2aHINXXsfyHO4vBlo-T6YZORfSXsY1x90Ctt_3l587gxA1vjkGXxmU8QdACMTdhFe8I-BI',
  },
  {
    title: 'Literature',
    description: 'Build fluency, vocabulary, and expression through reading, writing, and discussion.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5veJ8O7xVHFFa7Qwyt_igt4xJsU_xP1HLmANtI5FCR9JVpGgy0xdbhX335dj9Y7FaXABgaoiXR6SjGByC6Z6PgcfsNMXUplGHHc74D1G5TZTn8Kv0npshBkaHdJkayIjxH8DtfK79MVs6ejukn9XJyPDUkXfi46blJXMUdBr8D6n2t-BdG3QJL5vUHPiIUrXpk8mZKlvuNhD7YU68RBDdlurswNtPVveaCWavRmuZmBK6JiPIXZO8E0t74EeGmKmAxi0_b6OiGRg',
  },
  {
    title: 'Social Studies',
    description: 'Understand history, geography, community, and civic responsibility in context.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqI2ECpcWghzP8VAj-Fvc4QAHxK_8kkG0ai20E8GTN-BPozokcrC3MrTD4fB_bxRbQXxjTRtFXjtQwc-2nvbD1dKM0FL-488NS-VRXODd3xi_m5kVgWwnL_UXxGoZyfiL_ZvxEbFAnSYA8sKn4TkJNCqdYIyH72gYrZ_q5fCJmHdc1t7XwKifo_6LJzviJANsHDWZWP-jsQBqJ4lB-T4KtjseciKLClAv0PgfR9aaxf0czZRMq4tZN72R8T6gRNG6BLCNAr3uvQ3k',
  },
];

const fallbackGalleryImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDjIZOgFtmXAcnbfQmNLdH-Lm6Hp3fCYlqKsEJ0lYvHLIXrvjPfyVsAtBFluZdJWDJAHtaqRtwsnKJd7NxUR6nSKb8suRJ9YuzQ3qA3XBBpcPebCzwNtkpZPHmwALCcHHC-oqmNKqn9lGsxsZNUF_HdbHuzGG00-RCKy0OuQuWUDEzQq3xXQCYv0BeOcqxJVnV6WnryCdPz7Wx17IAWaWe7Pwir6fKlkkrxzkFvs9KXEiE9BkUhBXLQcJEMCG75AE3pVSLGJP4dOmI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDSaqXlUTJZKRNrHWJXmi4LmHsmqM0eV6qS3j53DI3zbVLNaR47_9A-Df2XYowot5dqr8FFutYXyBaBuipL4OQZJxxGf6-MyPZpYWKXZOwrlnnF6-BCubZ8-S9nIa4XV4aJLmeOEMRHOLCEDAD3-mIGD-Ar365NyQNr-bim4N2Q2kYtLztpeoityMXfKaT6S34Amd5t0IMrA3qtAW708czOFN-FaddstCWZKyALCK08BGtXxt3MnyaqtluA3zvcIC2RNBFza-tzszY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDP1oHhKDNbsrCsHaQse8VwYBCz-achXId8oss08BWjU3-N8RN5WJD-qJ1kjJSDbB_DM3Tz5rC5aDU2Q30Jgh0QN5e4B-NM-IFtvy1YoyDdy5nYsguPltIe4D4uWBFmTtKbZlySxyOdk00Oo6T6teaPeLqmfXdCisM8Sxd9LL2xjNZHFaX1KRwhgQQxGanZCvi2M1TodzOCYkTdOl_Cqy3tQrv0eMLF7ICt9rcZGtAV00VcJ6261__SoBnP-3cLxOYqD4a11ZmOyn4',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAcLUUqxU-Tfq2SZoziMlLcTl06eqZAMDpWqg-5BkpJAzpP3B-TsTHsNMYPS42WAFApcJ5h3p_jlgj3E8bnkexbnc2nl1SMz8b9aglU9JlZ1T07UPhWJybtLLBpFV8gM7VtVFt4ZGCQmqLzlWsEC_iSAukNEIbISu_VfeB_fqxSUgKYdz1qywqNfD00cqeXhqh9fatJZzSf3yM1Yj9oa5B9PRXo2nlfv6vFgv5RV5YzU9nGgBzFb3CwtOqH0BZVLJkvDzTugBWYmDc',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBxrEhElBdoh1uKKWb-Hcg7i8vdzVL0rwhN1c_iRv2d2pT61BIJc1-chInWxP_RX5_HLhaAb-BTqpm3JDR-G_-MLCBe-4bJVhTQuPjUEuV6zRjTyREHJ-87IRkem0zHlecMRb3oOpScNqI-MjTEV9gkWLdTk_Kb2cd9A4RDMX0GHd2y097Oul-EJ1YfrK-nBOrdfLbh2GQkVxUViI2oGvrUWYy-ZllpD6zFkZt46I0Me5f-Z5pqWb96fXOQ40-Y2ihwjC-BliPKpTo',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuArI8DviQmJXyA2dIP-bFeYccjK9Fe5Q17G-gUtAGF6Lioc-CUuUTjcu5h-Tw081NVj93rHn5Qfq6_jHTgHhtuTKlzf-jaoFEpeQ3A66XfJ96vptoTc6VOEuONopFXg4NKaVkywsX5tdNHvm0MY5h4Hp3XGuzxQBn31-ZJruGwKS66kfxewSxwXZL0-Nr6NWFsCAkzRhuUtd_h0dKtOK1CCyRxIs2xHIiwUwucjpmj-NVzRrPozTOS7nUwiUN-SrLxiPsk8WGPapDQ',
];

function sidebarItems(): SectionSidebarItem[] {
  return [
    { icon: <BookOpen />, label: 'Program overview', id: 'program-overview' },
    { icon: <Sparkles />, label: 'Reason to study', id: 'why-it-matters' },
    { icon: <GraduationCap />, label: 'What to learn', id: 'core-learning-areas' },
    { icon: <Lightbulb />, label: "Program's Level", id: 'pathways-of-growth' },
    { icon: <Trophy />, label: 'Milestones', id: 'milestones' },
    { icon: <Languages />, label: 'Learning Approach', id: 'learning-approach' },
    { icon: <ShieldCheck />, label: 'Program Benefits', id: 'program-benefits' },
    { icon: <ImageIcon />, label: 'Classroom Life', id: 'life-at-bandos-panha' },
  ];
}

function levelIcon(index: number) {
  if (index === 0) {
    return <Baby />;
  }

  if (index === 1) {
    return <BookOpen />;
  }

  return <GraduationCap />;
}

function defaultWhyMatters(program: PublicProgram) {
  return [
    {
      title: 'Deep Cultural Heritage',
      description: `Fostering pride, identity, and academic confidence throughout the ${program.name} pathway.`,
    },
    {
      title: 'Multilingual Readiness',
      description: 'Building a strong language foundation that supports broader communication and future study.',
    },
    {
      title: 'Academic Excellence',
      description: 'Structured expectations help learners grow with discipline, curiosity, and confidence.',
    },
    {
      title: 'Holistic Development',
      description: 'Students develop social responsibility, ethics, and collaborative habits beyond textbooks.',
    },
  ];
}

function defaultMilestones(levels: ProgramLevelItem[]): DevelopmentalMilestoneItem[] {
  if (levels.length > 0) {
    return levels.map((level, index) => ({
      label: index === 0 ? 'PS-K' : index === 1 ? 'G1-G6' : `L${index + 1}`,
      title: level.subtitle || level.title,
      description: level.description,
    }));
  }

  return [
    {
      label: 'PS-K',
      title: 'School Readiness',
      description: 'Young learners build comfort with classroom routines, early skills, and social confidence.',
    },
    {
      label: 'G1-G6',
      title: 'Foundational Fluency',
      description: 'Students strengthen reading, writing, numeracy, and subject understanding.',
    },
    {
      label: 'G7-G12',
      title: 'National Readiness',
      description: 'Older learners deepen subject mastery, exam preparation, and leadership habits.',
    },
  ];
}

function defaultStandards(): ProgramBenefitItem[] {
  return [
    {
      title: 'National Standards',
      description: 'Students learn through a program aligned with clear academic expectations and dependable assessment preparation.',
      icon: <ShieldCheck className="h-10 w-10 text-secondary-container" />,
    },
    {
      title: 'Strong Identity',
      description: 'Daily learning strengthens language, values, and confidence in a grounded school community.',
      icon: <Languages className="h-10 w-10 text-secondary-container" />,
    },
    {
      title: 'Future Readiness',
      description: 'The program prepares learners for higher study, responsible citizenship, and broader academic pathways.',
      icon: <GraduationCap className="h-10 w-10 text-secondary-container" />,
    },
  ];
}

export function ProgramDetail({ program, relatedPrograms }: ProgramDetailProps) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const learningAreas = program.coreLearningAreas.length > 0 ? program.coreLearningAreas : fallbackLearningAreas;
  const whyMatters = program.whyMatters.length > 0 ? program.whyMatters : defaultWhyMatters(program);
  const levels: ProgramLevelItem[] = program.levels.map((level, index) => ({
    id: level.id,
    title: level.title,
    subtitle: level.subtitle,
    icon: levelIcon(index),
    description: level.description,
    features: level.features.length > 0 ? level.features : ['Guided practice', 'Steady skill development', 'Supportive classroom routines'],
    image: level.image || learningAreas[index % learningAreas.length].image,
  }));
  const milestones = program.milestones.length > 0 ? program.milestones : defaultMilestones(levels);
  const learningHighlights: LearningApproachHighlight[] =
    program.learningApproach.highlights.length > 0
      ? program.learningApproach.highlights
      : [
          {
            title: 'Active Understanding',
            description: 'Teachers guide students beyond memorization through questioning, discussion, and practice.',
          },
          {
            title: 'Cultural Grounding',
            description: 'Lessons connect language, values, and real contexts to everyday learning.',
          },
          {
            title: 'Exam & Life Readiness',
            description: 'Students build habits that support assessment success and independent learning.',
          },
        ];
  const standards =
    program.standards.length > 0
      ? program.standards.slice(0, 3).map((item, index) => ({
          title: item.title,
          description: item.description,
          icon: [<ShieldCheck className="h-10 w-10 text-secondary-container" />, <Languages className="h-10 w-10 text-secondary-container" />, <GraduationCap className="h-10 w-10 text-secondary-container" />][index] ?? <Sparkles className="h-10 w-10 text-secondary-container" />,
        }))
      : defaultStandards();
  const galleryImages =
    program.galleryImages.length > 0
      ? program.galleryImages
      : [
          ...new Set(
            [program.image, program.overviewImage, ...program.campuses.map((campus) => campus.image), ...fallbackGalleryImages]
              .filter((image): image is string => Boolean(image)),
          ),
        ].slice(0, 6);
  const fullBleedSectionClassName = 'lg:-ml-72 lg:w-[calc(100%+18rem)] lg:!pl-[calc(18rem+4rem)]';

  return (
    <div className="flex min-h-screen bg-surface">
      <SectionSidebar items={sidebarItems()} />

      <main className="flex-1 lg:ml-72 pt-20">
        <header className={`relative overflow-hidden bg-surface px-6 py-20 lg:px-16 lg:py-28 ${fullBleedSectionClassName}`}>
          <div className="absolute inset-0 z-0">
            {program.image ? (
              <img
                alt={program.imageAlt}
                className="h-full w-full object-cover opacity-20"
                referrerPolicy="no-referrer"
                src={program.image}
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/20" />
          </div>
          <div className="relative z-10 max-w-5xl">
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 sm:mb-8 max-w-3xl font-headline text-4xl sm:text-5xl font-bold leading-[1.08] text-primary lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
            >
              {program.name}
            </motion.h1>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl text-xl font-light leading-relaxed text-on-surface-variant lg:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
            >
              {program.summary}
            </motion.p>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
            >
              {program.ctaUrl ? (
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-on-primary shadow-xl shadow-primary/20 transition hover:scale-[1.02]"
                  href={program.ctaUrl}
                >
                  {program.ctaText || 'Explore Curriculum'}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              ) : (
                <button
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-on-primary shadow-xl shadow-primary/20 transition hover:scale-[1.02]"
                  onClick={() => smoothScrollToElementById('pathways-of-growth')}
                  type="button"
                >
                  {program.ctaText || 'Explore Curriculum'}
                  <ArrowRight className="h-5 w-5" />
                </button>
              )}
              {program.brochureUrl ? (
                <a
                  className="inline-flex items-center gap-2 rounded-xl border border-outline-variant/20 bg-white px-7 py-4 font-bold text-primary transition hover:bg-surface-container-low"
                  href={program.brochureUrl}
                >
                  Download Brochure
                  <Download className="h-5 w-5" />
                </a>
              ) : null}
            </motion.div>
          </div>
        </header>

        <section id="program-overview" className={`scroll-mt-28 bg-surface px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}>
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <img
                alt={`${program.name} overview`}
                className="w-full rounded-2xl object-cover shadow-2xl"
                referrerPolicy="no-referrer"
                src={program.overviewImage}
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="mb-6 font-headline text-4xl font-bold text-primary">Program Overview</h2>
              <div className="space-y-6 text-lg leading-relaxed text-on-surface-variant">
                {program.overview.split(/\n{2,}/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="why-it-matters" className={`scroll-mt-28 bg-surface-container-low px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <h2 className="mb-4 font-headline text-4xl font-bold text-primary">Why It Matters</h2>
              <p className="mx-auto max-w-2xl text-on-surface-variant">Foundational pillars that define our commitment to excellence and character.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <article className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl bg-primary p-8 text-white md:col-span-2">
                <div className="relative z-10">
                  <Castle className="mb-6 h-10 w-10 text-secondary-container" />
                  <h3 className="mb-4 font-headline text-3xl font-bold">{whyMatters[0]?.title}</h3>
                  <p className="max-w-xl text-lg leading-relaxed text-white/80">{whyMatters[0]?.description}</p>
                </div>
                <button className="relative z-10 mt-8 flex w-fit items-center gap-2 font-bold" onClick={() => smoothScrollToElementById('program-overview')} type="button">
                  Learn more <ArrowRight className="h-5 w-5" />
                </button>
              </article>
              {whyMatters.slice(1, 4).map((item, index) => (
                <article
                  className={index === 0 ? 'rounded-2xl bg-secondary-container p-8 text-on-secondary-container' : index === 1 ? 'rounded-2xl border border-outline-variant/20 bg-white p-8 shadow-sm' : 'rounded-2xl border border-outline-variant/20 bg-white p-8 shadow-sm md:col-span-2'}
                  key={item.title}
                >
                  {index === 0 ? <Languages className="mb-6 h-10 w-10" /> : <ShieldCheck className="mb-6 h-10 w-10 text-primary" />}
                  <h3 className="mb-4 font-headline text-2xl font-bold text-primary">{item.title}</h3>
                  <p className="text-on-surface-variant">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CoreLearningAreasSection
          description="Our curriculum spans a comprehensive range of disciplines to support well-rounded growth."
          id="core-learning-areas"
          items={learningAreas}
          sectionClassName={`scroll-mt-28 bg-surface px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}
        />

        <ProgramLevelSection
          id="pathways-of-growth"
          items={levels}
          title={`Level for our ${program.name}`}
          sectionClassName={`scroll-mt-28 bg-surface-container-low px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}
        />

        <DevelopmentalMilestonesSection
          description="The program grows with each learner, from early readiness to disciplined mastery for future study."
          id="milestones"
          items={milestones}
          title="Developmental Milestones"
          sectionClassName={`scroll-mt-28 bg-surface px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}
          containerClassName="mx-auto max-w-7xl"
        />

        <LearningApproachSection
          description={program.learningApproach.description || 'Our approach combines strong academic structure with student-centered teaching so learners master skills while staying curious, disciplined, and confident.'}
          highlights={learningHighlights}
          id="learning-approach"
          image={program.learningApproach.image}
          imageAlt={`${program.name} learning approach`}
          title="Learning Approach"
          sectionClassName={`scroll-mt-28 bg-surface-container-highest px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}
          containerClassName="mx-auto max-w-7xl"
        />

        <ProgramBenefitsSection
          id="program-benefits"
          items={standards}
          sectionClassName={`scroll-mt-28 bg-primary px-6 py-14 sm:py-20 text-white lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}
          containerClassName="mx-auto max-w-7xl"
        />

        <section id="life-at-bandos-panha" className={`scroll-mt-28 bg-surface px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}>
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-4 text-center font-headline text-4xl font-bold text-primary">Life at Bandos Panha</h2>
            <p className="mb-12 text-center text-on-surface-variant max-w-2xl mx-auto">
              Moments of joyful exploration, disciplined study, and campus camaraderie in our {program.name}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  aria-label={`View full photo ${index + 1}`}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-outline-variant/15 aspect-[4/3]"
                  key={`${image}-${index}`}
                  onClick={() => setActiveLightboxIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLightboxIndex(index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <img
                    alt={`${program.name} gallery ${index + 1}`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    src={image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between text-white">
                      <span className="text-xs sm:text-sm font-semibold truncate pr-2 font-headline">{`${program.name} • Photo ${index + 1}`}</span>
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
            images={galleryImages.map((url, index) => ({
              url,
              alt: `${program.name} photo ${index + 1}`,
            }))}
            isOpen={activeLightboxIndex !== null}
            onClose={() => setActiveLightboxIndex(null)}
            onNavigate={(index) => setActiveLightboxIndex(index)}
          />
        </section>

        {relatedPrograms.length > 0 ? (
          <section className={`bg-surface-container-low px-6 py-14 sm:py-20 lg:px-16 lg:py-24 ${fullBleedSectionClassName}`}>
            <div className="mx-auto max-w-7xl">
              <h2 className="mb-10 font-headline text-3xl font-bold text-primary">Expand Their Horizons</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {relatedPrograms.map((relatedProgram) => (
                  <Link
                    className="group block rounded-2xl border border-outline-variant/10 bg-white p-8 shadow-sm transition hover:border-primary/50"
                    href={`/programs/${relatedProgram.slug}`}
                    key={relatedProgram.id}
                  >
                    <div className="mb-8 flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 text-primary">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" />
                    </div>
                    <h3 className="mb-3 font-headline text-2xl font-bold text-primary">{relatedProgram.name}</h3>
                    <p className="leading-relaxed text-on-surface-variant">{relatedProgram.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
