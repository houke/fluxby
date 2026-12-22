import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatRelativeTime } from '@fluxby/core';

describe('formatRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-08T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return "Never" for null timestamp', () => {
    expect(formatRelativeTime(null, 'en')).toBe('Never');
    expect(formatRelativeTime(null, 'nl')).toBe('Nooit');
  });

  it('should return "Just now" for recent timestamps', () => {
    const timestamp = Date.now() - 30 * 1000; // 30 seconds ago
    expect(formatRelativeTime(timestamp, 'en')).toBe('Just now');
    expect(formatRelativeTime(timestamp, 'nl')).toBe('Zojuist');
  });

  it('should return minutes ago for timestamps within an hour', () => {
    const timestamp = Date.now() - 5 * 60 * 1000; // 5 minutes ago
    expect(formatRelativeTime(timestamp, 'en')).toBe('5 min ago');
    expect(formatRelativeTime(timestamp, 'nl')).toBe('5 min geleden');
  });

  it('should return hours ago for timestamps within a day', () => {
    const timestamp = Date.now() - 3 * 60 * 60 * 1000; // 3 hours ago
    expect(formatRelativeTime(timestamp, 'en')).toBe('3 hours ago');
    expect(formatRelativeTime(timestamp, 'nl')).toBe('3 uur geleden');
  });

  it('should return days ago for timestamps within a week', () => {
    const timestamp = Date.now() - 2 * 24 * 60 * 60 * 1000; // 2 days ago
    expect(formatRelativeTime(timestamp, 'en')).toBe('2 days ago');
    expect(formatRelativeTime(timestamp, 'nl')).toBe('2 dagen geleden');
  });

  it('should return formatted date for older timestamps', () => {
    const timestamp = Date.now() - 14 * 24 * 60 * 60 * 1000; // 14 days ago
    const result = formatRelativeTime(timestamp, 'en');
    expect(result).toMatch(/Dec 25|25 Dec/); // Date format varies by locale
  });
});
