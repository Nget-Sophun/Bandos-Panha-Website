const MIN_SCROLL_DURATION_MS = 180;
const MAX_SCROLL_DURATION_MS = 360;
const DURATION_PER_PIXEL = 0.18;

let activeScrollFrame: number | null = null;

function easeOutCubic(progress: number) {
  return 1 - Math.pow(1 - progress, 3);
}

function getTargetScrollY(element: HTMLElement, additionalOffset: number) {
  const scrollMarginTop = Number.parseFloat(window.getComputedStyle(element).scrollMarginTop || '0') || 0;

  return Math.max(
    0,
    window.scrollY + element.getBoundingClientRect().top - scrollMarginTop - additionalOffset,
  );
}

interface SmoothScrollOptions {
  additionalOffset?: number;
  durationMs?: number;
}

export function smoothScrollToElement(element: HTMLElement, options: SmoothScrollOptions = {}) {
  if (typeof window === 'undefined') {
    return;
  }

  const startY = window.scrollY;
  const targetY = getTargetScrollY(element, options.additionalOffset ?? 0);
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) {
    return;
  }

  if (activeScrollFrame !== null) {
    window.cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = null;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    return;
  }

  const durationMs = options.durationMs ?? Math.min(
    MAX_SCROLL_DURATION_MS,
    Math.max(MIN_SCROLL_DURATION_MS, Math.abs(distance) * DURATION_PER_PIXEL),
  );
  const startTime = performance.now();

  const step = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const easedProgress = easeOutCubic(progress);

    window.scrollTo({ top: startY + (distance * easedProgress), behavior: 'auto' });

    if (progress < 1) {
      activeScrollFrame = window.requestAnimationFrame(step);
      return;
    }

    activeScrollFrame = null;
  };

  activeScrollFrame = window.requestAnimationFrame(step);
}

export function smoothScrollToElementById(elementId: string, options: SmoothScrollOptions = {}) {
  const element = document.getElementById(elementId);

  if (!element) {
    return false;
  }

  smoothScrollToElement(element, options);
  return true;
}