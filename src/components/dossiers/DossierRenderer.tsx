import { useMemo } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { CHAPTER_BY_ID } from '../../data/volumes';
import type { GenreDossier } from '../../types/curriculum';
import { BlockRenderer, slugifySectionTitle } from '../reader/BlockRenderer';
import { ExerciseCard } from '../reader/ExerciseCard';
import { RichText } from '../reader/RichText';

interface DossierRendererProps {
  dossier: GenreDossier;
  onBackToIndex: () => void;
  onSelectChapter: (chapterId: string) => void;
  onOpenDictionary: (termId: string) => void;
  isChecklistDone: (exerciseId: string, itemIndex: number) => boolean;
  onToggleChecklist: (exerciseId: string, itemIndex: number) => void;
  getExerciseCompletion: (
    exerciseId: string,
    totalItems: number
  ) => { done: number; total: number; isComplete: boolean };
}

export function DossierRenderer({
  dossier,
  onBackToIndex,
  onSelectChapter,
  onOpenDictionary,
  isChecklistDone,
  onToggleChecklist,
  getExerciseCompletion
}: DossierRendererProps) {
  const tocEntries = useMemo(() => {
    let counter = 0;
    const entries: Array<{ id: string; title: string; eraTag?: string }> = [];
    for (const block of dossier.blocks) {
      if (block.type === 'section-heading') {
        const id = block.id ?? slugifySectionTitle(block.title, counter);
        entries.push({ id, title: block.title, eraTag: block.eraTag });
        counter += 1;
      }
    }
    return entries;
  }, [dossier.blocks]);

  const inlineExerciseIds = useMemo(
    () =>
      new Set(
        dossier.blocks
          .filter((b) => b.type === 'exercise')
          .map((b) => (b.type === 'exercise' ? b.exerciseId : ''))
      ),
    [dossier.blocks]
  );

  const trailingExercises = useMemo(
    () => dossier.exercises.filter((ex) => !inlineExerciseIds.has(ex.id)),
    [dossier.exercises, inlineExerciseIds]
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="max-w-[780px] mx-auto space-y-8">
      {/* Cabeçalho Editorial do Ensaio */}
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToIndex}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Todos os Dossiês
          </button>

          <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
            {dossier.era} · {dossier.difficultyRange}
          </span>
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Ensaio Musical Interativo
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            {dossier.name}
          </h1>
          <p className="max-w-[65ch] font-serif text-lg sm:text-xl leading-relaxed text-stone-600 dark:text-stone-400">
            {dossier.tagline}
          </p>
        </div>

        {/* Pré-requisitos discretos */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Base recomendada:
          </span>
          {dossier.prerequisiteChapterIds.map((chId) => {
            const ch = CHAPTER_BY_ID[chId];
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onSelectChapter(chId)}
                className="text-xs font-mono px-2 py-0.5 rounded-md border border-stone-200/80 bg-[var(--bg-surface)] hover:border-amber-700/50 text-stone-600 hover:text-stone-900 dark:border-white/[0.08] dark:text-stone-300 dark:hover:border-amber-500/50 transition-colors"
              >
                {ch ? `${ch.code} · ${ch.title}` : chId}
              </button>
            );
          })}
        </div>
      </header>

      {/* Índice Discreto dos Atos */}
      {tocEntries.length > 0 && (
        <nav
          aria-label="Índice do ensaio"
          className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-4 space-y-2.5"
        >
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Roteiro da Leitura
          </div>
          <ol className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
            {tocEntries.map((entry, idx) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(entry.id)}
                  className="text-left text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 transition-colors"
                >
                  <span className="font-mono text-[11px] opacity-60 mr-1.5">
                    0{idx + 1}.
                  </span>
                  <span className="underline-offset-4 hover:underline">{entry.title}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('sintese-pratica')}
                className="text-left text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 transition-colors"
              >
                <span className="font-mono text-[11px] opacity-60 mr-1.5">
                  0{tocEntries.length + 1}.
                </span>
                <span className="underline-offset-4 hover:underline">Síntese &amp; Prática</span>
              </button>
            </li>
          </ol>
        </nav>
      )}

      {/* Fluxo Sequencial do Ensaio (Texto + Laboratórios intercalados) */}
      <div className="space-y-7">
        <BlockRenderer
          blocks={dossier.blocks}
          serifProse
          isChecklistDone={isChecklistDone}
          onToggleChecklist={onToggleChecklist}
          getExerciseCompletion={getExerciseCompletion}
          onSelectChapter={onSelectChapter}
          onOpenDictionary={onOpenDictionary}
        />
      </div>

      {/* Síntese Final + Exercícios Práticos no Violão */}
      <footer
        id="sintese-pratica"
        className="pt-8 mt-8 scroll-mt-16 border-t border-stone-200/80 dark:border-white/[0.08] space-y-8"
      >
        <section className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
              Síntese Comparativa
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              O que diferencia este gênero
            </h2>
          </div>

          <ul className="space-y-2.5 max-w-[65ch]">
            {dossier.definingTraits.map((trait, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-stone-700 dark:text-stone-300"
              >
                <Check className="w-4 h-4 mt-1 shrink-0 text-amber-700 dark:text-amber-400" />
                <span>
                  <RichText text={trait} onOpenDictionary={onOpenDictionary} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        {trailingExercises.length > 0 && (
          <section className="space-y-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Laboratório no Instrumento
              </div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                Exercícios Práticos no Violão
              </h2>
            </div>

            <div className="space-y-4">
              {trailingExercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  isChecklistDone={isChecklistDone}
                  onToggleChecklist={onToggleChecklist}
                  getExerciseCompletion={getExerciseCompletion}
                  onSelectChapter={onSelectChapter}
                  onOpenDictionary={onOpenDictionary}
                  showInlineMetronome={false}
                />
              ))}
            </div>
          </section>
        )}
      </footer>
    </article>
  );
}
