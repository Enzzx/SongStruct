import { useMemo, useState } from 'react';
import { DictionaryPage } from './components/dictionary/DictionaryPage';
import { DossierRenderer } from './components/dossiers/DossierRenderer';
import { DossiersIndexPage } from './components/dossiers/DossiersIndexPage';
import { ChordXRay } from './components/labs/ChordXRay';
import { CircleOfFifthsWidget } from './components/labs/CircleOfFifthsWidget';
import { MetronomeWidget } from './components/labs/MetronomeWidget';
import { MobileHeader } from './components/layout/MobileHeader';
import { ReadingProgress } from './components/layout/ReadingProgress';
import { Sidebar } from './components/layout/Sidebar';
import { ChapterRenderer } from './components/reader/ChapterRenderer';
import { DOSSIER_BY_ID, DOSSIERS } from './data/dossiers';
import { PROG_CHORDS } from './data/dossiers/progRock';
import { CHAPTER_BY_ID } from './data/volumes';
import { VOL_01_CHORDS } from './data/volumes/vol01';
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

  const allXRayChords = useMemo(
    () => [...VOL_01_CHORDS, ...PROG_CHORDS],
    []
  );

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

        <main className="flex-1 min-w-0 px-5 sm:px-10 py-8 sm:py-12">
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
              <div className="space-y-6">
                <header className="pb-5 border-b border-stone-300/50 dark:border-[#332D27]">
                  <h1 className="font-serif text-3xl font-bold mb-2">
                    Metrônomo de Estúdio
                  </h1>
                  <p className="text-sm sm:text-base opacity-75">
                    Lookahead Scheduler de alta precisão via Web Audio API com suporte a
                    compassos simples, compostos (`6/8`, `12/8`) e ímpares (`5/4`, `7/8`).
                  </p>
                </header>
                <MetronomeWidget
                  defaultBpm={90}
                  title="Metrônomo Principal"
                />
              </div>
            )}

            {route.kind === 'tool' && route.toolId === 'chord-xray' && (
              <div className="space-y-6">
                <header className="pb-5 border-b border-stone-300/50 dark:border-[#332D27]">
                  <h1 className="font-serif text-3xl font-bold mb-2">
                    Raio-X de Acordes
                  </h1>
                  <p className="text-sm sm:text-base opacity-75">
                    Inspecione a função harmônica (Tônica, Terça, Quinta, Sétima e Tensões),
                    ouça corda por corda e compare rasgueio com arpejo.
                  </p>
                </header>
                <ChordXRay
                  title="Biblioteca Inicial de Acordes (Vol. 1 + Prog Rock)"
                  chords={allXRayChords}
                />
              </div>
            )}

            {route.kind === 'tool' && route.toolId === 'circle-of-fifths' && (
              <div className="space-y-6">
                <header className="pb-5 border-b border-stone-300/50 dark:border-[#332D27]">
                  <h1 className="font-serif text-3xl font-bold mb-2">
                    Ciclo das Quintas &amp; Armaduras de Clave
                  </h1>
                  <p className="text-sm sm:text-base opacity-75">
                    Explore as 12 tonalidades maiores e relativas menores, visualize cada
                    armadura de clave na pauta e ouça a escala e o campo harmônico completo
                    no violão.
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
