import {
  Activity,
  BookOpen,
  CheckCircle2,
  CircleDot,
  Compass,
  Layers,
  Moon,
  Sparkles,
  Sun,
  X
} from 'lucide-react';
import { DOSSIERS } from '../../data/dossiers';
import { VOLUME_PARTS } from '../../data/volumes';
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
  const isRouteActive = (target: AppRoute): boolean => {
    if (route.kind !== target.kind) return false;
    if (route.kind === 'chapter' && target.kind === 'chapter') {
      return route.chapterId === target.chapterId;
    }
    if (route.kind === 'dossier' && target.kind === 'dossier') {
      return route.dossierId === target.dossierId;
    }
    if (route.kind === 'tool' && target.kind === 'tool') {
      return route.toolId === target.toolId;
    }
    if (route.kind === 'dossiers-index' && target.kind === 'dossiers-index') {
      return true;
    }
    return route.kind === 'dictionary' && target.kind === 'dictionary';
  };

  const essentialProgressPct =
    totalCoreCount > 0 ? Math.round((completedCoreCount / totalCoreCount) * 100) : 0;

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onCloseSidebar}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-80 shrink-0 border-r overflow-y-auto transition-transform duration-200 flex flex-col bg-[#F4F0E8] border-[#E5DDD0] dark:bg-[#191613] dark:border-[#2D2823] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-stone-500/15 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-serif font-bold text-xl tracking-tight">Cordas &amp; Teoria</div>
              <div className="text-[11px] font-mono opacity-65">
                {dark ? 'Modo Estúdio' : 'Modo Papel'} • 10 Volumes
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleTheme}
                className="hidden lg:inline-flex p-2 rounded-lg hover:bg-stone-500/10"
                title={dark ? 'Mudar para Modo Papel (Claro)' : 'Mudar para Modo Estúdio (Escuro)'}
                aria-label={dark ? 'Mudar para Modo Papel' : 'Mudar para Modo Estúdio'}
              >
                {dark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-stone-700" />
                )}
              </button>
              <button
                type="button"
                onClick={onCloseSidebar}
                className="lg:hidden p-2 rounded-lg hover:bg-stone-500/10"
                aria-label="Fechar menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progresso separado: Trilha Essencial vs Aprofundamentos */}
          <div className="p-3 rounded-xl border bg-white/75 border-[#E5DDD0] dark:bg-[#211D19] dark:border-[#332D27] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-semibold">Trilha Essencial</span>
              <span>
                {completedCoreCount}/{totalCoreCount} ({essentialProgressPct}%)
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden bg-stone-200 dark:bg-[#2F2923]">
              <div
                className="h-full bg-amber-600 dark:bg-amber-500 transition-[width] duration-300"
                style={{ width: `${essentialProgressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono opacity-75">
              <span>Ouvido: {completedCoreEarCount}/{totalCoreCount}</span>
              <span>
                Aprofundamentos: {completedDeepDiveCount}/{totalDeepDiveCount}
              </span>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-6 flex-1 text-sm">
          {/* Alternador Trilha Essencial vs Biblioteca Completa */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-1 mb-2">
              Volumes &amp; Capítulos
            </div>

            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl border bg-white/60 border-[#E5DDD0] dark:bg-[#141210] dark:border-[#2D2823] mb-4">
              <button
                type="button"
                onClick={() => onChangeTrackMode('essential')}
                className={`text-[11px] font-semibold py-1.5 px-2 rounded-lg transition-colors ${
                  sidebarTrackMode === 'essential'
                    ? 'bg-amber-700 text-white dark:bg-amber-600'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                Trilha Essencial
              </button>
              <button
                type="button"
                onClick={() => onChangeTrackMode('complete')}
                className={`text-[11px] font-semibold py-1.5 px-2 rounded-lg transition-colors ${
                  sidebarTrackMode === 'complete'
                    ? 'bg-amber-700 text-white dark:bg-amber-600'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                Biblioteca Completa
              </button>
            </div>

            <div className="space-y-5">
              {VOLUME_PARTS.map((group) => (
                <div key={group.part} className="space-y-2.5">
                  <div className="px-2 text-[11px] font-semibold text-amber-800 dark:text-amber-400">
                    {group.part} — {group.title}
                  </div>

                  <div className="space-y-2.5">
                    {group.volumes.map((volume) => {
                      const visibleChapters =
                        sidebarTrackMode === 'essential'
                          ? volume.chapters.filter((c) => c.kind === 'core')
                          : volume.chapters;

                      return (
                        <div key={volume.id} className="space-y-0.5">
                          <div className="px-2 text-[11px] font-mono uppercase tracking-wide opacity-60 flex items-center justify-between">
                            <span className="truncate">
                              Vol. {volume.number} • {volume.title}
                            </span>
                          </div>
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
                                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${
                                      isDeepDive ? 'pl-4 text-[13px]' : ''
                                    } ${
                                      active
                                        ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                                        : 'hover:bg-stone-500/10'
                                    }`}
                                  >
                                    <span className="truncate flex items-center gap-1.5">
                                      <span className="font-mono text-[11px] opacity-80 shrink-0">
                                        {ch.code}
                                      </span>
                                      <span className="truncate">{ch.title}</span>
                                    </span>

                                    <span className="flex items-center gap-1 shrink-0">
                                      {done && (
                                        <CheckCircle2
                                          className={`w-3.5 h-3.5 ${
                                            active
                                              ? 'text-white'
                                              : 'text-emerald-600 dark:text-emerald-400'
                                          }`}
                                        />
                                      )}
                                      {sidebarTrackMode === 'complete' && (
                                        <span
                                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase ${
                                            active
                                              ? 'bg-white/20 text-white'
                                              : isDeepDive
                                              ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                              : 'bg-stone-200/80 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                                          }`}
                                        >
                                          {isDeepDive ? (
                                            <span className="inline-flex items-center gap-0.5">
                                              <Sparkles className="w-2.5 h-2.5" />
                                              Aprof.
                                            </span>
                                          ) : (
                                            'Essencial'
                                          )}
                                        </span>
                                      )}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dossiês de Gênero */}
          <div>
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold">
                Dossiês de Gênero
              </span>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ kind: 'dossiers-index' });
                  onCloseSidebar();
                }}
                className={`text-[11px] font-mono underline transition-colors ${
                  isRouteActive({ kind: 'dossiers-index' })
                    ? 'text-amber-700 dark:text-amber-400 font-bold'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                Ver todos (5)
              </button>
            </div>
            <div className="space-y-1">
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
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                      active
                        ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                        : 'hover:bg-stone-500/10'
                    }`}
                  >
                    <Compass className="w-4 h-4 shrink-0" />
                    <span className="truncate">{dossier.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Laboratórios & Ferramentas */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-2 mb-2">
              Laboratórios &amp; Ferramentas
            </div>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate({ kind: 'dictionary' });
                  onCloseSidebar();
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                  isRouteActive({ kind: 'dictionary' })
                    ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                    : 'hover:bg-stone-500/10'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Dicionário Técnico</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ kind: 'tool', toolId: 'circle-of-fifths' });
                  onCloseSidebar();
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                  isRouteActive({ kind: 'tool', toolId: 'circle-of-fifths' })
                    ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                    : 'hover:bg-stone-500/10'
                }`}
              >
                <CircleDot className="w-4 h-4 shrink-0" />
                <span>Ciclo das Quintas</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ kind: 'tool', toolId: 'metronome' });
                  onCloseSidebar();
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                  isRouteActive({ kind: 'tool', toolId: 'metronome' })
                    ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                    : 'hover:bg-stone-500/10'
                }`}
              >
                <Activity className="w-4 h-4 shrink-0" />
                <span>Metrônomo de Estúdio</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ kind: 'tool', toolId: 'chord-xray' });
                  onCloseSidebar();
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                  isRouteActive({ kind: 'tool', toolId: 'chord-xray' })
                    ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                    : 'hover:bg-stone-500/10'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>Raio-X de Acordes</span>
              </button>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
