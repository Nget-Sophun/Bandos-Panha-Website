'use client';

import { usePublicLanguage } from '@/components/LanguageProvider';

type LocalizedNewsTextProps = {
  en: string;
  km?: string | null;
};

export function LocalizedNewsText({ en, km }: LocalizedNewsTextProps) {
  const { locale } = usePublicLanguage();
  const text = locale === 'km' && km?.trim() ? km : en;

  return <span data-i18n-ignore>{text}</span>;
}
