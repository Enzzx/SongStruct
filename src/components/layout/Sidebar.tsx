import { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Compass,
  Layers,
  Moon,
  Music2,
  Sun,
  X
} from 'lucide-react';
import { DOSSIERS } from '../../data/dossiers';
import { REAL_SONG_STUDIES } from '../../data/songs';
import { getVolumeForChapter, VOLUME_PARTS } from '../../data/volumes';
import type { AppRoute } from '../../hooks/useHashRoute';
import type { SidebarTrackMode } from '../../hooks/useLocalProgress';

interface SidebarProps {
  dark: boolean;
  onToggleTheme: () => void;
  route: AppRoute;
  sidebarOpen: boolean;
  onCloseSidebar: () => void;
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (route: AppRoute) => void;
  sidebarTrackMode: SidebarTrackMode;
  onChangeTrackMode: (mode: SidebarTrackMode) => void;
  completedChapters: string[];
  completedCoreCount: number;
  totalCoreCount: number;
  completedCoreEarCount: number;
  completedDeepDiveCount: number;
  totalDeepDiveCount: number;
}

export function Sidebar({
  dark,
  onToggleTheme,
  route,
  sidebarOpen,
  onCloseSidebar,
  onSelectChapter,
  onNavigate,
  sidebarTrackMode,
  onChangeTrackMode,
  completedChapters,
  completedCoreCount,
  totalCoreCount,
  completedCoreEarCount,
  completedDeepDiveCount,
  totalDeepDiveCount
}: SidebarProps) {
  const activePartNumber =
    route.kind === 'chapter'
      ? getVolumeForChapter(route.chapterId)?.part ?? 1
      : 1;

  const [openParts, setOpenParts] = useState<Record<number, boolean>>(() => ({
    [activePartNumber]: true
  }));

  useEffect(() => {
    if (route.kind !== 'chapter') return;
    const part = getVolumeForChapter(route.chapterId)?.part;
    if (part) {
      setOpenParts((prev) => (prev[part] ? prev : { ...prev, [part]: true }));
    }
  }, [route]);

  const togglePart = (partNumber: number) => {
    setOpenParts((prev) => ({ ...prev, [partNumber]: !prev[partNumber] }));
  };

  const isRouteActive = (target: AppRoute): boolean => {
    if (route.kind !== target.kind) return false;
    if (route.kind === 'chapter' && target.kind === 'chapter') {
      return route.chapterId === target.chapterId;
    }
    if (route.kind === 'dossier' && target.kind === 'dossier') {
      return route.dossierId === target.dossierId;
    }
    if (route.kind === 'song' && target.kind === 'song') {
      return route.songId === target.songId;
    }
    if (route.kind === 'tool' && target.kind === 'tool') {
      return route.toolId === target.toolId;
    }
    if (route.kind === 'dossiers-index' && target.kind === 'dossiers-index') {
      return true;
    }
    if (route.kind === 'songs-index' && target.kind === 'songs-index') {
      return true;
    }
    return route.kind === 'dictionary' && target.kind === 'dictionary';
  };

  const essentialProgressPct =
    totalCoreCount > 0 ? Math.round((completedCoreCount / totalCoreCount) * 100) : 0;

  const isDossierSection = route.kind === 'dossiers-index' || route.kind === 'dossier';
  const isSongSection = route.kind === 'songs-index' || route.kind === 'song';

  const navItemClass = (active: boolean) =>
    `w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors ${
      active
        ? 'bg-amber-700/10 text-amber-900 font-medium dark:bg-amber-500/15 dark:text-amber-200'
        : 'text-stone-700 hover:bg-stone-900/[0.04] dark:text-stone-300 dark:hover:bg-white/[0.04]'
    }`;

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onCloseSidebar}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 shrink-0 border-r overflow-y-auto transition-transform duration-200 flex flex-col bg-[var(--bg-sidebar)] border-[var(--border-sidebar)] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 pt-5 pb-4 border-b border-[var(--border-sidebar)] space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-serif font-bold text-lg tracking-tight">
                Cordas &amp; Teoria
              </div>
              <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                {dark ? 'Modo Estúdio' : 'Modo Papel'} · 10 Volumes
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleTheme}
                className="hidden lg:inline-flex p-1.5 rounded-lg text-stone-600 hover:bg-stone-900/[0.05] dark:text-stone-300 dark:hover:bg-white/[0.06]"
                title={dark ? 'Mudar para Modo Papel (Claro)' : 'Mudar para Modo Estúdio (Escuro)'}
                aria-label={dark ? 'Mudar para Modo Papel' : 'Mudar para Modo Estúdio'}
              >
                {dark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={onCloseSidebar}
                className="lg:hidden p-1.5 rounded-lg hover:bg-stone-900/[0.05] dark:hover:bg-white/[0.06]"
                aria-label="Fechar menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progresso compacto inline */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-600 dark:text-stone-400">
              <span>Trilha Essencial</span>
              <span className="font-medium text-stone-800 dark:text-stone-200">
                {completedCoreCount}/{totalCoreCount}
              </span>
            </div>
            <div className="h-1 rounded-full overflow-hidden bg-stone-900/10 dark:bg-white/10">
              <div
                className="h-full bg-amber-700 dark:bg-amber-500 transition-[width] duration-300"
                style={{ width: `${essentialProgressPct}%` }}
              />
            </div>
            <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400">
              Ouvido {completedCoreEarCount}/{totalCoreCount} · Aprof. {completedDeepDiveCount}/
              {totalDeepDiveCount}
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-6 flex-1 text-sm">
          {/* Trilha de Volumes */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-1 p-0.5 rounded-lg bg-stone-900/[0.05] dark:bg-white/[0.05]">
              <button
                type="button"
                onClick={() => onChangeTrackMode('essential')}
                className={`text-xs font-medium py-1.5 px-2 rounded-md transition-colors ${
                  sidebarTrackMode === 'essential'
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                Essencial
              </button>
              <button
                type="button"
                onClick={() => onChangeTrackMode('complete')}
                className={`text-xs font-medium py-1.5 px-2 rounded-md transition-colors ${
                  sidebarTrackMode === 'complete'
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                Completa
              </button>
            </div>

            <div className="space-y-1.5">
              {VOLUME_PARTS.map((group) => {
                const isOpen = Boolean(openParts[group.partNumber]);

                return (
                  <div key={group.part} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => togglePart(group.partNumber)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-left text-xs font-semibold text-stone-700 hover:bg-stone-900/[0.04] dark:text-stone-300 dark:hover:bg-white/[0.04]"
                    >
                      <span className="truncate">
                        {group.part} · {group.title}
                      </span>
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-60" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="space-y-2.5 pl-1 pt-0.5 pb-1.5">
                        {group.volumes.map((volume) => {
                          const visibleChapters =
                            sidebarTrackMode === 'essential'
                              ? volume.chapters.filter((c) => c.kind === 'core')
                              : volume.chapters;

                          return (
                            <div key={volume.id} className="space-y-0.5">
                              {sidebarTrackMode === 'complete' && (
                                <div className="px-2.5 pt-1 text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 truncate">
                                  Vol. {volume.number} · {volume.title}
                                </div>
                              )}
                              <ul className="space-y-0.5">
                                {visibleChapters.map((ch) => {
                                  const active = isRouteActive({
                                    kind: 'chapter',
                                    chapterId: ch.id
                                  });
                                  const done = completedChapters.includes(ch.id);
                                  const isDeepDive = ch.kind === 'deep-dive';

                                  return (
                                    <li key={ch.id}>
                                      <button
                                        type="button"
                                        onClick={() => onSelectChapter(ch.id)}
                                        className={`${navItemClass(active)} ${
                                          isDeepDive
                                            ? 'pl-5 text-[13px] text-stone-600 dark:text-stone-400'
                                            : 'text-[13.5px]'
                                        }`}
                                      >
                                        <span className="truncate flex items-center gap-2">
                                          <span className="font-mono text-[11px] opacity-65 shrink-0">
                                            {ch.code}
                                          </span>
                                          <span className="truncate">{ch.title}</span>
                                        </span>

                                        {done && (
                                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                        )}
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Prática, Dossiês & Dicionário */}
          <div className="pt-3 border-t border-[var(--border-sidebar)] space-y-1">
            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'songs-index' });
                onCloseSidebar();
              }}
              className={navItemClass(route.kind === 'songs-index')}
            >
              <span className="flex items-center gap-2.5 text-[13.5px]">
                <Music2 className="w-4 h-4 shrink-0 opacity-75" />
                <span>Praticar Músicas</span>
              </span>
              <span className="text-[11px] font-mono opacity-55">{REAL_SONG_STUDIES.length}</span>
            </button>

            {isSongSection && (
              <div className="pl-5 space-y-0.5 py-0.5">
                {REAL_SONG_STUDIES.map((song) => {
                  const active = isRouteActive({
                    kind: 'song',
                    songId: song.id
                  });
                  return (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => {
                        onNavigate({ kind: 'song', songId: song.id });
                        onCloseSidebar();
                      }}
                      className={`${navItemClass(active)} text-[12.5px]`}
                    >
                      <span className="truncate">
                        <span className="font-mono text-[10.5px] opacity-65 mr-1.5">
                          V{song.volumeNumber}
                        </span>
                        {song.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'dossiers-index' });
                onCloseSidebar();
              }}
              className={navItemClass(route.kind === 'dossiers-index')}
            >
              <span className="flex items-center gap-2.5 text-[13.5px]">
                <Compass className="w-4 h-4 shrink-0 opacity-75" />
                <span>Dossiês de Gênero</span>
              </span>
              <span className="text-[11px] font-mono opacity-55">{DOSSIERS.length}</span>
            </button>

            {isDossierSection && (
              <div className="pl-5 space-y-0.5 py-0.5">
                {DOSSIERS.map((dossier) => {
                  const active = isRouteActive({
                    kind: 'dossier',
                    dossierId: dossier.id
                  });
                  return (
                    <button
                      key={dossier.id}
                      type="button"
                      onClick={() => {
                        onNavigate({ kind: 'dossier', dossierId: dossier.id });
                        onCloseSidebar();
                      }}
                      className={`${navItemClass(active)} text-[13px]`}
                    >
                      <span className="truncate">{dossier.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'dictionary' });
                onCloseSidebar();
              }}
              className={navItemClass(isRouteActive({ kind: 'dictionary' }))}
            >
              <span className="flex items-center gap-2.5 text-[13.5px]">
                <BookOpen className="w-4 h-4 shrink-0 opacity-75" />
                <span>Dicionário Técnico</span>
              </span>
            </button>
          </div>

          {/* Ferramentas */}
          <div className="pt-3 border-t border-[var(--border-sidebar)] space-y-1">
            <div className="px-2.5 pb-1 text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Ferramentas
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'tool', toolId: 'circle-of-fifths' });
                onCloseSidebar();
              }}
              className={navItemClass(
                isRouteActive({ kind: 'tool', toolId: 'circle-of-fifths' })
              )}
            >
              <span className="flex items-center gap-2.5 text-[13.5px]">
                <CircleDot className="w-4 h-4 shrink-0 opacity-75" />
                <span>Ciclo das Quintas</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'tool', toolId: 'chord-xray' });
                onCloseSidebar();
              }}
              className={navItemClass(isRouteActive({ kind: 'tool', toolId: 'chord-xray' }))}
            >
              <span className="flex items-center gap-2.5 text-[13.5px]">
                <Layers className="w-4 h-4 shrink-0 opacity-75" />
                <span>Raio-X de Acordes</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'tool', toolId: 'metronome' });
                onCloseSidebar();
              }}
              className={navItemClass(isRouteActive({ kind: 'tool', toolId: 'metronome' }))}
            >
              <span className="flex items-center gap-2.5 text-[13.5px]">
                <Activity className="w-4 h-4 shrink-0 opacity-75" />
                <span>Metrônomo</span>
              </span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
