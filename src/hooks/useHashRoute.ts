import { useCallback, useEffect, useState } from 'react';
import { DOSSIER_BY_ID } from '../data/dossiers';
import { REAL_SONG_BY_ID, SONG_BY_ID } from '../data/songs';
import { CHAPTER_BY_ID } from '../data/volumes';

export type AppRoute =
  | { kind: 'chapter'; chapterId: string }
  | { kind: 'dossiers-index' }
  | { kind: 'dossier'; dossierId: string }
  | { kind: 'songs-index' }
  | { kind: 'song'; songId: string }
  | { kind: 'dictionary'; termId?: string }
  | { kind: 'tool'; toolId: 'metronome' | 'chord-xray' | 'circle-of-fifths' };

export function parseHashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { kind: 'chapter', chapterId: 'vol-01-core' };

  const parts = cleaned.split('/').filter(Boolean);
  const head = parts[0];

  if (head === 'dossies') {
    return { kind: 'dossiers-index' };
  }
  if (head === 'dossie') {
    if (parts[1] && parts[1] in DOSSIER_BY_ID) {
      return { kind: 'dossier', dossierId: parts[1] };
    }
    return { kind: 'dossiers-index' };
  }
  if (head === 'musicas') {
    return { kind: 'songs-index' };
  }
  if (head === 'musica') {
    if (parts[1] === 'local') {
      return { kind: 'song', songId: 'local' };
    }
    if (parts[1] && (parts[1] in SONG_BY_ID || parts[1] in REAL_SONG_BY_ID)) {
      return { kind: 'song', songId: parts[1] };
    }
    return { kind: 'songs-index' };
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
  if (head in CHAPTER_BY_ID) {
    return { kind: 'chapter', chapterId: head };
  }

  const legacyMatch = /^cap-(\d{2})$/.exec(head);
  if (legacyMatch) {
    const candidate = `vol-${legacyMatch[1]}-core`;
    if (candidate in CHAPTER_BY_ID) {
      return { kind: 'chapter', chapterId: candidate };
    }
  }

  return { kind: 'chapter', chapterId: 'vol-01-core' };
}

export function routeToHash(route: AppRoute): string {
  switch (route.kind) {
    case 'chapter':
      return `#/${route.chapterId}`;
    case 'dossiers-index':
      return '#/dossies';
    case 'dossier':
      return `#/dossie/${route.dossierId}`;
    case 'songs-index':
      return '#/musicas';
    case 'song':
      return `#/musica/${route.songId}`;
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
      : { kind: 'chapter', chapterId: 'vol-01-core' }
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
