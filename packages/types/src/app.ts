export type TargetOperatingSystem = 'windows-10' | 'windows-11';

export type AppSurface = 'desktop' | 'web';

export type AppEnvironment = 'development' | 'production';

export interface AppMetadata {
  readonly name: string;
  readonly version: string;
  readonly surface: AppSurface;
}
