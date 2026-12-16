import {
  Activity,
  BookOpen,
  CheckCircle2,
  CircleDot,
  Compass,
  Layers,
  Moon,
  Sun,
  X
} from 'lucide-react';
import { BOOK_OUTLINE } from '../../data/bookOutline';
import type { AppRoute } from '../../hooks/useHashRoute';

interface SidebarProps {
  dark: boolean;
  onToggleTheme: () => void;
  route: AppRoute;
  sidebarOpen: boolean;
  onCloseSidebar: () => void;
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (route: AppRoute) => void;
  completedChapters: string[];
  totalChecklistDone: number;
}

export function Sidebar({
  dark,
  onToggleTheme,
  route,
  sidebarOpen,
  onCloseSidebar,
  onSelectChapter,
  onNavigate,
  completedChapters,
  totalChecklistDone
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
    return route.kind === 'dictionary' && target.kind === 'dictionary';
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onCloseSidebar}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 shrink-0 border-r overflow-y-auto transition-transform duration-200 flex flex-col bg-[#F4F0E8] border-[#E5DDD0] dark:bg-[#191613] dark:border-[#2D2823] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-stone-500/15 flex items-center justify-between">
          <div>
            <div className="font-serif font-bold text-xl tracking-tight">Cordas &amp; Teoria</div>
            <div className="text-[11px] font-mono opacity-65">
              {dark ? 'Modo Estúdio' : 'Modo Papel'} • {totalChecklistDone} itens praticados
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

        <nav className="p-4 space-y-6 flex-1 text-sm">
          {/* Trilha Principal */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-2 mb-2">
              Trilha Principal (Livro)
            </div>
            <div className="space-y-4">
              {BOOK_OUTLINE.map((group) => (
                <div key={group.part}>
                  <div className="px-2 text-[11px] font-semibold text-amber-800 dark:text-amber-400 mb-1">
                    {group.part} — {group.title}
                  </div>
                  <ul className="space-y-0.5">
                    {group.chapters.map((ch) => {
                      const active = isRouteActive({ kind: 'chapter', chapterId: ch.id });
                      const done = completedChapters.includes(ch.id);
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => onSelectChapter(ch.id)}
                            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${
                              active
                                ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                                : 'hover:bg-stone-500/10'
                            }`}
                          >
                            <span className="truncate flex items-center gap-1.5">
                              <span className="font-mono text-xs opacity-75">{ch.number}.</span>
                              <span className="truncate">{ch.title}</span>
                            </span>
                            {done ? (
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              ch.status === 'roadmap' && (
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 bg-stone-200/80 text-stone-600 dark:bg-stone-800 dark:text-stone-400">
                                  Roteiro
                                </span>
                              )
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Dossiês de Gênero */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-2 mb-2">
              Dossiês de Gênero
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate({ kind: 'dossier', dossierId: 'rock-progressivo' });
                onCloseSidebar();
              }}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                isRouteActive({ kind: 'dossier', dossierId: 'rock-progressivo' })
                  ? 'bg-amber-700 dark:bg-amber-600 text-white font-semibold'
                  : 'hover:bg-stone-500/10'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Rock Progressivo</span>
            </button>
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
