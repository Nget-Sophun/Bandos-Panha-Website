'use client';

import { startTransition, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePublicLanguage } from '@/components/LanguageProvider';
import { 
  BookOpen, 
  Globe, 
  Languages, 
  ShieldCheck, 
  Users, 
  MapPin, 
  GraduationCap,
  Heart,
  ArrowRight,
  Building2,
  Expand,
} from 'lucide-react';
import { ImageLightboxModal } from '@/components/ImageLightboxModal';
import type { HomeImage, HomePageContent, HomeTrustIconKey } from '@/lib/home-content';

export type HomeProgramFeature = {
  slug: string;
  title: string;
  desc: string;
  image: string | null;
  href: string;
};

export type HomeCampusFeature = {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type HomeNewsFeature = {
  slug: string;
  title: string;
  titleKm?: string | null;
  excerpt: string;
  excerptKm?: string | null;
  date: string;
  image: string | null;
  imageAlt: string;
};

type ProgramVisual = {
  icon: ReactNode;
  color: string;
  reverse?: boolean;
};

const programVisuals: Record<string, ProgramVisual> = {
  'khmer-general-education': {
    icon: <GraduationCap className="w-8 h-8" />,
    color: 'bg-primary',
  },
  'english-general-education': {
    icon: <Globe className="w-8 h-8" />,
    color: 'bg-secondary',
    reverse: true,
  },
  'chinese-general-education': {
    icon: <Languages className="w-8 h-8" />,
    color: 'bg-tertiary',
  },
};

const defaultProgramVisual: ProgramVisual = {
  icon: <BookOpen className="w-8 h-8" />,
  color: 'bg-primary',
};

const HERO_VIDEO_BOOT_DELAY_MS = 250;

const trustFactorIcons: Record<HomeTrustIconKey, ReactNode> = {
  book: <BookOpen className="w-8 h-8" />,
  building: <Building2 className="w-8 h-8" />,
  graduation: <GraduationCap className="w-8 h-8" />,
  globe: <Globe className="w-8 h-8" />,
  heart: <Heart className="w-8 h-8" />,
  languages: <Languages className="w-8 h-8" />,
  map: <MapPin className="w-8 h-8" />,
  shield: <ShieldCheck className="w-8 h-8" />,
  users: <Users className="w-8 h-8" />,
};

function TrustFactorIcon({ iconImage, iconKey }: { iconImage?: HomeImage; iconKey: HomeTrustIconKey }) {
  if (iconImage?.url) {
    return <img alt={iconImage.alt || ''} className="h-8 w-8 object-contain" referrerPolicy="no-referrer" src={iconImage.url} />;
  }

  return trustFactorIcons[iconKey] ?? trustFactorIcons.book;
}

export function Home({
  content,
  programs,
  campuses,
  news,
}: {
  content: HomePageContent;
  programs: HomeProgramFeature[];
  campuses: HomeCampusFeature[];
  news: HomeNewsFeature[];
}) {
  const { locale } = usePublicLanguage();
  const [shouldLoadHeroVideo, setShouldLoadHeroVideo] = useState(false);
  const [isHeroVideoReady, setIsHeroVideoReady] = useState(false);
  const featuredCampus = campuses[0];
  const sideCampuses = campuses.slice(1, 5);
  const leadNews = news[0];
  const secondaryNews = news.slice(1);
  const partnerLogos = content.partners.logos.filter((partner) => partner.image.url);
  const shouldAnimatePartnerLogos = partnerLogos.length > 1;
  const displayedPartnerLogos = shouldAnimatePartnerLogos ? [...partnerLogos, ...partnerLogos] : partnerLogos;
  const localizeNewsText = (english: string, khmer?: string | null) =>
    locale === 'km' && khmer?.trim() ? khmer : english;
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const validGalleryImages = (content.gallery?.images ?? []).filter((image) => Boolean(image?.url?.trim()));

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      startTransition(() => {
        setShouldLoadHeroVideo(true);
      });
    }, HERO_VIDEO_BOOT_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-primary md:h-[921px]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary" />
          <img
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${isHeroVideoReady ? 'opacity-0' : 'opacity-100'}`}
            src={content.hero.poster.url}
            alt={content.hero.poster.alt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -inset-y-8 inset-x-0 overflow-hidden pointer-events-none sm:inset-0" aria-hidden="true">
            {shouldLoadHeroVideo ? (
              <iframe
                className={`absolute left-1/2 top-1/2 h-[calc(100%+96px)] min-h-[56.25vw] w-[calc(177.78vh+180px)] min-w-[calc(100%+180px)] -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-1000 ease-out sm:h-full sm:w-[177.78vh] sm:min-w-full ${isHeroVideoReady ? 'opacity-100' : 'opacity-0'}`}
                src={content.hero.videoUrl}
                title="Bandos Panha School hero video"
                allow="autoplay; fullscreen; picture-in-picture"
                loading="eager"
                allowFullScreen
                tabIndex={-1}
                onLoad={() => setIsHeroVideoReady(true)}
              />
            ) : null}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/55 via-primary/10 to-transparent"></div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-surface">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <img
              alt="Bandos Panha logo"
              className="mx-auto mb-6 h-16 sm:h-20 w-auto object-contain"
              src="/logo-bandospanha.svg"
            />
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-headline font-extrabold text-primary mb-8 sm:mb-12 leading-tight tracking-tight">
              {content.intro.title}
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-on-surface-variant font-body leading-relaxed space-y-8">
            <p className="text-lg">
              {content.intro.paragraphs[0]}
            </p>
          </div>
        </div>
      </section>

      {partnerLogos.length > 0 ? (
        <section className="border-y border-primary bg-primary py-10">
          <div className="mx-auto max-w-screen-xl px-5 sm:px-8">
            <h2 className="text-center text-2xl sm:text-3xl font-headline font-black text-white tracking-tight lg:text-4xl">
              {content.partners.title}
            </h2>
          </div>
          <div className={`partners-logo-marquee mx-auto mt-10 max-w-screen-2xl overflow-hidden px-8 ${shouldAnimatePartnerLogos ? '' : 'flex justify-center'}`}>
            <div className={`flex w-max flex-nowrap items-center gap-8 ${shouldAnimatePartnerLogos ? 'partners-logo-track' : ''}`}>
              {displayedPartnerLogos.map((partner, index) => {
                const isDuplicate = shouldAnimatePartnerLogos && index >= partnerLogos.length;
                const logo = (
                  <img
                    alt={partner.image.alt}
                    className="mx-auto max-h-24 w-full max-w-56 object-contain opacity-100 transition duration-300 hover:scale-105 md:max-h-28 md:max-w-64"
                    referrerPolicy="no-referrer"
                    src={partner.image.url}
                  />
                );

                return partner.linkUrl ? (
                  <a
                    aria-label={partner.image.alt || `Partner ${index + 1}`}
                    aria-hidden={isDuplicate}
                    className="flex h-32 w-60 shrink-0 items-center justify-center rounded-lg p-4 transition hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary/30 md:h-36 md:w-72"
                    href={partner.linkUrl}
                    key={`partner-logo-${index}`}
                    rel="noopener noreferrer"
                    tabIndex={isDuplicate ? -1 : undefined}
                    target="_blank"
                  >
                    {logo}
                  </a>
                ) : (
                  <div
                    aria-hidden={isDuplicate}
                    className="flex h-32 w-60 shrink-0 items-center justify-center rounded-lg p-4 md:h-36 md:w-72"
                    key={`partner-logo-${index}`}
                  >
                    {logo}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Academic Programs */}
      <section id="academic-programs" className="scroll-mt-28 py-16 sm:py-24 lg:py-32 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14 sm:mb-24">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-black text-primary mb-6 tracking-tight">{content.programs.title}</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto font-body">{content.programs.description}</p>
          </div>
          <div className="space-y-16 sm:space-y-24">
            {programs.length > 0 ? (
              programs.map((program, idx) => {
                const visual = programVisuals[program.slug] ?? defaultProgramVisual;

                return (
                  <div key={program.slug} className={`flex flex-col md:flex-row items-center gap-8 sm:gap-12 lg:gap-20 ${visual.reverse ? 'md:flex-row-reverse' : ''}`}>
                    {program.image ? (
                      <div className="w-full md:w-1/2 flex justify-center">
                        <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl bg-white">
                          <img 
                            className="w-full aspect-square object-cover object-[center_20%]" 
                            src={program.image} 
                            alt={program.title}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    ) : null}
                    <div className="w-full md:w-1/2">
                      <div className={`w-16 h-16 ${visual.color} text-white rounded-2xl flex items-center justify-center mb-6 sm:mb-8`}>
                        {visual.icon}
                      </div>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-headline font-extrabold text-primary mb-6 tracking-tight">{program.title}</h3>
                      <p className="text-lg text-on-surface-variant mb-8 leading-relaxed font-body">{program.desc}</p>
                      <Link href={program.href} className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl bg-white p-10 text-center text-on-surface-variant shadow-sm">
                Published academic programs will appear here once they are available.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="py-16 sm:py-24 lg:py-32 bg-surface">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8">
          <div className="mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-black text-primary mb-6 text-left tracking-tight">{content.trust.title}</h2>
            <p className="text-on-surface-variant max-w-2xl text-left font-body">{content.trust.description}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-8 sm:gap-x-16 gap-y-8 sm:gap-y-12">
            {content.trust.factors.map((factor, idx) => (
              <div key={idx} className="flex items-start gap-6 border-b border-outline-variant/30 pb-8">
                <div className="text-primary flex-shrink-0">
                  <TrustFactorIcon iconImage={factor.iconImage} iconKey={factor.iconKey} />
                </div>
                <div>
                  <h4 className="text-xl font-headline font-bold text-primary mb-2">{factor.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed font-body text-sm">{factor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Testimonial */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row gap-8 sm:gap-12 items-center">
            <div className="w-full md:w-1/2">
              <img
                className="rounded-2xl shadow-2xl w-full aspect-square object-cover"
                src={content.intro.image.url}
                alt={content.intro.image.alt}
                referrerPolicy="no-referrer"
              />
            </div>
            <blockquote className="w-full md:w-1/2 border-l-4 border-secondary pl-5 sm:pl-8 py-4">
              <p className="text-xl sm:text-2xl font-headline font-bold text-primary italic mb-4 leading-snug">&quot;{content.intro.quote}&quot;</p>
              <cite className="text-xs font-bold text-on-surface-variant uppercase tracking-widest not-italic">- {content.intro.quoteAuthor}</cite>
            </blockquote>
          </div>
          <div className="prose prose-lg max-w-none text-on-surface-variant font-body leading-relaxed space-y-8 mt-12 sm:mt-16">
            {content.intro.paragraphs.slice(1).map((paragraph, index) => (
              <p className="text-lg" key={`founder-paragraph-${index}`}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Campuses */}
      <section className="py-16 sm:py-24 lg:py-32 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-black text-primary tracking-tight">{content.campuses.title}</h2>
            <Link href="/campuses" className="self-start sm:self-auto bg-white hover:bg-surface text-primary px-8 py-3 rounded-lg font-bold transition-all shadow-lg text-sm border border-outline-variant/40">
              {content.campuses.ctaLabel}
            </Link>
          </div>
          {featuredCampus ? (
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 lg:min-h-[600px]">
              <Link href={`/campuses/${featuredCampus.slug}`} className="lg:col-span-8 relative overflow-hidden rounded-3xl group block min-h-[420px]">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                  src={featuredCampus.image} 
                  alt={featuredCampus.imageAlt}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-12">
                  <h3 className="text-3xl font-headline font-black text-white mb-2 tracking-tight">{featuredCampus.name}</h3>
                  <p className="text-white/80 flex items-center gap-2 font-body text-sm">
                    <MapPin className="w-4 h-4" /> {featuredCampus.location}
                  </p>
                </div>
              </Link>
              <div className="lg:col-span-4 overflow-y-auto pr-4 space-y-6 custom-scrollbar">
                {sideCampuses.map((campus) => (
                  <Link key={campus.id} href={`/campuses/${campus.slug}`} className="group bg-white p-4 rounded-2xl flex gap-4 hover:shadow-xl transition-all cursor-pointer">
                    <img 
                      className="w-24 h-24 rounded-xl object-cover" 
                      src={campus.image} 
                      alt={campus.imageAlt}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-headline font-bold text-primary tracking-tight">{campus.name}</h4>
                      <p className="text-[11px] text-on-surface-variant flex items-center gap-1 mt-1 font-body">
                        <MapPin className="w-3 h-3" /> {campus.location}
                      </p>
                      <p className="text-xs mt-2 text-on-surface-variant line-clamp-2 font-body">{campus.description}</p>
                    </div>
                  </Link>
                ))}
                <Link href="/campuses" className="group bg-white p-4 rounded-2xl flex gap-4 hover:shadow-xl transition-all cursor-pointer">
                  <div className="w-24 h-24 rounded-xl bg-surface-container-high flex items-center justify-center">
                    <Building2 className="text-3xl text-outline" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-primary tracking-tight">Explore all published campuses</h4>
                    <p className="text-[11px] text-on-surface-variant flex items-center gap-1 mt-1 font-body">
                      <MapPin className="w-3 h-3" /> {campuses.length} locations
                    </p>
                    <p className="text-xs mt-2 text-on-surface-variant line-clamp-2 font-body">Browse the current campus directory managed by the admin team.</p>
                  </div>
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-10 text-center text-on-surface-variant shadow-sm">
              Featured campuses will appear here once published.
            </div>
          )}
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-16 sm:py-24 lg:py-32 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8">
          <div className="flex justify-between items-center gap-4 mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-black text-primary tracking-tight">{content.news.title}</h2>
            <Link className="shrink-0 text-secondary font-bold hover:underline font-headline text-sm tracking-wide" href="/news-and-events">{content.news.ctaLabel}</Link>
          </div>
          {leadNews ? (
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
              <div className="lg:col-span-8">
                <Link href={`/news-and-events/${leadNews.slug}`} className="group block cursor-pointer">
                  {leadNews.image ? (
                    <div className="rounded-3xl overflow-hidden mb-8 aspect-[21/9]">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                        src={leadNews.image} 
                        alt={leadNews.imageAlt}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : null}
                  <div className="space-y-4">
                    <time className="text-secondary font-bold text-[10px] uppercase tracking-[0.2em] font-headline">{leadNews.date}</time>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-headline font-black text-primary group-hover:text-secondary transition-colors tracking-tight" data-i18n-ignore>
                      {localizeNewsText(leadNews.title, leadNews.titleKm)}
                    </h3>
                    <p className="text-lg text-on-surface-variant leading-relaxed font-body" data-i18n-ignore>
                      {localizeNewsText(leadNews.excerpt, leadNews.excerptKm)}
                    </p>
                    <span className="inline-block text-primary font-bold border-b-2 border-primary mt-4 font-headline text-sm tracking-wide">Read Full Story</span>
                  </div>
                </Link>
              </div>
              <div className="lg:col-span-4 space-y-8 lg:space-y-12">
                {secondaryNews.map((item) => (
                  <Link href={`/news-and-events/${item.slug}`} key={item.slug} className="group cursor-pointer flex flex-col gap-4">
                    {item.image ? (
                      <div className="rounded-2xl overflow-hidden aspect-video">
                        <img 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          src={item.image} 
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : null}
                    <div>
                      <time className="text-secondary font-bold text-[10px] uppercase tracking-[0.2em] font-headline">{item.date}</time>
                      <h4 className="text-xl font-headline font-bold text-primary group-hover:text-secondary mt-2 tracking-tight" data-i18n-ignore>
                        {localizeNewsText(item.title, item.titleKm)}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-surface-container-low p-10 text-center text-on-surface-variant">
              Published news and events will appear here once they are available.
            </div>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section id="life-at-bandos-panha" className="scroll-mt-28 py-16 sm:py-24 lg:py-32 bg-surface-container-low overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-black text-primary text-center tracking-tight">{content.gallery.title}</h2>
          <p className="mt-3 text-center text-sm sm:text-base text-on-surface-variant max-w-xl mx-auto font-body">
            A glimpse into the daily learning, vibrant activities, and joyful community at Bandos Panha School.
          </p>
        </div>

        {validGalleryImages.length > 0 ? (
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {validGalleryImages.map((image, index) => (
                <div
                  aria-label={`View full photo: ${image.alt || `Photo ${index + 1}`}`}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-outline-variant/20 aspect-[4/3]"
                  key={`${image.url}-${index}`}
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
                    alt={image.alt || `Life at Bandos Panha photo ${index + 1}`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    src={image.url}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between text-white">
                      <span className="text-xs sm:text-sm font-semibold truncate pr-2 font-headline">{image.alt || 'Life at Bandos Panha'}</span>
                      <span className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white shrink-0 hover:bg-white/30 transition-colors">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <ImageLightboxModal
          currentIndex={activeLightboxIndex ?? 0}
          images={validGalleryImages.map((img) => ({
            url: img.url,
            alt: img.alt,
          }))}
          isOpen={activeLightboxIndex !== null}
          onClose={() => setActiveLightboxIndex(null)}
          onNavigate={(index) => setActiveLightboxIndex(index)}
        />
      </section>

    </main>
  );
}
