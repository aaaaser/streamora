export type ThemeMode = 'light' | 'dark';

export interface ThemeStorageAdapter {
  getTheme(): ThemeMode | null;
  setTheme(theme: ThemeMode): void;
  clearTheme?(): void;
}
