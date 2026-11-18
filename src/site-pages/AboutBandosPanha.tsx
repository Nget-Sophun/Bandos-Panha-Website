'use client';

import { motion } from 'motion/react';
import {
  Beaker,
  Building2,
  CheckCircle2,
  Cpu,
  Eye,
  GraduationCap,
  Handshake,
  Languages,
  Lightbulb,
  MapPin,
  Rocket,
  Scale,
  ShieldCheck,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react';

import type { AboutIconKey, AboutImage, AboutPageContent } from '@/lib/about-content';

type AboutBandosPanhaProps = {
  content: AboutPageContent;
};

const iconMap: Record<AboutIconKey, LucideIcon> = {
  beaker: Beaker,
  building: Building2,
  check: CheckCircle2,
  cpu: Cpu,
  graduation: GraduationCap,
  handshake: Handshake,
  languages: Languages,
  lightbulb: Lightbulb,
  map: MapPin,
  rocket: Rocket,
  scale: Scale,
  shield: ShieldCheck,
  trophy: Trophy,
  users: Users,
};

function Icon({ iconImage, iconKey, className }: { iconImage?: AboutImage; iconKey: AboutIconKey; className: string }) {
  if (iconImage?.url) {
    return <img alt={iconImage.alt || ''} className={`${className} object-contain`} referrerPolicy="no-referrer" src={iconImage.url} />;
  }

  const Component = iconMap[iconKey] ?? CheckCircle2;

  return <Component className={className} />;
}

function curriculumOverlayClassName(overlay: AboutPageContent['curriculum']['paths'][number]['overlay']) {
  switch (overlay) {
    case 'green':
      return 'from-emerald-950/95 via-emerald-950/20 to-transparent';
    case 'gold':
      return 'from-secondary/95 via-secondary/20 to-transparent';
    case 'black':
    default:
      return 'from-black/90 via-black/20 to-transparent';
  }
}

export function AboutBandosPanha({ content }: AboutBandosPanhaProps) {
  const curriculumPaths = content.curriculum.paths.slice(0, 3);
  const hasVision = Boolean(content.missionVision.visionTitle || content.missionVision.visionBody);
  const hasMission = Boolean(content.missionVision.missionTitle || content.missionVision.missionBody);
  const visibleValues = content.missionVision.values.filter((v) => Boolean(v.title || v.description));
  const hasValues = Boolean(content.missionVision.valuesTitle || visibleValues.length > 0);
  const visibleCardsCount = (hasVision ? 1 : 0) + (hasMission ? 1 : 0) + (hasValues ? 1 : 0);

  return (
    <main className="w-full">
      <section className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 z-0">
          <img
            alt={content.hero.image.alt}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
            src={content.hero.image.url}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-white">
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight md:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.1 }}
          >
            {content.hero.title}
          </motion.h1>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            {content.hero.description}
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-24 lg:py-32 bg-surface px-5 sm:px-8">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-primary font-headline font-bold mb-10 leading-tight italic">
              {content.overview.title}
            </h2>
            <div className="space-y-8 text-on-surface-variant text-lg leading-loose font-body">
              {content.overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-3xl sm:rounded-[40px] overflow-hidden shadow-2xl relative group">
              <img
                alt={content.overview.image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
                src={content.overview.image.url}
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
            <motion.div
              className="absolute -bottom-6 -left-3 sm:-bottom-10 sm:-left-10 bg-secondary-container p-6 sm:p-10 rounded-3xl sm:rounded-[32px] shadow-2xl max-w-[220px] sm:max-w-[300px] border-4 border-white"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="font-headline text-4xl sm:text-5xl text-on-secondary-container font-black mb-2 italic">
                {content.overview.badgeValue}
              </p>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-on-secondary-container/70">
                {content.overview.badgeLabel}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-24 bg-surface-container-low px-5 sm:px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-12">
            {content.stats.map((stat) => (
              <div className="p-8 sm:p-12 bg-white rounded-3xl sm:rounded-[40px] shadow-xl text-center group hover:-translate-y-2 transition-all duration-500 border border-outline-variant/10" key={`${stat.value}-${stat.label}`}>
                <div className="text-primary mb-8 flex justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-12 h-12" iconImage={stat.iconImage} iconKey={stat.iconKey} />
                </div>
                <h3 className="text-4xl font-headline font-bold text-primary mb-3 italic">{stat.value}</h3>
                <p className="text-on-surface-variant font-bold uppercase tracking-widest text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {visibleCardsCount > 0 ? (
        <section className="py-16 sm:py-24 lg:py-32 px-5 sm:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div
              className={`grid gap-6 lg:gap-10 ${
                visibleCardsCount === 3
                  ? 'grid-cols-1 lg:grid-cols-3'
                  : visibleCardsCount === 2
                  ? 'grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto'
                  : 'grid-cols-1 max-w-2xl mx-auto'
              }`}
            >
              {hasVision ? (
                <div className="group p-8 sm:p-12 lg:p-16 bg-white rounded-[32px] sm:rounded-[48px] shadow-2xl hover:bg-primary transition-all duration-700 border border-outline-variant/10">
                  <div className="bg-primary/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 sm:mb-10 group-hover:bg-white/20 transition-colors">
                    <Eye className="w-10 h-10 text-primary group-hover:text-white" />
                  </div>
                  {content.missionVision.visionTitle ? (
                    <h3 className="text-3xl sm:text-4xl font-headline font-bold mb-8 group-hover:text-white transition-colors italic">
                      {content.missionVision.visionTitle}
                    </h3>
                  ) : null}
                  {content.missionVision.visionBody ? (
                    <p className="text-xl text-on-surface-variant leading-relaxed group-hover:text-white/80 transition-colors">
                      {content.missionVision.visionBody}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {hasMission ? (
                <div className="group p-8 sm:p-12 lg:p-16 bg-white rounded-[32px] sm:rounded-[48px] shadow-2xl hover:bg-secondary transition-all duration-700 border border-outline-variant/10">
                  <div className="bg-secondary/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 sm:mb-10 group-hover:bg-white/20 transition-colors">
                    <Rocket className="w-10 h-10 text-secondary group-hover:text-white" />
                  </div>
                  {content.missionVision.missionTitle ? (
                    <h3 className="text-3xl sm:text-4xl font-headline font-bold mb-8 group-hover:text-white transition-colors italic">
                      {content.missionVision.missionTitle}
                    </h3>
                  ) : null}
                  {content.missionVision.missionBody ? (
                    <p className="text-xl text-on-surface-variant leading-relaxed group-hover:text-white/80 transition-colors">
                      {content.missionVision.missionBody}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {hasValues ? (
                <div className="p-8 sm:p-12 lg:p-16 bg-surface-container-high rounded-[32px] sm:rounded-[48px] shadow-xl border border-outline-variant/10">
                  {content.missionVision.valuesTitle ? (
                    <h3 className="text-3xl sm:text-4xl font-headline font-bold mb-10 sm:mb-12 italic text-primary">
                      {content.missionVision.valuesTitle}
                    </h3>
                  ) : null}
                  {visibleValues.length > 0 ? (
                    <ul className="space-y-10">
                      {visibleValues.map((value, index) => (
                        <li className="flex gap-6" key={`${value.title}-${index}`}>
                          <div className="text-primary shrink-0 mt-1">
                            <Icon className="w-6 h-6" iconImage={value.iconImage} iconKey={value.iconKey} />
                          </div>
                          <div>
                            {value.title ? <h4 className="font-bold text-xl text-primary mb-2">{value.title}</h4> : null}
                            {value.description ? <p className="text-on-surface-variant leading-relaxed">{value.description}</p> : null}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-16 sm:py-24 lg:py-32 bg-primary text-white px-5 sm:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-center gap-10 sm:gap-16 lg:gap-24 relative z-10">
          <div className="w-full lg:w-1/2">
            <div className="rounded-3xl sm:rounded-[48px] overflow-hidden shadow-2xl border-8 border-white/10">
              <img
                alt={content.philosophy.image.alt}
                className="w-full h-72 sm:h-[600px] object-cover"
                referrerPolicy="no-referrer"
                src={content.philosophy.image.url}
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-8 sm:space-y-10">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-headline font-bold leading-tight italic">{content.philosophy.title}</h2>
            <p className="text-lg sm:text-2xl opacity-90 leading-loose font-light">{content.philosophy.body}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-8">
              {content.philosophy.pillars.map((pillar) => (
                <div className="border-l-4 border-secondary-container pl-5 sm:pl-8" key={pillar.title}>
                  <Icon className="mb-5 w-8 h-8 text-secondary-container" iconImage={pillar.iconImage} iconKey={pillar.iconKey} />
                  <h4 className="text-2xl font-headline font-bold mb-4 italic">{pillar.title}</h4>
                  <p className="text-lg opacity-70 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 lg:py-32 px-5 sm:px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary mb-6 italic">{content.curriculum.title}</h2>
            <p className="text-lg sm:text-xl text-on-surface-variant max-w-2xl leading-relaxed">{content.curriculum.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 h-auto lg:h-[650px]">
            {curriculumPaths.map((path, index) => (
              <div
                className={`${index === 0 ? 'lg:col-span-2' : ''} relative min-h-[340px] lg:min-h-0 rounded-3xl sm:rounded-[40px] overflow-hidden group shadow-2xl`}
                key={`${path.title}-${index}`}
              >
                <img
                  alt={path.image.alt}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  src={path.image.url}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${curriculumOverlayClassName(path.overlay)} ${index === 0 ? 'p-8 sm:p-16' : 'p-6 sm:p-12'} flex flex-col justify-end`}>
                  {index === 0 ? (
                    <h3 className="text-3xl sm:text-4xl text-white font-headline font-bold mb-6 italic">{path.title}</h3>
                  ) : (
                    <h4 className="text-2xl sm:text-3xl text-white font-headline font-bold mb-4 italic">{path.title}</h4>
                  )}
                  <p className={`${index === 0 ? 'text-xl max-w-md' : 'text-lg'} text-white/80 leading-relaxed`}>
                    {path.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 lg:py-32 bg-surface-container-low px-5 sm:px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-12 sm:mb-24">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary mb-6 italic">{content.trust.title}</h2>
            <div className="w-32 h-1.5 bg-secondary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
            {content.trust.cards.map((card) => (
              <div className="bg-white p-8 sm:p-12 rounded-3xl sm:rounded-[40px] shadow-xl border-b-8 border-transparent hover:border-primary transition-all duration-500 group" key={card.title}>
                <div className="text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="w-10 h-10" iconImage={card.iconImage} iconKey={card.iconKey} />
                </div>
                <h4 className="font-headline text-2xl font-bold mb-4 italic text-primary">{card.title}</h4>
                <p className="text-on-surface-variant leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 lg:py-32 px-5 sm:px-8 bg-surface overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-24">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold italic text-primary mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {content.timeline.title}
            </motion.h2>
            <motion.div
              className="h-1.5 bg-secondary mx-auto rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
            ></motion.div>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 md:-ml-0.5 w-1 h-full bg-outline-variant/20 rounded-full overflow-hidden">
              <motion.div
                className="w-full bg-gradient-to-b from-secondary via-primary to-primary"
                initial={{ height: 0 }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                animate={{ height: '100%' }}
              ></motion.div>
            </div>

            <div className="space-y-16 sm:space-y-24">
              {content.timeline.items.map((item, index) => (
                <motion.div
                  className="relative flex flex-col md:flex-row items-center"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  key={`${item.year}-${item.title || index}`}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className={`absolute left-6 md:left-1/2 md:-ml-6 w-12 h-12 ${item.color === 'secondary' ? 'bg-secondary' : 'bg-primary'} rounded-full border-4 border-white shadow-xl z-10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5 text-white" iconImage={item.iconImage} iconKey={item.iconKey} />
                    <div className={`absolute inset-0 rounded-full ${item.color === 'secondary' ? 'bg-secondary' : 'bg-primary'} animate-ping opacity-20`}></div>
                  </div>

                  <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:translate-x-full'}`}>
                    <div className="bg-white p-8 rounded-[32px] shadow-xl border border-outline-variant/10 hover:shadow-2xl transition-all group cursor-default">
                      <span className="text-4xl font-headline font-black text-primary italic opacity-20 block mb-2 group-hover:opacity-40 transition-opacity">
                        {item.year}
                      </span>
                      {item.title?.trim() ? (
                        <h4 className="text-2xl font-headline font-bold text-primary mb-4 italic">{item.title}</h4>
                      ) : null}
                      <p className="text-on-surface-variant text-lg leading-relaxed">{item.description}</p>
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
