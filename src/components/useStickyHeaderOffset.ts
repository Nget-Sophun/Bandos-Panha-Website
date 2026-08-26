'use client';

import { useEffect, useRef, useState } from 'react';

const NAVBAR_HEIGHT = 80;
const NAVBAR_RESET_SCROLL_Y = 24;
const NAVBAR_HIDE_SCROLL_Y = 96;

export function useStickyHeaderOffset() {
  const lastScrollY = useRef(0);
  const [stickyOffset, setStickyOffset] = useState(NAVBAR_HEIGHT);

  useEffect(() => {
    const updateStickyOffset = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= NAVBAR_RESET_SCROLL_Y) {
        setStickyOffset(NAVBAR_HEIGHT);
      } else if (currentScrollY < lastScrollY.current) {
        setStickyOffset(NAVBAR_HEIGHT);
      } else if (currentScrollY > NAVBAR_HIDE_SCROLL_Y) {
        setStickyOffset(0);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    updateStickyOffset();
    window.addEventListener('scroll', updateStickyOffset, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateStickyOffset);
    };
  }, []);

  return stickyOffset;
}