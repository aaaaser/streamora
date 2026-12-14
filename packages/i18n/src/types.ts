export type SupportedLocale = 'id' | 'en';

export interface TranslationDictionary {
  readonly app: {
    readonly name: string;
    readonly description: string;
  };
}
