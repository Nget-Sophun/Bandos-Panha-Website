'use client';

import { useState, type ReactNode } from 'react';

type AdminLanguageTabsProps = {
  english: ReactNode;
  khmer: ReactNode;
};

export function AdminLanguageTabs({ english, khmer }: AdminLanguageTabsProps) {
  const [activeLocale, setActiveLocale] = useState<'en' | 'km'>('en');

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-lg border border-[#d9e5de] bg-white shadow-sm">
        <div className="flex border-b border-[#d9e5de] bg-[#f8faf9]">
          <button
            aria-pressed={activeLocale === 'en'}
            className={`border-b-2 px-5 py-3 text-left text-sm font-bold uppercase tracking-[0.08em] transition ${
              activeLocale === 'en'
                ? 'border-[#0f3d2e] bg-white text-[#0f3d2e]'
                : 'border-transparent text-[#7b8a82] hover:bg-white/70 hover:text-[#0f3d2e]'
            }`}
            onClick={() => setActiveLocale('en')}
            type="button"
          >
            English
          </button>
          <button
            aria-pressed={activeLocale === 'km'}
            className={`border-b-2 px-5 py-3 text-left text-sm font-bold uppercase tracking-[0.08em] transition ${
              activeLocale === 'km'
                ? 'border-[#0f3d2e] bg-white text-[#0f3d2e]'
                : 'border-transparent text-[#7b8a82] hover:bg-white/70 hover:text-[#0f3d2e]'
            }`}
            onClick={() => setActiveLocale('km')}
            type="button"
          >
            Khmer (ភាសាខ្មែរ)
          </button>
        </div>
      </div>

      <div className={activeLocale === 'en' ? 'block' : 'hidden'}>{english}</div>
      <div className={activeLocale === 'km' ? 'block' : 'hidden'}>{khmer}</div>
    </div>
  );
}
