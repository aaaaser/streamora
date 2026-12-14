import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  BackendAppInfo,
  BackendErrorPayload,
  BackendRuntimeStatus,
} from '@streamora/types';
import { desktopRuntimeBridge } from '../runtime/desktopBridge';
import {
  fetchAppInfo,
  fetchRuntimeStatus,
} from '../services/backendService';

export type BackendRuntimeState =
  | { readonly status: 'loading' }
  | { readonly status: 'browser-mode' }
  | {
      readonly status: 'ready';
      readonly appInfo: BackendAppInfo;
      readonly runtimeStatus: BackendRuntimeStatus;
    }
  | {
      readonly status: 'error';
      readonly error: BackendErrorPayload;
    };

export interface UseBackendRuntimeResult {
  readonly state: BackendRuntimeState;
  readonly refresh: () => void;
}

function getInitialBackendState(): BackendRuntimeState {
  return desktopRuntimeBridge.isTauriRuntime()
    ? { status: 'loading' }
    : { status: 'browser-mode' };
}

/**
 * Loads application metadata and backend readiness from the existing backendService.
 * Guards against state updates after unmount and prevents overlapping request races.
 */
export function useBackendRuntime(): UseBackendRuntimeResult {
  const [state, setState] = useState<BackendRuntimeState>(
    getInitialBackendState,
  );
  const isMountedRef = useRef(true);
  const requestIdRef = useRef(0);

  const loadBackendData = useCallback(async () => {
    const currentRequestId = ++requestIdRef.current;

    if (!desktopRuntimeBridge.isTauriRuntime()) {
      if (isMountedRef.current && requestIdRef.current === currentRequestId) {
        setState({ status: 'browser-mode' });
      }
      return;
    }

    if (isMountedRef.current) {
      setState({ status: 'loading' });
    }

    const [appInfoResult, runtimeStatusResult] = await Promise.all([
      fetchAppInfo(),
      fetchRuntimeStatus(),
    ]);

    if (!isMountedRef.current || requestIdRef.current !== currentRequestId) {
      return;
    }

    if (!appInfoResult.ok) {
      if (appInfoResult.reason === 'not-tauri-runtime') {
        setState({ status: 'browser-mode' });
      } else {
        setState({ status: 'error', error: appInfoResult.error });
      }
      return;
    }

    if (!runtimeStatusResult.ok) {
      if (runtimeStatusResult.reason === 'not-tauri-runtime') {
        setState({ status: 'browser-mode' });
      } else {
        setState({ status: 'error', error: runtimeStatusResult.error });
      }
      return;
    }

    setState({
      status: 'ready',
      appInfo: appInfoResult.data,
      runtimeStatus: runtimeStatusResult.data,
    });
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    if (desktopRuntimeBridge.isTauriRuntime()) {
      void loadBackendData();
    }

    return () => {
      isMountedRef.current = false;
      requestIdRef.current += 1;
    };
  }, [loadBackendData]);

  const refresh = useCallback(() => {
    void loadBackendData();
  }, [loadBackendData]);

  return { state, refresh };
}
