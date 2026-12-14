import { invoke } from '@tauri-apps/api/core';
import type {
  BackendAppInfo,
  BackendCommandResult,
  BackendErrorPayload,
  BackendRuntimeStatus,
} from '@streamora/types';
import { desktopRuntimeBridge } from '../runtime/desktopBridge';

export const BACKEND_COMMANDS = {
  getAppInfo: 'get_app_info',
  getRuntimeStatus: 'get_runtime_status',
} as const;

type BackendCommandName =
  (typeof BACKEND_COMMANDS)[keyof typeof BACKEND_COMMANDS];

function isBackendErrorPayload(value: unknown): value is BackendErrorPayload {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate['code'] === 'string' &&
    typeof candidate['message'] === 'string'
  );
}

function normalizeInvokeError(error: unknown): BackendErrorPayload {
  if (isBackendErrorPayload(error)) {
    return error;
  }
  if (error instanceof Error) {
    return {
      code: 'INVOKE_ERROR',
      message: error.message,
    };
  }
  if (typeof error === 'string' && error.trim().length > 0) {
    return {
      code: 'INVOKE_ERROR',
      message: error,
    };
  }
  return {
    code: 'INVOKE_ERROR',
    message: 'Failed to invoke Tauri backend command.',
  };
}

async function safeInvoke<T>(
  command: BackendCommandName,
): Promise<BackendCommandResult<T>> {
  if (!desktopRuntimeBridge.isTauriRuntime()) {
    return {
      ok: false,
      reason: 'not-tauri-runtime',
      error: {
        code: 'RUNTIME_UNAVAILABLE',
        message: 'Tauri desktop runtime is not active in this environment.',
      },
    };
  }

  try {
    const data = await invoke<T>(command);
    return {
      ok: true,
      data,
    };
  } catch (error: unknown) {
    return {
      ok: false,
      reason: 'invoke-failed',
      error: normalizeInvokeError(error),
    };
  }
}

/**
 * Fetches application and host platform metadata from the Rust backend.
 * Safely returns a structured error result when called outside the Tauri desktop runtime.
 */
export function fetchAppInfo(): Promise<BackendCommandResult<BackendAppInfo>> {
  return safeInvoke<BackendAppInfo>(BACKEND_COMMANDS.getAppInfo);
}

/**
 * Checks internal Rust backend readiness.
 * Does not represent streaming platform connections.
 */
export function fetchRuntimeStatus(): Promise<
  BackendCommandResult<BackendRuntimeStatus>
> {
  return safeInvoke<BackendRuntimeStatus>(BACKEND_COMMANDS.getRuntimeStatus);
}
