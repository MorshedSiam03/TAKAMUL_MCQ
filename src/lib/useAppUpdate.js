import { useCallback, useEffect, useState } from 'react';
import { TRADE_CACHE } from './tradeCache';

const CURRENT_VERSION = import.meta.env.VITE_BUILD_ID;

/** The version that is live on the server, or null if it cannot be read (offline, for example). */
async function fetchLiveVersion() {
  try {
    // The changing query string gets past every cache, including an older service worker.
    const response = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) return null;
    const { version } = await response.json();
    return typeof version === 'string' ? version : null;
  } catch {
    return null;
  }
}

/** { updateAvailable, updating, applyUpdate }: updateAvailable is true only when this copy is not the live one. */
export default function useAppUpdate() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD) return undefined;

    let active = true;
    const check = async () => {
      if (document.visibilityState !== 'visible') return;
      const live = await fetchLiveVersion();
      if (active && live) setUpdateAvailable(live !== CURRENT_VERSION);
    };

    check();
    // Also check when someone comes back to a tab that was left open.
    document.addEventListener('visibilitychange', check);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  const applyUpdate = useCallback(async () => {
    setUpdating(true);
    // Keep the saved offline copy unless the server can be reached to replace it.
    if (!(await fetchLiveVersion())) {
      setUpdating(false);
      return;
    }
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((key) => key !== TRADE_CACHE).map((key) => caches.delete(key)));
      }
      await fetch('/', { cache: 'reload' });
    } catch (error) {
      console.warn('Could not clear the old copy before updating:', error);
    }
    window.location.reload();
  }, []);

  return { updateAvailable, updating, applyUpdate };
}
