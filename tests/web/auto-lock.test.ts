// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const close = vi.hoisted(() => vi.fn<() => Promise<void>>());
vi.mock('@fluxby/database', () => ({ closeAndResetForReinit: close }));

import {
  DEFAULT_AUTO_LOCK_MINUTES,
  getAutoLockMinutes,
  lockApp,
  setAutoLockMinutes,
  watchIdle,
} from '../../apps/web/src/lib/auto-lock';

const MINUTE = 60_000;

describe('auto-lock', () => {
  let stop: (() => void) | undefined;

  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    close.mockReset().mockResolvedValue(undefined);
  });
  afterEach(() => {
    stop?.();
    stop = undefined;
    vi.useRealTimers();
  });

  it('defaults to the documented 15 minutes and ignores invalid values', () => {
    expect(DEFAULT_AUTO_LOCK_MINUTES).toBe(15);
    expect(getAutoLockMinutes()).toBe(15);
    for (const value of ['', 'soon', '-5', '7', 'Infinity']) {
      localStorage.setItem('fluxby-auto-lock-minutes', value);
      // An empty string must not be read as zero, which disables the lock.
      expect(getAutoLockMinutes()).toBe(15);
    }
    setAutoLockMinutes(30);
    expect(getAutoLockMinutes()).toBe(30);
  });

  it('locks once after the idle time', () => {
    const onIdle = vi.fn();
    stop = watchIdle(onIdle);
    vi.advanceTimersByTime(14 * MINUTE);
    expect(onIdle).not.toHaveBeenCalled();
    vi.advanceTimersByTime(20 * MINUTE);
    expect(onIdle).toHaveBeenCalledTimes(1);
  });

  it('restarts the countdown on input', () => {
    const onIdle = vi.fn();
    stop = watchIdle(onIdle);
    vi.advanceTimersByTime(14 * MINUTE);
    window.dispatchEvent(new Event('keydown'));
    vi.advanceTimersByTime(14 * MINUTE);
    expect(onIdle).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2 * MINUTE);
    expect(onIdle).toHaveBeenCalledTimes(1);
  });

  it('locks on the first input after sleep instead of counting it as activity', () => {
    const onIdle = vi.fn();
    stop = watchIdle(onIdle);
    // Timers do not run while the computer sleeps; only the clock moves.
    vi.setSystemTime(Date.now() + 60 * MINUTE);
    window.dispatchEvent(new Event('pointermove'));
    expect(onIdle).toHaveBeenCalledTimes(1);
  });

  it('applies a new setting immediately and can be disabled', () => {
    const onIdle = vi.fn();
    stop = watchIdle(onIdle);
    setAutoLockMinutes(0);
    vi.advanceTimersByTime(600 * MINUTE);
    expect(onIdle).not.toHaveBeenCalled();
    // Re-enabling starts a full countdown rather than locking on the spot.
    setAutoLockMinutes(5);
    vi.advanceTimersByTime(4 * MINUTE);
    expect(onIdle).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2 * MINUTE);
    expect(onIdle).toHaveBeenCalledTimes(1);
  });

  it('stops watching after cleanup', () => {
    const onIdle = vi.fn();
    watchIdle(onIdle)();
    vi.advanceTimersByTime(60 * MINUTE);
    window.dispatchEvent(new Event('keydown'));
    expect(onIdle).not.toHaveBeenCalled();
  });

  it('closes the database before reloading', async () => {
    const order: string[] = [];
    close.mockImplementation(async () => void order.push('close'));
    await lockApp(() => order.push('reload'));
    expect(order).toEqual(['close', 'reload']);
  });

  it('still reloads when closing fails or hangs', async () => {
    const reload = vi.fn();
    close.mockRejectedValueOnce(new Error('busy'));
    await lockApp(reload);
    expect(reload).toHaveBeenCalledTimes(1);

    close.mockReturnValueOnce(new Promise(() => undefined));
    const locking = lockApp(reload);
    await vi.advanceTimersByTimeAsync(5_000);
    await locking;
    expect(reload).toHaveBeenCalledTimes(2);
  });
});
