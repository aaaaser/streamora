import type { AppMetadata } from '@streamora/types';

export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError('min must be less than or equal to max');
  }
  return Math.min(Math.max(value, min), max);
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function formatAppLabel(metadata: AppMetadata): string {
  return `${metadata.name} v${metadata.version}`;
}
