import { useState } from 'react';
import { DictionaryPage } from './components/dictionary/DictionaryPage';
import { DossierRenderer } from './components/dossiers/DossierRenderer';
import { DossiersIndexPage } from './components/dossiers/DossiersIndexPage';
import { ChordXRayStudio } from './components/labs/ChordXRayStudio';
import { CircleOfFifthsWidget } from './components/labs/CircleOfFifthsWidget';
import { MetronomeWidget } from './components/labs/MetronomeWidget';
import { MobileHeader } from './components/layout/MobileHeader';
import { ReadingProgress } from './components/layout/ReadingProgress';
import { Sidebar } from './components/layout/Sidebar';
import { ChapterRenderer } from './components/reader/ChapterRenderer';
import { DOSSIER_BY_ID, DOSSIERS } from './data/dossiers';
import { CHAPTER_BY_ID } from './data/volumes';
import { useHashRoute } from './hooks/useHashRoute';
import { useLocalProgress } from './hooks/useLocalProgress';

export default function App() {
  const {
    dark,
    toggleTheme,
    sidebarTrackMode,
    setSidebarTrackMode,
    isChecklistDone,
    toggleChecklistItem,
    getExerciseCompletion,
    toggleChapterCompleted,
    isChapterCompleted,
    recordEarTrainingResult,
    getEarTrainingProgress,
    completedChapters,
    completedCoreCount,
    totalCoreCount,
    completedCoreEarCount,
    completedDeepDiveCount,
    totalDeepDiveCount
  } = useLocalProgress();

  const { route, navigate } = useHashRoute();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelectChapter = (chapterId: string) => {
    const resolvedId = chapterId in CHAPTER_BY_ID ? chapterId : 'vol-01-core';
    navigate({ kind: 'chapter', chapterId: resolvedId });
    setSidebarOpen(false);
  };

  const handleSelectDossier = (dossierId: string) => {
    if (dossierId in DOSSIER_BY_ID) {
      navigate({ kind: 'dossier', dossierId });
    } else {
      navigate({ kind: 'dossiers-index' });
    }
    setSidebarOpen(false);
  };

  const handleOpenDictionary = (termId: string) => {
    navigate({ kind: 'dictionary', termId });
    setSidebarOpen(false);
  };

  const activeChapter =
    route.kind === 'chapter'
      ? CHAPTER_BY_ID[route.chapterId] ?? CHAPTER_BY_ID['vol-01-core']
      : undefined;

  const activeDossier =
    route.kind === 'dossier'
      ? DOSSIER_BY_ID[route.dossierId] ?? DOSSIERS[0]
      : undefined;

  return (
    <div className="min-h-screen transition-colors duration-200 bg-[var(--bg-page)] text-[var(--text-primary)]">
      <ReadingProgress />

      <MobileHeader
        dark={dark}
        onToggleTheme={toggleTheme}
        onOpenSidebar={() => setSidebarOpen(true)}
      />

      <div className="max-w-[1440px] mx-auto flex">
        <Sidebar
          dark={dark}
          onToggleTheme={toggleTheme}
          route={route}
          sidebarOpen={sidebarOpen}
          onCloseSidebar={() => setSidebarOpen(false)}
          onSelectChapter={handleSelectChapter}
          onNavigate={navigate}
          sidebarTrackMode={sidebarTrackMode}
          onChangeTrackMode={setSidebarTrackMode}
          completedChapters={completedChapters}
          completedCoreCount={completedCoreCount}
          totalCoreCount={totalCoreCount}
          completedCoreEarCount={completedCoreEarCount}
          completedDeepDiveCount={completedDeepDiveCount}
          totalDeepDiveCount={totalDeepDiveCount}
        />

        <main className="flex-1 min-w-0 px-5 sm:px-10 lg:px-14 py-8 sm:py-12">
          <div className="max-w-[820px] mx-auto">
            {activeChapter && (
              <ChapterRenderer
                chapter={activeChapter}
                isCompleted={isChapterCompleted(activeChapter.id)}
                isChapterDoneFn={isChapterCompleted}
                onToggleCompleted={toggleChapterCompleted}
                isChecklistDone={isChecklistDone}
                onToggleChecklist={toggleChecklistItem}
                getExerciseCompletion={getExerciseCompletion}
                getEarTrainingProgress={getEarTrainingProgress}
                onCompleteEarTraining={recordEarTrainingResult}
                onSelectChapter={handleSelectChapter}
                onSelectDossier={handleSelectDossier}
                onOpenDictionary={handleOpenDictionary}
              />
            )}

            {route.kind === 'dossiers-index' && (
              <DossiersIndexPage
                onSelectDossier={handleSelectDossier}
                onSelectChapter={handleSelectChapter}
                getExerciseCompletion={getExerciseCompletion}
              />
            )}

            {activeDossier && (
              <DossierRenderer
                dossier={activeDossier}
                onBackToIndex={() => navigate({ kind: 'dossiers-index' })}
                onSelectChapter={handleSelectChapter}
                onOpenDictionary={handleOpenDictionary}
                isChecklistDone={isChecklistDone}
                onToggleChecklist={toggleChecklistItem}
                getExerciseCompletion={getExerciseCompletion}
              />
            )}

            {route.kind === 'dictionary' && (
              <DictionaryPage
                initialTermId={route.termId}
                onSelectChapter={handleSelectChapter}
              />
            )}

            {route.kind === 'tool' && route.toolId === 'metronome' && (
              <div className="space-y-8">
                <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08]">
                  <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mb-2">
                    Ferramenta
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                    Metrônomo de Estúdio
                  </h1>
                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-[62ch]">
                    Lookahead Scheduler de precisão via Web Audio API com compassos simples,
                    compostos (6/8, 12/8) e ímpares (5/4, 7/8).
                  </p>
                </header>
                <MetronomeWidget
                  defaultBpm={90}
                  title="Metrônomo Principal"
                />
              </div>
            )}

            {route.kind === 'tool' && route.toolId === 'chord-xray' && (
              <div className="space-y-8">
                <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08]">
                  <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mb-2">
                    Ferramenta
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                    Raio-X de Acordes &amp; Construtor Livre
                  </h1>
                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-[62ch]">
                    Consulte qualquer acorde nas 12 tonalidades e 18 qualidades ou monte
                    acordes livremente nas 6 cordas com identificação harmônica em tempo real.
                  </p>
                </header>
                <ChordXRayStudio />
              </div>
            )}

            {route.kind === 'tool' && route.toolId === 'circle-of-fifths' && (
              <div className="space-y-8">
                <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08]">
                  <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mb-2">
                    Ferramenta
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                    Ciclo das Quintas &amp; Armaduras de Clave
                  </h1>
                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-[62ch]">
                    Explore as 12 tonalidades maiores e relativas menores, visualize cada
                    armadura de clave na pauta e ouça a escala e o campo harmônico no violão.
                  </p>
                </header>
                <CircleOfFifthsWidget />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
