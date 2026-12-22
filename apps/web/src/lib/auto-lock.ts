import { closeAndResetForReinit } from '@fluxby/database';

const STORAGE_KEY = 'fluxby-auto-lock-minutes';
const CHANGE_EVENT = 'fluxby-auto-lock-changed';
const CHECK_INTERVAL_MS = 15_000;
const CLOSE_TIMEOUT_MS = 5_000;
const ACTIVITY_EVENTS = [
  'pointerdown',
  'pointermove',
  'keydown',
  'wheel',
  'touchstart',
] as const;

/** Zero disables the idle lock; closing or reloading the app still locks it. */
export const AUTO_LOCK_OPTIONS = [5, 15, 30, 60, 0] as const;
export const DEFAULT_AUTO_LOCK_MINUTES = 15;

export function getAutoLockMinutes(): number {
  try {
    // Number('') is zero, which would silently disable the lock.
    const minutes = Number(localStorage.getItem(STORAGE_KEY) || NaN);
    return (AUTO_LOCK_OPTIONS as readonly number[]).includes(minutes)
      ? minutes
      : DEFAULT_AUTO_LOCK_MINUTES;
  } catch {
    return DEFAULT_AUTO_LOCK_MINUTES;
  }
}

export function setAutoLockMinutes(minutes: number): void {
  localStorage.setItem(STORAGE_KEY, String(minutes));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Lock by reloading. The open SQLite handle, the query cache and React state
 * all hold decrypted data, so only a fresh page removes the key and the data
 * from memory. Closing first lets queued writes finish.
 */
export async function lockApp(
  reload: () => void = () => window.location.reload()
): Promise<void> {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      closeAndResetForReinit(),
      new Promise((resolve) => {
        timeout = setTimeout(resolve, CLOSE_TIMEOUT_MS);
      }),
    ]);
  } catch {
    // A failed close must never leave the app unlocked.
  } finally {
    clearTimeout(timeout);
    reload();
  }
}

/** Call `onIdle` once after the configured time without user input. */
export function watchIdle(onIdle: () => void): () => void {
  let lastActivity = Date.now();
  let stopped = false;

  const stop = () => {
    stopped = true;
    clearInterval(interval);
    for (const name of ACTIVITY_EVENTS)
      window.removeEventListener(name, recordActivity, true);
    window.removeEventListener(CHANGE_EVENT, restart);
    document.removeEventListener('visibilitychange', check);
  };
  // Compare clocks instead of trusting one long timer: browsers throttle
  // timers in background tabs and suspend them while the computer sleeps.
  const check = (): boolean => {
    const minutes = getAutoLockMinutes();
    if (stopped || !minutes) return false;
    if (Date.now() - lastActivity < minutes * 60_000) return false;
    stop();
    onIdle();
    return true;
  };
  // The first input after waking up must lock, not count as activity.
  const recordActivity = () => {
    if (!check()) lastActivity = Date.now();
  };
  const restart = () => {
    lastActivity = Date.now();
  };

  const interval = setInterval(check, CHECK_INTERVAL_MS);
  for (const name of ACTIVITY_EVENTS)
    window.addEventListener(name, recordActivity, {
      capture: true,
      passive: true,
    });
  window.addEventListener(CHANGE_EVENT, restart);
  document.addEventListener('visibilitychange', check);
  return stop;
}
