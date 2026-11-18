'use client';

import { useState, useEffect, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Info, GraduationCap, UserCheck, CreditCard, Newspaper, MapPin, Calendar, Mail, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { SchoolLogo } from '@/components/SchoolLogo';
import type { PublicCampus } from '@/lib/campuses';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  campuses: PublicCampus[];
}

const drawerTransition = {
  type: 'tween',
  duration: 0.26,
  ease: [0.22, 1, 0.36, 1],
} as const;

export function Drawer({ isOpen, onClose, campuses }: DrawerProps) {
  const pathname = usePathname();
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (pathname.startsWith('/about')) setExpandedGroup('About School');
      else if (pathname.startsWith('/programs')) setExpandedGroup('Programs');
      else if (pathname.startsWith('/campuses')) setExpandedGroup('Campuses');
      else setExpandedGroup(null);
    }
  }, [isOpen, pathname]);

  const handleToggle = (group: string) => {
    setExpandedGroup(expandedGroup === group ? null : group);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35 z-50"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%', opacity: 0.98 }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0.98 }}
            transition={drawerTransition}
            className="fixed inset-y-0 right-0 z-50 flex flex-col pt-8 pb-6 bg-surface h-full w-80 sm:w-96 rounded-l-2xl shadow-2xl overflow-hidden will-change-transform"
          >
            <div className="px-8 mb-10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <SchoolLogo alt="Bandos Panha Crest" className="h-10 w-auto" />
                <span className="text-xl font-headline font-bold text-primary tracking-tight">Bandos Panha</span>
              </div>
              <button onClick={onClose} className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 px-4 overflow-y-auto">
              <NavGroup 
                icon={<Info />} 
                label="About School" 
                isActive={pathname.startsWith('/about')}
                isExpanded={expandedGroup === 'About School'}
                onToggle={() => handleToggle('About School')}
                items={[
                  { label: 'About Bandos Panha', href: '/about/bandos-panha' },
                  { label: 'Government and Staff', href: '/about/government-and-staff' },
                  { label: 'Award & Certification', href: '/about/award-and-certification' },
                 // { label: 'Policies & Term Condition', href: '/about/policies-and-terms' },
                ]}
                onClose={onClose}
              />
              
              <NavGroup 
                icon={<GraduationCap />} 
                label="Programs" 
                isActive={pathname.startsWith('/programs')}
                isExpanded={expandedGroup === 'Programs'}
                onToggle={() => handleToggle('Programs')}
                items={[
                  { label: 'Khmer General Education', href: '/programs/khmer-general-education' },
                  { label: 'English General Education', href: '/programs/english-general-education' },
                  { label: 'Chinese General Education', href: '/programs/chinese-general-education' },
                ]}
                onClose={onClose}
              />

              <NavItem icon={<UserCheck />} label="Admission" href="/admission" active={pathname === '/admission'} onClick={onClose} />
              {/* <NavItem icon={<CreditCard />} label="Tuition Fee" href="/tuition-fee" active={pathname === '/tuition-fee'} onClick={onClose} /> */}
              <NavItem icon={<Newspaper />} label="News & Events" href="/news-and-events" active={pathname === '/news-and-events'} onClick={onClose} />
              
              <NavGroup 
                icon={<MapPin />} 
                label="Campuses" 
                isActive={pathname.startsWith('/campuses')}
                isExpanded={expandedGroup === 'Campuses'}
                onToggle={() => handleToggle('Campuses')}
                items={
                  campuses.length > 0
                    ? campuses.map((campus) => ({
                        label: campus.name,
                        href: `/campuses/${campus.slug}`,
                      }))
                    : [{ label: 'All Campuses', href: '/campuses' }]
                }
                onClose={onClose}
              />

              <NavItem icon={<Calendar />} label="School Calendar" href="/school-calendar" active={pathname === '/school-calendar'} onClick={onClose} />
              <NavItem icon={<Mail />} label="Contact Us" href="/contact" active={pathname === '/contact'} onClick={onClose} />
            </nav>

            <div className="mt-auto px-8 pb-6 pt-8 shrink-0 sm:pb-8">
              <LanguageSwitcher compact />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function NavItem({ icon, label, href, active = false, onClick }: { icon: ReactNode; label: string; href: string; active?: boolean; onClick: () => void }) {
  return (
    <Link 
      href={href}
      onClick={onClick}
      className={`flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-200 ${
        active 
          ? 'bg-primary/5 text-primary font-bold' 
          : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
      }`}
    >
      <span className={`w-5 h-5 ${active ? 'text-primary' : 'text-on-surface-variant/70'}`}>{icon}</span>
      <span className="font-body text-sm tracking-wide">{label}</span>
    </Link>
  );
}

function NavGroup({ icon, label, items, isActive, isExpanded, onToggle, onClose }: { icon: ReactNode; label: string; items: { label: string, href: string }[]; isActive: boolean; isExpanded: boolean; onToggle: () => void; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col">
      <button 
        onClick={onToggle}
        className={`flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-200 ${
          isActive && !isExpanded
            ? 'bg-primary/5 text-primary font-bold' 
            : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
        }`}
      >
        <div className="flex items-center gap-4">
          <span className={`w-5 h-5 ${isActive && !isExpanded ? 'text-primary' : 'text-on-surface-variant/70'}`}>{icon}</span>
          <span className="font-body text-sm tracking-wide">{label}</span>
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-primary' : 'text-on-surface-variant/50'}`} />
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col pl-13 pr-4 py-1 space-y-0.5 border-l border-outline-variant/20 ml-6 my-1">
              {items.map((item, idx) => {
                const isItemActive = pathname === item.href;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={onClose}
                    className={`py-2.5 px-4 rounded-lg text-sm font-body transition-all duration-200 ${
                      isItemActive 
                        ? 'bg-primary/5 text-primary font-semibold' 
                        : 'text-on-surface-variant/80 hover:bg-surface-container-low hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
