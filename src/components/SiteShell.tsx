'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AudienceScrollReveal } from '@/components/AudienceScrollReveal';
import { Drawer } from '@/components/Drawer';
import { Footer } from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageProvider';
import { Navbar } from '@/components/Navbar';
import type { PublicCampus } from '@/lib/campuses';
import type { PublicSiteSettings } from '@/lib/settings';

export function SiteShell({
  children,
  settings,
  campuses,
  khmerTranslations,
}: {
  children: ReactNode;
  settings: PublicSiteSettings;
  campuses: PublicCampus[];
  khmerTranslations: Record<string, string>;
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return <>{children}</>;
  }

  return (
    <LanguageProvider khmerTranslations={khmerTranslations}>
      <div className="audience-site min-h-screen bg-surface flex flex-col">
        <AudienceScrollReveal />
        <Navbar displayName={settings.displayName} onMenuClick={() => setIsDrawerOpen(true)} />
        <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} campuses={campuses} />
        <div className="flex-grow">{children}</div>
        <Footer settings={settings} campuses={campuses} />
      </div>
    </LanguageProvider>
  );
}
