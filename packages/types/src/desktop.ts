export type DesktopRoute =
  | 'dashboard'
  | 'overlay'
  | 'platforms'
  | 'appearance'
  | 'settings';

export type DesktopRuntimeKind = 'tauri' | 'browser-preview';

export interface BackendRuntimeEnvironmentInfo {
  readonly runtime: string;
  readonly tauriVersion: string;
  readonly buildProfile: string;
}

export interface BackendAppInfo {
  readonly name: string;
  readonly packageName: string;
  readonly version: string;
  readonly os: string;
  readonly arch: string;
  readonly osFamily: string;
  readonly environment: BackendRuntimeEnvironmentInfo;
}

export interface BackendRuntimeStatus {
  readonly ok: boolean;
  readonly appName: string;
  readonly ready: boolean;
  readonly runtime: string;
}

export interface BackendErrorPayload {
  readonly code: string;
  readonly message: string;
}

export type BackendFailureReason = 'not-tauri-runtime' | 'invoke-failed';

export type BackendCommandResult<T> =
  | {
      readonly ok: true;
      readonly data: T;
    }
  | {
      readonly ok: false;
      readonly reason: BackendFailureReason;
      readonly error: BackendErrorPayload;
    };

/**
 * Boundary interface isolating Rust/Tauri runtime detection from UI components.
 */
export interface DesktopRuntimeBridge {
  readonly runtimeKind: DesktopRuntimeKind;
  isTauriRuntime(): boolean;
}
