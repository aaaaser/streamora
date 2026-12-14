export type DesktopRoute =
  | 'dashboard'
  | 'overlay'
  | 'platforms'
  | 'appearance'
  | 'settings';

export type DesktopRuntimeKind = 'tauri' | 'browser-preview';

/**
 * Boundary interface isolating future Rust/Tauri runtime bridges from UI components.
 */
export interface DesktopRuntimeBridge {
  readonly runtimeKind: DesktopRuntimeKind;
  isTauriRuntime(): boolean;
}
