'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { smoothScrollToElementById } from '@/components/smoothScrollToElement';

export interface SectionSidebarItem {
  id: string;
  label: string;
  icon: ReactNode;
}

interface SectionSidebarProps {
  items: SectionSidebarItem[];
}

export function SectionSidebar({ items }: SectionSidebarProps) {
  const [activeSection, setActiveSection] = useState(items[0]?.id ?? '');
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const sidebarItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!items.length) {
      return;
    }

    setActiveSection((currentSection) => {
      if (items.some((item) => item.id === currentSection)) {
        return currentSection;
      }

      return items[0].id;
    });
  }, [items]);

  useEffect(() => {
    if (!items.length) {
      return;
    }

    const syncActiveSection = () => {
      const scrollPosition = window.scrollY + 180;
      let nextSection = items[0].id;

      for (const { id } of items) {
        const section = document.getElementById(id);

        if (section && section.offsetTop <= scrollPosition) {
          nextSection = id;
        }
      }

      setActiveSection((currentSection) => currentSection === nextSection ? currentSection : nextSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', syncActiveSection, { passive: true });

    return () => window.removeEventListener('scroll', syncActiveSection);
  }, [items]);

  useEffect(() => {
    if (!activeSection) {
      return;
    }

    sidebarItemRefs.current[activeSection]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest'
    });
  }, [activeSection]);

  useEffect(() => {
    const footer = document.querySelector('footer');

    if (!footer) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  if (!items.length) {
    return null;
  }

  const handleSectionSelect = (sectionId: string) => {
    setActiveSection(sectionId);
    smoothScrollToElementById(sectionId);
  };

  return (
    <aside className={`hidden lg:flex flex-col w-72 fixed left-0 top-0 h-screen bg-surface-container-low border-r border-outline-variant/10 z-30 transition-all duration-300 ${
      isFooterVisible ? '-translate-x-full opacity-0 pointer-events-none' : 'translate-x-0 opacity-100'
    }`}>
      <div className="flex h-full min-h-0 flex-col px-6 pb-6 pt-24">
        <nav className="space-y-1 overflow-y-auto pr-2">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              ref={(element) => {
                sidebarItemRefs.current[item.id] = element;
              }}
              onClick={() => handleSectionSelect(item.id)}
              aria-current={activeSection === item.id ? 'location' : undefined}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-all rounded-lg text-left ${
                activeSection === item.id
                  ? 'bg-primary/5 text-primary font-bold border-r-4 border-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="scale-90">{item.icon}</span>
              <span className="font-headline text-base leading-snug">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
