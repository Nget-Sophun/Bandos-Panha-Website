'use client';

import { useState } from 'react';

type LocaleKey = 'en' | 'km';

type NewsLanguageFieldsProps = {
  english: {
    title: string;
    summary: string;
    body: string;
    seoTitle: string;
    seoDescription: string;
  };
  khmer: {
    title: string;
    summary: string;
    body: string;
    seoTitle: string;
    seoDescription: string;
  };
};

const locales: Array<{ key: LocaleKey; label: string; helper: string }> = [
  { key: 'en', label: 'English', helper: 'Primary public text and slug source' },
  { key: 'km', label: 'Khmer (ភាសាខ្មែរ)', helper: 'Shown when visitors switch the site to Khmer' },
];

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export function NewsLanguageFields({ english, khmer }: NewsLanguageFieldsProps) {
  const [activeLocale, setActiveLocale] = useState<LocaleKey>('en');

  return (
    <section className="overflow-hidden rounded-lg border border-[#d9e5de] bg-white shadow-sm">
      <div className="flex border-b border-[#d9e5de] bg-[#f8faf9]">
        {locales.map((locale) => {
          const isActive = locale.key === activeLocale;

          return (
            <button
              aria-pressed={isActive}
              className={`border-b-2 px-5 py-3 text-left text-sm font-bold uppercase tracking-[0.08em] transition ${
                isActive
                  ? 'border-[#0f3d2e] bg-white text-[#0f3d2e]'
                  : 'border-transparent text-[#7b8a82] hover:bg-white/70 hover:text-[#0f3d2e]'
              }`}
              key={locale.key}
              onClick={() => setActiveLocale(locale.key)}
              type="button"
            >
              {locale.label}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <p className="mb-5 text-sm text-[#607268]">
          {locales.find((locale) => locale.key === activeLocale)?.helper}
        </p>
        {locales.map((locale) => {
          const fieldSuffix = locale.key === 'en' ? '' : 'Km';
          const values = locale.key === 'en' ? english : khmer;

          return (
            <div className={locale.key === activeLocale ? 'grid gap-5' : 'hidden'} key={locale.key}>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`title${fieldSuffix}`}>
                  Title
                </label>
                <input
                  className={fieldClassName()}
                  defaultValue={values.title}
                  id={`title${fieldSuffix}`}
                  maxLength={180}
                  name={`title${fieldSuffix}`}
                />
              </div>

              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`summary${fieldSuffix}`}>
                  Summary
                </label>
                <textarea
                  className={`${fieldClassName()} min-h-24`}
                  defaultValue={values.summary}
                  id={`summary${fieldSuffix}`}
                  maxLength={320}
                  name={`summary${fieldSuffix}`}
                />
              </div>

              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`body${fieldSuffix}`}>
                  Body
                </label>
                <textarea
                  className={`${fieldClassName()} min-h-72`}
                  defaultValue={values.body}
                  id={`body${fieldSuffix}`}
                  name={`body${fieldSuffix}`}
                />
              </div>

              <div className="rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4">
                <h3 className="mb-4 text-sm font-bold text-[#0f3d2e]">SEO</h3>
                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="space-y-2">
                    <label className={labelClassName()} htmlFor={`seoTitle${fieldSuffix}`}>
                      SEO Title
                    </label>
                    <input
                      className={fieldClassName()}
                      defaultValue={values.seoTitle}
                      id={`seoTitle${fieldSuffix}`}
                      maxLength={70}
                      name={`seoTitle${fieldSuffix}`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className={labelClassName()} htmlFor={`seoDescription${fieldSuffix}`}>
                      SEO Description
                    </label>
                    <input
                      className={fieldClassName()}
                      defaultValue={values.seoDescription}
                      id={`seoDescription${fieldSuffix}`}
                      maxLength={160}
                      name={`seoDescription${fieldSuffix}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
