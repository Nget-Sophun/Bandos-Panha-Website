'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  defaultPublicLocale,
  defaultKhmerTranslations,
  getPublicLocaleConfig,
  isPublicLocale,
  publicLanguageStorageKey,
  translatePublicText,
  type PublicLocale,
} from '@/i18n/public-site-translations';

type PublicLanguageContextValue = {
  locale: PublicLocale;
  setLocale: (locale: PublicLocale) => void;
};

const PublicLanguageContext = createContext<PublicLanguageContextValue | null>(null);

const translatableAttributes = ['aria-label', 'alt', 'placeholder', 'title'];
const skippedElementSelector = 'script, style, noscript, iframe, code, pre, textarea, input, select, [data-i18n-ignore]';

function shouldSkipNode(node: Node) {
  const parent = node.parentElement;

  return Boolean(parent?.closest(skippedElementSelector));
}

export function LanguageProvider({ children, khmerTranslations = {} }: { children: ReactNode; khmerTranslations?: Record<string, string> }) {
  const [locale, setLocaleState] = useState<PublicLocale>(defaultPublicLocale);
  const originalTextByNode = useRef<WeakMap<Text, string>>(new WeakMap());
  const originalAttributesByElement = useRef<WeakMap<Element, Map<string, string>>>(new WeakMap());
  const scheduledFrame = useRef<number | null>(null);
  const translations = useMemo(
    () => ({ ...defaultKhmerTranslations, ...khmerTranslations }),
    [khmerTranslations],
  );

  const applyLocale = useCallback((nextLocale: PublicLocale) => {
    const localeConfig = getPublicLocaleConfig(nextLocale);
    document.documentElement.lang = localeConfig.htmlLang;
    document.documentElement.dataset.locale = nextLocale;

    const applyTextNode = (node: Text) => {
      if (shouldSkipNode(node)) {
        return;
      }

      let originalText = originalTextByNode.current.get(node);
      const currentText = node.nodeValue ?? '';

      if (!originalText) {
        originalText = currentText;
      } else if (nextLocale !== 'en' && currentText !== originalText && currentText !== translatePublicText(originalText, nextLocale, translations)) {
        originalText = currentText;
      }

      originalTextByNode.current.set(node, originalText);
      const translatedText = translatePublicText(originalText, nextLocale, translations);

      if (node.nodeValue !== translatedText) {
        node.nodeValue = translatedText;
      }
    };

    const applyElementAttributes = (element: Element) => {
      if (element.closest('[data-i18n-ignore]')) {
        return;
      }

      for (const attributeName of translatableAttributes) {
        const attributeValue = element.getAttribute(attributeName);

        if (!attributeValue) {
          continue;
        }

        let originalAttributes = originalAttributesByElement.current.get(element);

        if (!originalAttributes) {
          originalAttributes = new Map();
          originalAttributesByElement.current.set(element, originalAttributes);
        }

        let originalValue = originalAttributes.get(attributeName);

        if (!originalValue) {
          originalValue = attributeValue;
        } else if (nextLocale !== 'en' && attributeValue !== originalValue && attributeValue !== translatePublicText(originalValue, nextLocale, translations)) {
          originalValue = attributeValue;
        }

        originalAttributes.set(attributeName, originalValue);
        const translatedValue = translatePublicText(originalValue, nextLocale, translations);

        if (attributeValue !== translatedValue) {
          element.setAttribute(attributeName, translatedValue);
        }
      }
    };

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode(node) {
        if (node.nodeType === Node.TEXT_NODE && shouldSkipNode(node)) {
          return NodeFilter.FILTER_REJECT;
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as Element;

          if (element.matches(skippedElementSelector)) {
            return NodeFilter.FILTER_REJECT;
          }
        }

        return NodeFilter.FILTER_ACCEPT;
      },
    });

    while (walker.nextNode()) {
      const currentNode = walker.currentNode;

      if (currentNode.nodeType === Node.TEXT_NODE) {
        applyTextNode(currentNode as Text);
      } else if (currentNode.nodeType === Node.ELEMENT_NODE) {
        applyElementAttributes(currentNode as Element);
      }
    }
  }, [translations]);

  const scheduleApplyLocale = useCallback((nextLocale: PublicLocale) => {
    if (scheduledFrame.current !== null) {
      window.cancelAnimationFrame(scheduledFrame.current);
    }

    scheduledFrame.current = window.requestAnimationFrame(() => {
      scheduledFrame.current = null;
      applyLocale(nextLocale);
    });
  }, [applyLocale]);

  const setLocale = useCallback((nextLocale: PublicLocale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem(publicLanguageStorageKey, nextLocale);
    scheduleApplyLocale(nextLocale);
  }, [scheduleApplyLocale]);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(publicLanguageStorageKey);
    const initialLocale = isPublicLocale(storedLocale) ? storedLocale : defaultPublicLocale;

    setLocaleState(initialLocale);
    scheduleApplyLocale(initialLocale);
  }, [scheduleApplyLocale]);

  useEffect(() => {
    const observer = new MutationObserver(() => scheduleApplyLocale(locale));
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: translatableAttributes,
      characterData: true,
      childList: true,
      subtree: true,
    });

    scheduleApplyLocale(locale);

    return () => {
      observer.disconnect();

      if (scheduledFrame.current !== null) {
        window.cancelAnimationFrame(scheduledFrame.current);
      }
    };
  }, [locale, scheduleApplyLocale]);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <PublicLanguageContext.Provider value={value}>{children}</PublicLanguageContext.Provider>;
}

export function usePublicLanguage() {
  const context = useContext(PublicLanguageContext);

  if (!context) {
    throw new Error('usePublicLanguage must be used inside LanguageProvider.');
  }

  return context;
}
