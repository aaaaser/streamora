import { en } from './locales/en';
import { id } from './locales/id';
import type { SupportedLocale, TranslationDictionary } from './types';

export type {
  DesktopTranslations,
  SupportedLocale,
  TranslationDictionary,
  WebConceptItem,
  WebDocFaqItem,
  WebFeatureItem,
  WebPageMeta,
  WebStepItem,
  WebTranslations,
} from './types';

export const DEFAULT_LOCALE: SupportedLocale = 'id';

export const LOCALES: Readonly<Record<SupportedLocale, TranslationDictionary>> = {
  id,
  en,
};

export function getDictionary(
  locale: SupportedLocale = DEFAULT_LOCALE,
): TranslationDictionary {
  return LOCALES[locale];
}
