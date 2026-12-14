export type PlatformId = 'obs-studio' | 'tiktok-live-studio';

export type PlatformConnectionStatus =
  | 'not-connected'
  | 'not-configured'
  | 'coming-soon';

export type PlatformAvailability = 'planned' | 'under-evaluation';

export interface PlatformDescriptor {
  readonly id: PlatformId;
  readonly status: PlatformConnectionStatus;
  readonly availability: PlatformAvailability;
  readonly configurable: boolean;
}

/**
 * Minimal typed boundary for future platform integration adapters.
 * Concrete platform implementations will live in isolated modules in future phases.
 */
export interface PlatformAdapterContract {
  readonly id: PlatformId;
  getStatus(): Promise<PlatformConnectionStatus>;
}
