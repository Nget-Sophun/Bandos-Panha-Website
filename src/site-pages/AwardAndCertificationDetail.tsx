import Link from 'next/link';
import {
  Activity,
  Award,
  BookOpen,
  Gavel,
  Globe,
  Medal,
  Star,
  type LucideIcon,
} from 'lucide-react';

import type {
  AwardCertificationCertification,
  AwardCertificationPageData,
  AwardCertificationPillar,
} from '@/lib/about-content';
import { FeaturedRecognitionsSlider } from './FeaturedRecognitionsSlider';
import { MomentsOfPrideSlider } from './MomentsOfPrideSlider';

type AwardAndCertificationDetailProps = {
  pageData: AwardCertificationPageData;
};

const pillarIcons: Record<AwardCertificationPillar['iconKey'], LucideIcon> = {
  activity: Activity,
  book: BookOpen,
  globe: Globe,
};

const certificationIcons: Record<AwardCertificationCertification['iconKey'], LucideIcon> = {
  award: Award,
  gavel: Gavel,
  medal: Medal,
};

export function AwardAndCertificationDetail({ pageData }: AwardAndCertificationDetailProps) {
  const { config, featuredAwards, introImage, galleryImages } = pageData;

  return (
    <main className="w-full overflow-hidden bg-surface">
      <section className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-surface-container-low px-6 pt-28 pb-16 sm:py-24 text-center md:min-h-[430px]">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(0,80,46,0.32) 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold leading-tight text-primary md:text-7xl">
            {config.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-on-surface-variant md:text-lg">
            {config.heroDescription}
          </p>
        </div>
      </section>

      <section className="bg-surface px-6 py-20 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center lg:gap-16">
          <div>
            <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">{config.introTitle}</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-on-surface-variant md:text-lg">
              {config.introDescription}
            </p>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-8">
              <div className="border-l-2 border-secondary pl-4">
                <h3 className="font-headline text-4xl font-bold text-primary">{config.campusMetricValue}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant">
                  {config.campusMetricLabel}
                </p>
              </div>
              <div className="border-l-2 border-secondary pl-4">
                <h3 className="font-headline text-4xl font-bold text-primary">{config.excellenceMetricValue}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-on-surface-variant">
                  {config.excellenceMetricLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-surface-container-high shadow-lg">
              <img
                alt={introImage.alt}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
                src={introImage.url}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">{config.featuredTitle}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-on-surface-variant">{config.featuredDescription}</p>
          </div>
          {featuredAwards.length > 0 ? (
            <FeaturedRecognitionsSlider awards={featuredAwards} />
          ) : (
            <div className="rounded-lg border border-dashed border-outline-variant/70 bg-white/70 p-8 text-center text-sm text-on-surface-variant">
              Featured recognitions will appear after awards are selected and published.
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="font-headline text-3xl font-bold text-primary md:text-4xl">{config.pillarsTitle}</h2>
            <p className="mt-2 text-on-surface-variant">{config.pillarsDescription}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {config.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.iconKey] ?? BookOpen;
              const toneClassName =
                index === 1 ? 'bg-secondary-container/35 text-secondary' : index === 2 ? 'bg-tertiary/10 text-tertiary' : 'bg-primary/10 text-primary';

              return (
                <article className="rounded-lg border border-outline-variant/30 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1" key={`${pillar.title}-${index}`}>
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-full ${toneClassName}`}>
                    {pillar.iconImage ? (
                      <img alt={pillar.iconImage.alt} className="h-7 w-7 object-contain" referrerPolicy="no-referrer" src={pillar.iconImage.url} />
                    ) : (
                      <Icon className="h-6 w-6" />
                    )}
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-on-surface-variant">{pillar.description}</p>
                  {pillar.items.length > 0 ? (
                    <ul className="mt-6 space-y-3 text-sm text-on-surface">
                      {pillar.items.map((item) => (
                        <li className="flex items-start gap-2" key={item}>
                          <Star className="mt-0.5 h-4 w-4 shrink-0 fill-secondary text-secondary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {config.certifications.length > 0 ? (
        <section className="border-y border-outline-variant/30 bg-surface-container-low px-6 py-20 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-headline text-3xl font-bold text-primary">{config.certificationsTitle}</h2>
            <div className="mt-12 flex flex-wrap justify-center gap-10 md:gap-20">
              {config.certifications.map((certification, index) => {
                const Icon = certificationIcons[certification.iconKey] ?? Award;

                return (
                  <article className="flex w-40 flex-col items-center gap-4" key={`${certification.title}-${index}`}>
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-md">
                      {certification.iconImage ? (
                        <img alt={certification.iconImage.alt} className="h-10 w-10 object-contain" referrerPolicy="no-referrer" src={certification.iconImage.url} />
                      ) : (
                        <Icon className="h-9 w-9" />
                      )}
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-on-surface">{certification.title}</h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {config.milestones.length > 0 ? (
        <section className="bg-surface px-6 py-20 lg:px-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-14 text-center font-headline text-3xl font-bold text-primary md:text-4xl">
              {config.milestonesTitle}
            </h2>
            <div className="relative pl-8 md:pl-0">
              <div className="absolute bottom-0 left-3 top-0 w-px bg-outline-variant md:left-1/2 md:-translate-x-1/2" />
              <div className="space-y-12">
                {config.milestones.map((milestone, index) => {
                  const isEven = index % 2 === 0;

                  return (
                    <article
                      className={`relative grid gap-3 md:grid-cols-2 md:gap-16 ${isEven ? '' : 'md:[&>div:first-child]:col-start-2'}`}
                      key={`${milestone.year}-${milestone.title || index}`}
                    >
                      <div className={`${isEven ? 'md:text-right' : 'md:text-left'} ${isEven ? '' : 'md:row-start-1'}`}>
                        {milestone.title ? (
                          <h3 className="font-headline text-lg font-bold text-on-surface">{milestone.title}</h3>
                        ) : null}
                        {milestone.description ? (
                          <p className="mt-2 text-sm leading-6 text-on-surface-variant">{milestone.description}</p>
                        ) : null}
                      </div>
                      <div className={`text-left ${isEven ? '' : 'md:col-start-1 md:row-start-1 md:text-right'}`}>
                        <span className="font-headline text-2xl font-bold text-primary">{milestone.year}</span>
                      </div>
                      <span className="absolute -left-[1.35rem] top-1 h-3 w-3 rounded-full border-2 border-white bg-secondary shadow-sm md:left-1/2 md:-translate-x-1/2" />
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-surface-container-lowest px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-9 text-center font-headline text-2xl font-bold text-on-surface md:text-3xl">
            {config.galleryTitle}
          </h2>
          <MomentsOfPrideSlider images={galleryImages} />
        </div>
      </section>

    </main>
  );
}
