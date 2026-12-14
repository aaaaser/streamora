import type { TargetOperatingSystem } from '@streamora/types';

export const APP_NAME = 'Streamora' as const;
export const APP_VERSION = '0.1.0' as const;

export const SUPPORTED_OPERATING_SYSTEMS: readonly TargetOperatingSystem[] = [
  'windows-10',
  'windows-11',
] as const;
