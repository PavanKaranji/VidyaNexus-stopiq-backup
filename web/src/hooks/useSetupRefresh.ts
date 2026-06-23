import { useEffect } from 'react';

export const SETUP_REFRESH_EVENT = 'vidyanexus:setup-refresh';

export function notifySetupChanged() {
  window.dispatchEvent(new CustomEvent(SETUP_REFRESH_EVENT));
}

export function useSetupRefresh(onRefresh: () => void) {
  useEffect(() => {
    window.addEventListener(SETUP_REFRESH_EVENT, onRefresh);
    return () => window.removeEventListener(SETUP_REFRESH_EVENT, onRefresh);
  }, [onRefresh]);
}
