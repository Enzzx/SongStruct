import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DOSSIERS } from '../../data/dossiers';
import { CHAPTER_BY_ID } from '../../data/volumes';

interface DossiersIndexPageProps {
  onSelectDossier: (dossierId: string) => void;
  onSelectChapter: (chapterId: string) => void;
  getExerciseCompletion: (
    exerciseId: string,
    totalItems: number
  ) => { done: number; total: number; isComplete: boolean };
}

export function DossiersIndexPage({
  onSelectDossier,
  onSelectChapter,
  getExerciseCompletion
}: DossiersIndexPageProps) {
  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-2">
        <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
          Ensaios de Estilo
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
          Dossiês de Gênero
        </h1>
        <p className="max-w-[66ch] text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-400">
          Ensaios narrativos interativos que acompanham a evolução histórica e teórica de cada
          estilo — com audições guiadas, braço virtual, progressões e contrastes diretos
          intercalados no texto.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {DOSSIERS.map((dossier) => {
          const totalItems = dossier.exercises.reduce(
            (sum, ex) => sum + ex.practiceChecklist.length,
            0
          );
          const doneItems = dossier.exercises.reduce(
            (sum, ex) =>
              sum + getExerciseCompletion(ex.id, ex.practiceChecklist.length).done,
            0
          );
          const completedExercises = dossier.exercises.filter(
            (ex) => getExerciseCompletion(ex.id, ex.practiceChecklist.length).isComplete
          ).length;
          const allDone =
            dossier.exercises.length > 0 && completedExercises === dossier.exercises.length;
          const actsCount = dossier.blocks.filter((b) => b.type === 'section-heading').length;

          return (
            <article
              key={dossier.id}
              className="rounded-xl border p-5 sm:p-6 space-y-4 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 max-w-[62ch]">
                  <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                    {dossier.difficultyRange} · {dossier.era} · {actsCount} atos
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {dossier.name}
                  </h2>
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {dossier.tagline}
                  </p>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md ${
                    allDone
                      ? 'bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  {allDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>
                    {completedExercises}/{dossier.exercises.length} desafios ({doneItems}/
                    {totalItems})
                  </span>
                </div>
              </div>

              {/* Traços distintivos resumidos */}
              <ul className="space-y-1 text-xs sm:text-[13px] text-stone-600 dark:text-stone-400">
                {dossier.definingTraits.slice(0, 2).map((trait, idx) => (
                  <li key={idx} className="line-clamp-1">
                    · {trait.replace(/\{\{term:[^|}]+\|([^}]+)\}\}/g, '$1').replace(/\{\{term:([^}]+)\}\}/g, '$1')}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/70 dark:border-white/[0.07]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400 mr-1">
                    Base:
                  </span>
                  {dossier.prerequisiteChapterIds.slice(0, 4).map((chId) => {
                    const ch = CHAPTER_BY_ID[chId];
                    return (
                      <button
                        key={chId}
                        type="button"
                        onClick={() => onSelectChapter(chId)}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md border border-stone-200/80 text-stone-600 hover:border-amber-700/50 hover:text-stone-900 dark:border-white/[0.08] dark:text-stone-300 dark:hover:border-amber-500/50 transition-colors"
                      >
                        {ch ? ch.code : chId}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDossier(dossier.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
                >
                  Ler ensaio
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
