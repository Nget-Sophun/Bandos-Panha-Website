'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { publicLocales } from '@/i18n/public-site-translations';
import { usePublicLanguage } from '@/components/LanguageProvider';
import type { PublicLocale } from '@/i18n/public-site-translations';

const localeFlagSources: Record<PublicLocale, string> = {
  en: '/uk_flag.html',
  km: '/cambodia_flag.html',
};

const localeFlagTitles: Record<PublicLocale, string> = {
  en: 'United Kingdom flag',
  km: 'Cambodia flag',
};

function LocaleFlag({ code }: { code: PublicLocale }) {
  return (
    <span aria-hidden className="relative block h-4 w-6 overflow-hidden rounded-[2px] bg-white shadow-sm ring-1 ring-black/10">
      <iframe
        className="pointer-events-none h-full w-full border-0"
        src={localeFlagSources[code]}
        tabIndex={-1}
        title={localeFlagTitles[code]}
      />
    </span>
  );
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = usePublicLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);
  const activeLocale = publicLocales.find((item) => item.code === locale) ?? publicLocales[0];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!switcherRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={`relative ${compact ? 'w-full' : ''}`} data-i18n-ignore ref={switcherRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Switch language"
        className={`flex items-center justify-center gap-1.5 rounded-full border border-outline-variant/60 bg-white/90 text-primary shadow-sm transition-colors hover:bg-white hover:text-primary-container ${
          compact ? 'w-full justify-between px-4 py-2.5' : 'h-9 min-w-12 px-2.5'
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <LocaleFlag code={activeLocale.code} />
        {compact ? <span className="text-sm font-bold">{activeLocale.label}</span> : null}
        <ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen ? (
        <div
          className={`absolute right-0 z-50 min-w-36 overflow-hidden rounded-xl border border-outline-variant/60 bg-white p-1.5 shadow-xl ${
            compact ? 'left-0 right-0' : ''
          } ${compact ? 'bottom-[calc(100%+0.5rem)]' : 'top-[calc(100%+0.5rem)]'}`}
          role="listbox"
        >
          {publicLocales.map((item) => {
            const isActive = item.code === locale;

            return (
              <button
                aria-selected={isActive}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-bold transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`}
                key={item.code}
                onClick={() => {
                  setLocale(item.code);
                  setIsOpen(false);
                }}
                role="option"
                type="button"
              >
                <LocaleFlag code={item.code} />
                <span className="flex-1">{item.label}</span>
                {isActive ? <Check aria-hidden className="h-4 w-4" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
