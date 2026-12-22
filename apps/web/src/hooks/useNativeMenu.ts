import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { listen } from '@/lib/tauri-bridge';

/** Open the page chosen in the desktop app's menu bar. No-op in browsers. */
export function useNativeMenu(): void {
  const navigate = useNavigate();
  // `navigate` changes with every page. Subscribing again each time would drop
  // menu clicks made before the new listener is registered.
  const navigateRef = useRef(navigate);
  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    void listen<string>('navigate', (route) => {
      if (active) void navigateRef.current(route);
    }).then((stop) => {
      // The listener may only be registered after this effect was cleaned up.
      if (active) unsubscribe = stop;
      else stop();
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);
}
