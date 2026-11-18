import {
  BookOpen,
  Download,
  FileText,
  Gavel,
  Shield,
  Users,
  Verified,
} from 'lucide-react';

import {
  fallbackPoliciesPageConfig,
  policyTypeLabel,
  type PoliciesPageConfig,
  type PoliciesPageIconKey,
  type PublicPageImage,
  type PublicPolicy,
} from '@/lib/about-content';

type PoliciesAndTermsDetailProps = {
  config: PoliciesPageConfig;
  policies: PublicPolicy[];
};

function formatDate(date: Date | null) {
  return date ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date) : null;
}

function documentMeta(policy: PublicPolicy) {
  const parts = [policy.versionLabel, formatDate(policy.effectiveDate)].filter(Boolean);

  return parts.length > 0 ? parts.join(' - ') : policyTypeLabel(policy.policyType);
}

function selectedDocumentPolicies(policies: PublicPolicy[], ids: string[]) {
  const policiesWithDocuments = policies.filter((policy) => policy.document);
  const policiesById = new Map(policiesWithDocuments.map((policy) => [policy.id, policy]));

  return ids
    .map((id) => policiesById.get(id))
    .filter((policy): policy is PublicPolicy => Boolean(policy));
}

function IconArt({ className, iconKey, image }: { className: string; iconKey: PoliciesPageIconKey; image?: PublicPageImage | null }) {
  if (image) {
    return <img alt={image.alt} className={`${className} object-contain`} src={image.url} />;
  }

  const icons = {
    shield: Shield,
    book: BookOpen,
    verified: Verified,
    gavel: Gavel,
    users: Users,
    file: FileText,
  };
  const Icon = icons[iconKey];

  return <Icon className={className} />;
}

function stripNumberPrefix(value: string) {
  return value.replace(/^\s*\d+(?:\.\d+)*\.?\s*/, '').replace(/:$/, '').trim();
}

