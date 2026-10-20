'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type LightboxImage = {
  url: string;
  alt?: string;
  caption?: string;
};

export type ImageLightboxModalProps = {
  images: LightboxImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (index: number) => void;
};

export function ImageLightboxModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: ImageLightboxModalProps) {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(currentIndex);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveIndex(currentIndex);
  }, [currentIndex]);

  const canNavigate = images.length > 1;

  const goToPrevious = useCallback(() => {
    if (!canNavigate) return;
    const nextIndex = (activeIndex - 1 + images.length) % images.length;
    setActiveIndex(nextIndex);
    onNavigate?.(nextIndex);
  }, [activeIndex, canNavigate, images.length, onNavigate]);

  const goToNext = useCallback(() => {
    if (!canNavigate) return;
    const nextIndex = (activeIndex + 1) % images.length;
    setActiveIndex(nextIndex);
    onNavigate?.(nextIndex);
  }, [activeIndex, canNavigate, images.length, onNavigate]);

  // Handle keyboard events
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToNext();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, goToPrevious, goToNext]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || images.length === 0) {
    return null;
  }

  const currentImage = images[activeIndex] ?? images[0];

  const modalContent = (
    <div
      aria-label="Image preview modal"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-black/92 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
    >
      {/* Top Bar: Counter & Close */}
      <div
        className="flex w-full items-center justify-between z-10 max-w-7xl pt-2 sm:pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md border border-white/10">
          {activeIndex + 1} / {images.length}
        </span>

        <button
          aria-label="Close full image view"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/25 hover:scale-105 border border-white/10 cursor-pointer"
          onClick={onClose}
          type="button"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Preview Area */}
      <div
        className="relative flex flex-1 w-full max-w-7xl items-center justify-center my-auto min-h-0 py-2 sm:py-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Previous Button */}
        {canNavigate ? (
          <button
            aria-label="Previous photo"
            className="absolute left-2 sm:left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 sm:bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/30 hover:scale-110 border border-white/15 cursor-pointer shadow-lg"
            onClick={goToPrevious}
            type="button"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        ) : null}

        {/* Image Frame: 100% full view without cropping */}
        <div className="relative flex max-h-[78vh] sm:max-h-[82vh] max-w-[92vw] items-center justify-center overflow-hidden rounded-xl shadow-2xl">
          <img
            alt={currentImage.alt || `Bandos Panha photo ${activeIndex + 1}`}
            className="max-h-[78vh] sm:max-h-[82vh] max-w-[92vw] w-auto h-auto object-contain rounded-xl select-none"
            key={currentImage.url}
            referrerPolicy="no-referrer"
            src={currentImage.url}
          />
        </div>

        {/* Next Button */}
        {canNavigate ? (
          <button
            aria-label="Next photo"
            className="absolute right-2 sm:right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 sm:bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/30 hover:scale-110 border border-white/15 cursor-pointer shadow-lg"
            onClick={goToNext}
            type="button"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        ) : null}
      </div>

      {/* Bottom Bar: Caption / Info */}
      <div
        className="w-full max-w-2xl text-center z-10 pb-2 sm:pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        {currentImage.alt ? (
          <p className="text-sm font-medium text-white/90 truncate px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/5 inline-block max-w-full">
            {currentImage.alt}
          </p>
        ) : (
          <p className="text-xs text-white/60">Bandos Panha International School</p>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
