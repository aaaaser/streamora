import { useEffect } from 'react';
import type { WebPageMeta } from '@streamora/i18n';

function upsertMetaTag(
  selector: string,
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
): void {
  if (typeof document === 'undefined') {
    return;
  }
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function useDocumentMeta(meta: WebPageMeta): void {
  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    document.title = meta.title;
    upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description,
    );

    if (typeof window !== 'undefined') {
      upsertMetaTag(
        'meta[property="og:url"]',
        'property',
        'og:url',
        window.location.href,
      );
    }
  }, [meta.title, meta.description]);
}
