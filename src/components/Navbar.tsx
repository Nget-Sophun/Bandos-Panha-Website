'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { SchoolLogo } from '@/components/SchoolLogo';

interface NavbarProps {
  onMenuClick: () => void;
  displayName: string;
}

export function Navbar({ onMenuClick, displayName }: NavbarProps) {
  const pathname = usePathname();
  const lastScrollY = useRef(0);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const updateNavbarVisibility = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY.current;

      if (Math.abs(scrollDelta) < 8) {
        return;
      }

      if (currentScrollY <= 24) {
        setIsHidden(false);
      } else if (scrollDelta > 0 && currentScrollY > 96) {
        setIsHidden(true);
      } else if (scrollDelta < 0) {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener('scroll', updateNavbarVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateNavbarVisibility);
    };
  }, []);

  useEffect(() => {
    setIsHidden(false);
    lastScrollY.current = window.scrollY;
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 w-full z-40 bg-white/80 backdrop-blur-xl shadow-sm transition-transform duration-300 ease-out ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex justify-between items-center px-8 h-20 max-w-screen-2xl mx-auto">
        {/* Left: Placeholder to keep flex layout balanced */}
        <div className="w-8"></div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <SchoolLogo alt="Bandos Panha Crest" className="h-12 w-auto" />
            <span className="hidden max-w-[52vw] truncate text-2xl font-headline font-bold tracking-tight text-primary sm:inline-block">{displayName}</span>
          </Link>
        </div>

        {/* Right: Menu Trigger */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            aria-label="Open Menu" 
            className="p-2 text-primary hover:bg-surface-container-low rounded-lg transition-all"
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </div>
    </nav>
  );
}
