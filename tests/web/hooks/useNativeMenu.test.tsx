// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useNativeMenu } from '../../../apps/web/src/hooks/useNativeMenu';

function Probe() {
  useNativeMenu();
  const { pathname, search } = useLocation();
  return <output>{pathname + search}</output>;
}

function renderProbe() {
  return render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <Probe />
    </MemoryRouter>
  );
}

describe('useNativeMenu', () => {
  afterEach(() => {
    delete window.__TAURI__;
  });

  it('opens the page chosen in the desktop menu and unsubscribes', async () => {
    let choose: ((event: { payload: never }) => void) | undefined;
    const events: string[] = [];
    const stop = vi.fn();
    window.__TAURI__ = {
      core: { invoke: vi.fn() },
      event: {
        listen: async (event, handler) => {
          events.push(event);
          choose = handler;
          return stop;
        },
      },
    };
    const view = renderProbe();
    await act(async () => undefined);
    expect(events).toEqual(['navigate']);
    await act(async () =>
      choose?.({ payload: '/settings?section=data' as never })
    );
    expect(screen.getByRole('status').textContent).toBe(
      '/settings?section=data'
    );
    view.unmount();
    expect(stop).toHaveBeenCalledTimes(1);
  });

  it('does nothing in a browser', async () => {
    renderProbe();
    await act(async () => undefined);
    expect(screen.getByRole('status').textContent).toBe('/dashboard');
  });
});
