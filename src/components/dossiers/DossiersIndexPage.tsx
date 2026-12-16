import { ArrowRight, CheckCircle2, Compass, Disc3 } from 'lucide-react';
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
      <header className="pb-6 border-b border-stone-300/60 dark:border-[#332D27]">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400 font-bold mb-2">
          <Compass className="w-4 h-4" />
          <span>Laboratórios de Estilo</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Dossiês de Gênero
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-300">
          Mini-monografias interativas mostrando como teoria, afinações e ritmo ganham vida
          em estilos reais — com linhagem histórica, anatomia de faixas, braço virtual e
          exercícios cruzados com os Volumes.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5">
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

          return (
            <article
              key={dossier.id}
              className="rounded-2xl border p-5 sm:p-6 space-y-4 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-amber-700/15 text-amber-800 dark:text-amber-300">
                      {dossier.difficultyRange}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 dark:bg-[#26221E] dark:text-stone-300">
                      {dossier.era}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold">{dossier.name}</h2>
                  <p className="text-sm opacity-85 leading-relaxed">{dossier.tagline}</p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-[#F4EFE6] text-stone-800 dark:bg-[#26221E] dark:text-stone-200">
                  {completedExercises === dossier.exercises.length &&
                  dossier.exercises.length > 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Disc3 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  )}
                  <span>
                    {completedExercises}/{dossier.exercises.length} desafios ({doneItems}/
                    {totalItems} itens)
                  </span>
                </div>
              </div>

              {/* Resumo do DNA Teórico */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {dossier.theoreticalDNA.slice(0, 4).map((dna) => (
                  <div
                    key={dna.title}
                    className="p-3 rounded-xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#332D27]"
                  >
                    <div className="font-semibold text-xs sm:text-sm mb-0.5">
                      {dna.title}
                    </div>
                    <p className="text-xs opacity-75 line-clamp-2">{dna.summary}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200 dark:border-[#332D27]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-mono uppercase opacity-60 mr-1">
                    Pontes:
                  </span>
                  {dossier.prerequisiteChapterIds.slice(0, 4).map((chId) => {
                    const ch = CHAPTER_BY_ID[chId];
                    return (
                      <button
                        key={chId}
                        type="button"
                        onClick={() => onSelectChapter(chId)}
                        className="text-[11px] font-mono px-2 py-0.5 rounded border border-stone-200 hover:border-amber-700 dark:border-[#3A342E] dark:hover:border-amber-500"
                      >
                        {ch ? ch.code : chId}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDossier(dossier.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
                >
                  Abrir Dossiê
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