export function PoliciesAndTermsDetail({ config, policies }: PoliciesAndTermsDetailProps) {
  const policyCategories = Array.isArray(config.policyCategories) ? config.policyCategories : fallbackPoliciesPageConfig.policyCategories;
  const documents = selectedDocumentPolicies(policies, config.documentPolicyIds)
    .map((policy) => ({
      label: policy.document?.label ?? policy.title,
      meta: documentMeta(policy),
      url: policy.document?.url ?? null,
  }));
  return (
    <main className="w-full overflow-hidden">
      {(config.heroTitle || config.heroDescription) ? (
        <section className="relative overflow-hidden bg-surface-container-low px-6 pt-28 pb-16 sm:py-24 sm:px-10 lg:px-24">
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="max-w-3xl">
              {config.heroTitle ? (
                <h1 className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight text-primary md:text-6xl">
                  {config.heroTitle}
                </h1>
              ) : null}
              {config.heroDescription ? (
                <p className="text-base sm:text-xl leading-relaxed text-on-surface-variant">
                  {config.heroDescription}
                </p>
              ) : null}
            </div>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/10 to-transparent" />
        </section>
      ) : null}

      {(config.introTitle || config.introDescription || config.introBadges.length > 0) ? (
        <section className="bg-surface px-6 py-20 sm:px-10 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              {config.introTitle ? <h2 className="mb-6 font-headline text-3xl font-bold text-primary">{config.introTitle}</h2> : null}
              {config.introDescription ? (
                <p className="mb-8 text-lg leading-relaxed text-on-surface-variant">
                  {config.introDescription}
                </p>
              ) : null}
              {config.introBadges.length > 0 ? (
                <div className="flex flex-wrap gap-4">
                  {config.introBadges.map((badge) => (
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary" key={badge.label}>
                      <IconArt className="h-5 w-5" iconKey={badge.iconKey} image={badge.iconImage} />
                      {badge.label}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {(config.highlightTitle || config.highlightDescription || config.secondaryHighlightTitle || config.secondaryHighlightDescription) ? (
        <section className="bg-surface-container-low px-6 py-20 sm:px-10 lg:px-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
            {(config.highlightTitle || config.highlightDescription) ? (
              <div className={`relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-primary p-10 ${(config.secondaryHighlightTitle || config.secondaryHighlightDescription) ? 'md:col-span-2' : 'md:col-span-3'}`}>
                <div>
                  <IconArt className="mb-6 h-12 w-12 text-secondary-container" iconKey={config.highlightIconKey} image={config.highlightIconImage} />
                  {config.highlightTitle ? <h3 className="mb-4 font-headline text-3xl font-bold text-white">{config.highlightTitle}</h3> : null}
                  {config.highlightDescription ? (
                    <p className="max-w-lg text-lg text-white/80">
                      {config.highlightDescription}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}
            {(config.secondaryHighlightTitle || config.secondaryHighlightDescription) ? (
              <div className={`flex flex-col justify-center rounded-2xl bg-secondary-container p-10 text-center ${!(config.highlightTitle || config.highlightDescription) ? 'md:col-span-3' : ''}`}>
                <IconArt className="mx-auto mb-6 h-12 w-12 text-on-secondary-container" iconKey={config.secondaryHighlightIconKey} image={config.secondaryHighlightIconImage} />
                {config.secondaryHighlightTitle ? <h3 className="mb-4 font-headline text-2xl font-bold text-on-secondary-container">{config.secondaryHighlightTitle}</h3> : null}
                {config.secondaryHighlightDescription ? (
                  <p className="font-medium text-on-secondary-container/80">
                    {config.secondaryHighlightDescription}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {policyCategories.length > 0 ? (
        <section className="bg-surface px-6 py-14 sm:py-24 sm:px-10 lg:px-24">
          <div className="mx-auto max-w-7xl space-y-24">
            {policyCategories.map((category, categoryIndex) => (
              <div className={`grid gap-12 md:grid-cols-12 ${categoryIndex > 0 ? 'border-t border-on-surface/40 pt-24' : ''}`} key={`${category.title}-${categoryIndex}`}>
                <div className="md:col-span-4">
                  <h2 className="font-headline text-4xl font-bold leading-tight text-primary md:sticky md:top-32">
                    {categoryIndex + 1}. {stripNumberPrefix(category.title)}
                  </h2>
                </div>
                <div className="space-y-8 md:col-span-8">
                  {category.subcategories.map((subcategory, subcategoryIndex) => (
                    <article className="rounded-xl border border-outline-variant/20 bg-white p-8 shadow-sm" key={`${subcategory.title}-${subcategoryIndex}`}>
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          {subcategory.title ? (
                            <h3 className="font-headline text-2xl font-bold leading-tight text-on-surface">
                              {categoryIndex + 1}.{subcategoryIndex + 1}. {stripNumberPrefix(subcategory.title)}{subcategory.description ? ':' : ''}
                            </h3>
                          ) : null}
                          {subcategory.description ? (
                            <p className={`${subcategory.title ? 'mt-4 ' : ''}text-lg leading-relaxed text-on-surface-variant`}>{subcategory.description}</p>
                          ) : null}
                        </div>
                        {subcategory.document ? (
                          <a
                            aria-label={`Download ${subcategory.document.label}`}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-secondary hover:text-on-secondary"
                            href={subcategory.document.url}
                          >
                            <Download className="h-5 w-5" />
                          </a>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {documents.length > 0 ? (
        <section className="bg-surface-container-highest px-6 py-20 sm:px-10 lg:px-24">
          <div className="mx-auto max-w-7xl">
            {(config.documentsTitle || config.documentsDescription) ? (
              <div className="mb-16 text-center">
                {config.documentsTitle ? <h2 className="mb-4 font-headline text-3xl font-bold text-primary">{config.documentsTitle}</h2> : null}
                {config.documentsDescription ? <p className="text-on-surface-variant">{config.documentsDescription}</p> : null}
              </div>
            ) : null}
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
              {documents.map((document, index) => {
                const content = (
                  <>
                    <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg ${index === 0 ? 'bg-secondary-container text-secondary' : 'bg-primary-container text-white'}`}>
                      <FileText className="h-8 w-8" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-primary">{document.label}</h4>
                      <p className="text-sm text-on-surface-variant">{document.meta}</p>
                    </div>
                    <Download className="h-5 w-5 shrink-0 text-primary" />
                  </>
                );

                return (
                  <a className="flex items-center gap-6 rounded-xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1" href={document.url ?? undefined} key={document.label}>
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

    </main>
  );
}
