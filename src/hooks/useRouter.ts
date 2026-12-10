import { useCallback, useEffect, useState } from 'react';

export type RouteId =
  | 'ritual'
  | 'servicos'
  | 'galeria'
  | 'localizacao'
  | 'termos'
  | 'privacidade'
  | 'cookies'
  | 'litigios';

const ROUTE_SET = new Set<RouteId>([
  'ritual',
  'servicos',
  'galeria',
  'localizacao',
  'termos',
  'privacidade',
  'cookies',
  'litigios',
]);

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(pathname: string): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH) return '/';
  if (pathname.startsWith(`${BASE_PATH}/`)) {
    return pathname.slice(BASE_PATH.length) || '/';
  }
  return pathname;
}

export function routeToCanonicalPath(route: RouteId): string {
  return route === 'ritual' ? '/' : `/${route}`;
}

export function routeToPath(route: RouteId): string {
  return `${BASE_PATH}${routeToCanonicalPath(route)}`;
}

export function pathToRoute(pathname: string, hash = ''): RouteId {
  const fromPath = stripBase(pathname).replace(/^\/+|\/+$/g, '').toLowerCase() as RouteId;
  if (ROUTE_SET.has(fromPath)) {
    return fromPath;
  }

  if (hash) {
    const fromHash = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase() as RouteId;
    if (ROUTE_SET.has(fromHash)) {
      return fromHash;
    }
  }

  return 'ritual';
}

export function useRouter() {
  const [route, setRoute] = useState<RouteId>(() =>
    pathToRoute(window.location.pathname, window.location.hash)
  );

  useEffect(() => {
    // Normalize legacy #/route hash URLs onto clean History paths on initial load
    if (window.location.hash.startsWith('#/')) {
      const resolved = pathToRoute(window.location.pathname, window.location.hash);
      window.history.replaceState({}, '', routeToPath(resolved));
    }

    const onPopState = () => {
      setRoute(pathToRoute(window.location.pathname, window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: RouteId) => {
    const targetPath = routeToPath(next);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return { route, navigate };
}
