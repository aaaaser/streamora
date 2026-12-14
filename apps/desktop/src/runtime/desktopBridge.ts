import { isTauri } from '@tauri-apps/api/core';
import type { DesktopRuntimeBridge, DesktopRuntimeKind } from '@streamora/types';

function detectTauriRuntime(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return isTauri();
  } catch {
    return '__TAURI_INTERNALS__' in window || '__TAURI__' in window;
  }
}

function resolveRuntimeKind(): DesktopRuntimeKind {
  return detectTauriRuntime() ? 'tauri' : 'browser-preview';
}

/**
 * Isolated boundary for Tauri 2 runtime detection.
 * Keeps presentation components decoupled from Rust/Tauri runtime details.
 */
export const desktopRuntimeBridge: DesktopRuntimeBridge = {
  get runtimeKind(): DesktopRuntimeKind {
    return resolveRuntimeKind();
  },
  isTauriRuntime(): boolean {
    return detectTauriRuntime();
  },
};
