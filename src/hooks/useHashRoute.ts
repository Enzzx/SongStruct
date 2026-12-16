import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { kind: 'chapter'; chapterId: string }
  | { kind: 'dossier'; dossierId: string }
  | { kind: 'dictionary'; termId?: string }
  | { kind: 'tool'; toolId: 'metronome' | 'chord-xray' | 'circle-of-fifths' };

export function parseHashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { kind: 'chapter', chapterId: 'cap-01' };

  const parts = cleaned.split('/').filter(Boolean);
  const head = parts[0];

  if (head === 'dossie' && parts[1]) {
    return { kind: 'dossier', dossierId: parts[1] };
  }
  if (head === 'dicionario') {
    return { kind: 'dictionary', termId: parts[1] };
  }
  if (head === 'ferramentas') {
    if (parts[1] === 'raio-x') {
      return { kind: 'tool', toolId: 'chord-xray' };
    }
    if (parts[1] === 'ciclo-das-quintas') {
      return { kind: 'tool', toolId: 'circle-of-fifths' };
    }
    return { kind: 'tool', toolId: 'metronome' };
  }
  if (/^cap-\d{2}$/.test(head)) {
    return { kind: 'chapter', chapterId: head };
  }

  return { kind: 'chapter', chapterId: 'cap-01' };
}

export function routeToHash(route: AppRoute): string {
  switch (route.kind) {
    case 'chapter':
      return `#/${route.chapterId}`;
    case 'dossier':
      return `#/dossie/${route.dossierId}`;
    case 'dictionary':
      return route.termId ? `#/dicionario/${route.termId}` : '#/dicionario';
    case 'tool':
      if (route.toolId === 'chord-xray') return '#/ferramentas/raio-x';
      if (route.toolId === 'circle-of-fifths') return '#/ferramentas/ciclo-das-quintas';
      return '#/ferramentas/metronomo';
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? parseHashToRoute(window.location.hash)
      : { kind: 'chapter', chapterId: 'cap-01' }
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
