export type SupportedLocale = 'id' | 'en';

export interface TranslationDictionary {
  readonly app: {
    readonly name: string;
    readonly description: string;
  };
  readonly ui: {
    readonly actions: {
      readonly close: string;
      readonly loading: string;
    };
    readonly theme: {
      readonly label: string;
      readonly light: string;
      readonly dark: string;
      readonly switchToLight: string;
      readonly switchToDark: string;
    };
  };
}
