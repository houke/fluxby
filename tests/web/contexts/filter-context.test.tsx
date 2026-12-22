// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@fluxby/database', () => ({
  readFromOPFSSync: () => null,
  readFromOPFS: async () => null,
  writeToOPFSWithCache: async () => undefined,
  isSettingsCacheInitialized: () => true,
}));
vi.mock('../../../apps/web/src/contexts/ProfileContext', () => ({
  useProfile: () => ({ activeProfileId: 'p' }),
}));

import {
  FilterProvider,
  useFilters,
} from '../../../apps/web/src/contexts/FilterContext';

describe('FilterContext', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('resets to the current month in a session left open past month end', () => {
    vi.setSystemTime(new Date(2026, 10, 30, 12));
    const { result } = renderHook(() => useFilters(), {
      wrapper: FilterProvider,
    });
    expect(result.current.filters.dateRange.start.getMonth()).toBe(10);

    vi.setSystemTime(new Date(2026, 11, 1, 12));
    act(() => result.current.resetFilters());
    expect(result.current.filters.dateRange.start).toEqual(
      new Date(2026, 11, 1)
    );
    expect(result.current.filters.dateRange.end).toEqual(
      new Date(2026, 11, 31)
    );
  });
});
