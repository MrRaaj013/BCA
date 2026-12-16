import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Navigates back through browser history when available;
 * falls back cleanly to a safe portal route (default: /dashboard)
 * so deep-linked or direct-entry pages never trap the user or jump to /login.
 */
export function useSmartBack(fallbackRoute = '/dashboard') {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(() => {
    const canGoBack = location.key !== 'default' && window.history.length > 1;
    if (canGoBack) {
      navigate(-1);
    } else {
      navigate(fallbackRoute, { replace: true });
    }
  }, [location.key, navigate, fallbackRoute]);
}
