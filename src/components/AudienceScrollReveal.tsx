'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const revealSelector = '.audience-site main > section, .audience-site main > div > section';
const itemSelector = ':scope > :where(div, article, header, aside, nav)';

export function AudienceScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));

    sections.forEach((section, sectionIndex) => {
      section.classList.add('audience-reveal-section');

      const items = Array.from(section.querySelectorAll<HTMLElement>(itemSelector));
      const revealItems = items.length > 0 ? items : [section];

      revealItems.slice(0, 6).forEach((item, itemIndex) => {
        item.classList.add('audience-reveal-item');
        item.style.setProperty('--reveal-delay', `${Math.min(itemIndex * 70, 280)}ms`);
      });

      if (sectionIndex === 0 || section.getBoundingClientRect().top < window.innerHeight * 0.78) {
        section.classList.add('is-revealed');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-revealed', entry.isIntersecting);
        });
      },
      {
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.18,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
