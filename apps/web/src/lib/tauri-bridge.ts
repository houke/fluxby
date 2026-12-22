/**
 * Tauri Bridge
 * Provides unified interface for communicating with Tauri backend
 * Falls back gracefully when running in browser
 */

/**
 * Check if running inside Tauri
 */
function isTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI__' in window;
}

// Tauri API types
interface TauriInvoke {
  <T>(cmd: string, args?: Record<string, unknown>): Promise<T>;
}

interface TauriEvent {
  listen<T>(
    event: string,
    handler: (event: { payload: T }) => void
  ): Promise<() => void>;
}

// Global Tauri interface (available when running in Tauri)
declare global {
  interface Window {
    __TAURI__?: {
      core: {
        invoke: TauriInvoke;
      };
      event: TauriEvent;
    };
  }
}

/**
 * Check if running in Tauri environment
 */
export function isRunningInTauri(): boolean {
  return isTauri();
}

/**
 * Invoke a Tauri command
 */
export async function invoke<T>(
  cmd: string,
  args?: Record<string, unknown>
): Promise<T> {
  if (!isRunningInTauri() || !window.__TAURI__) {
    throw new Error('Tauri is not available');
  }
  return window.__TAURI__.core.invoke<T>(cmd, args);
}

/**
 * Listen to a Tauri event
 */
export async function listen<T>(
  event: string,
  handler: (payload: T) => void
): Promise<() => void> {
  if (!isRunningInTauri() || !window.__TAURI__) {
    // Return a no-op unsubscribe function
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    return () => {};
  }
  return window.__TAURI__.event.listen<T>(event, (e) => handler(e.payload));
}
