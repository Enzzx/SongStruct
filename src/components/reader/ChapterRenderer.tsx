import { ArrowLeft, ArrowRight, CheckCircle2, Music2 } from 'lucide-react';
import { getDossierExercisesForChapter } from '../../data/dossiers';
import { getRealSongForVolume, getSongForVolume } from '../../data/songs';
import { getNextVolumeCoreChapter, getVolumeForChapter } from '../../data/volumes';
import type { EarTrainingCompletion } from '../../hooks/useLocalProgress';
import type { VolumeChapter } from '../../types/curriculum';
import { BlockRenderer } from './BlockRenderer';
import { ExerciseCard } from './ExerciseCard';

interface ChapterRendererProps {
  chapter: VolumeChapter;
  isCompleted: boolean;
  isChapterDoneFn: (chapterId: string) => boolean;
  onToggleCompleted: (chapterId: string) => void;
  isChecklistDone: (exerciseId: string, itemIndex: number) => boolean;
  onToggleChecklist: (exerciseId: string, itemIndex: number) => void;
  getExerciseCompletion: (
    exerciseId: string,
    totalItems: number
  ) => { done: number; total: number; isComplete: boolean };
  getEarTrainingProgress?: (presetId: string) => EarTrainingCompletion | undefined;
  onCompleteEarTraining?: (presetId: string, score: number, totalQuestions: number) => void;
  onSelectChapter: (chapterId: string) => void;
  onSelectDossier: (dossierId: string) => void;
  onSelectSong?: (songId: string) => void;
  isSongCompletedFn?: (songId: string) => boolean;
  onOpenDictionary: (termId: string) => void;
}

export function ChapterRenderer({
  chapter,
  isCompleted,
  isChapterDoneFn,
  onToggleCompleted,
  isChecklistDone,
  onToggleChecklist,
  getExerciseCompletion,
  getEarTrainingProgress,
  onCompleteEarTraining,
  onSelectChapter,
  onSelectDossier,
  onSelectSong,
  isSongCompletedFn,
  onOpenDictionary
}: ChapterRendererProps) {
  const volume = getVolumeForChapter(chapter.id);
  const realSong = volume ? getRealSongForVolume(volume.number) : undefined;
  const guidedSong = volume ? getSongForVolume(volume.number) : undefined;
  const nextVolumeCore = volume ? getNextVolumeCoreChapter(volume.number) : undefined;
  const volumeDeepDives = volume
    ? volume.chapters.filter((c) => c.kind === 'deep-dive')
    : [];
  const volumeCore = volume?.chapters.find((c) => c.kind === 'core');
  const nextDeepDiveInVolume =
    chapter.kind === 'deep-dive' && volume
      ? volume.chapters[volume.chapters.findIndex((c) => c.id === chapter.id) + 1]
      : undefined;

  const manualExerciseIds = new Set(
    chapter.blocks
      .filter((b) => b.type === 'exercise')
      .map((b) => (b.type === 'exercise' ? b.exerciseId : ''))
  );
  const linkedDossierChallenges = getDossierExercisesForChapter(chapter.id).filter(
    (entry) => !manualExerciseIds.has(entry.exercise.id)
  );

  return (
    <article className="space-y-8">
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Vol. {volume?.number ?? ''} · Cap. {chapter.code}
            {chapter.kind === 'deep-dive' ? ' · Aprofundamento' : ''}
            {chapter.estimatedStudyDays ? ` · ${chapter.estimatedStudyDays}` : ''}
          </div>

          <button
            type="button"
            onClick={() => onToggleCompleted(chapter.id)}
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
              isCompleted
                ? 'bg-emerald-700/10 border-emerald-700/30 text-emerald-800 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300'
                : 'border-stone-200/90 text-stone-600 hover:border-stone-400 hover:text-stone-900 dark:border-white/[0.1] dark:text-stone-300 dark:hover:border-white/25'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? 'Concluído' : 'Marcar como concluído'}
          </button>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
          {chapter.title}
        </h1>

        <p className="max-w-[66ch] text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-400">
          {chapter.subtitle}
        </p>
      </header>

      {/* Bloco introdutório limpo */}
      <section className="rounded-xl border border-stone-200/80 bg-white/70 dark:bg-[#1B1815] dark:border-white/[0.08] p-5 space-y-4">
        <div className="space-y-1.5 max-w-[66ch]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Por que aprender isso
          </div>
          <p className="text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
            {chapter.whyItMatters}
          </p>
        </div>

        {chapter.whenToUse.length > 0 && (
          <div className="pt-4 border-t border-stone-200/80 dark:border-white/[0.08] space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Onde e quando usar
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
              {chapter.whenToUse.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="font-medium text-sm text-stone-900 dark:text-stone-100">
                    {item.context}
                  </div>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Motor compartilhado de blocos */}
      <BlockRenderer
        blocks={chapter.blocks}
        isChecklistDone={isChecklistDone}
        onToggleChecklist={onToggleChecklist}
        getExerciseCompletion={getExerciseCompletion}
        getEarTrainingProgress={getEarTrainingProgress}
        onCompleteEarTraining={onCompleteEarTraining}
        onSelectChapter={onSelectChapter}
        onSelectDossier={onSelectDossier}
        onOpenDictionary={onOpenDictionary}
      />

      {/* Desafios Aplicados vindos dos Dossiês de Gênero */}
      {linkedDossierChallenges.length > 0 && (
        <section className="pt-6 border-t border-stone-200/80 dark:border-white/[0.08] space-y-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Aplicação nos Dossiês
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
              Exercícios dos dossiês de gênero que aplicam os conceitos deste capítulo.
            </p>
          </div>

          <div className="space-y-4">
            {linkedDossierChallenges.map(({ dossierId, dossierName, exercise }) => (
              <div key={`${dossierId}-${exercise.id}`} className="space-y-1.5">
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectDossier(dossierId)}
                    className="text-[11px] font-mono text-stone-500 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400"
                  >
                    Dossiê {dossierName} →
                  </button>
                </div>
                <ExerciseCard
                  exercise={exercise}
                  isChecklistDone={isChecklistDone}
                  onToggleChecklist={onToggleChecklist}
                  getExerciseCompletion={getExerciseCompletion}
                  onSelectChapter={onSelectChapter}
                  onSelectDossier={onSelectDossier}
                  onOpenDictionary={onOpenDictionary}
                  showInlineMetronome={false}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Música Real + Estudo Integrado do Volume */}
      {(realSong || guidedSong) && onSelectSong && (
        <section className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-5 space-y-3.5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 max-w-[60ch]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Prática Musical Aplicada · Volume {volume?.number}
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
                {realSong
                  ? `${realSong.title} — ${realSong.artist}`
                  : guidedSong?.title}
              </h2>
              <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
                {realSong
                  ? `${realSong.keySignature} · ${realSong.timeSignatureLabel} · ${realSong.bpm} BPM (sincronize seu .gp)`
                  : `${guidedSong?.keySignature} · ${guidedSong?.timeSignatureLabel} · ${guidedSong?.bpm} BPM`}
              </p>
            </div>

            {((realSong && isSongCompletedFn?.(realSong.id)) ||
              (guidedSong && isSongCompletedFn?.(guidedSong.id))) && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Aprendida
              </span>
            )}
          </div>

          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-[64ch] leading-relaxed">
            {guidedSong?.summary ??
              'Pratique os conceitos deste capítulo diretamente em uma música real com guia teórico compasso a compasso.'}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200/70 dark:border-white/[0.07]">
            {guidedSong && realSong ? (
              <button
                type="button"
                onClick={() => onSelectSong(guidedSong.id)}
                className="text-xs font-medium text-stone-600 hover:text-amber-800 dark:text-stone-400 dark:hover:text-amber-400 underline underline-offset-4 transition-colors"
              >
                Ou tocar estudo integrado pronto ({guidedSong.title})
              </button>
            ) : (
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Tablatura interativa com loop A–B, velocidade ajustável e guia compasso a compasso.
              </span>
            )}

            <button
              type="button"
              onClick={() => onSelectSong((realSong ?? guidedSong)!.id)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
            >
              <Music2 className="w-4 h-4" />
              {realSong ? `Estudar ${realSong.title} (.gp)` : 'Praticar esta música'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Navegação de Rodapé */}
      <footer className="pt-8 mt-8 border-t border-stone-200/80 dark:border-white/[0.08] space-y-6">
        {chapter.kind === 'core' && volumeDeepDives.length > 0 && (
          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Aprofundamentos opcionais · Vol. {volume?.number}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {volumeDeepDives.map((dd) => {
                const ddDone = isChapterDoneFn(dd.id);
                return (
                  <button
                    key={dd.id}
                    type="button"
                    onClick={() => onSelectChapter(dd.id)}
                    className="p-4 rounded-xl border text-left transition-colors bg-[var(--bg-surface)] border-stone-200/80 hover:border-amber-700/50 dark:border-white/[0.08] dark:hover:border-amber-500/50 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                          {dd.code}
                        </span>
                        {ddDone && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                      <div className="font-serif font-bold text-base">{dd.title}</div>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 line-clamp-2">
                        {dd.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-400">
                      Ler aprofundamento <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {chapter.kind === 'deep-dive' && volumeCore ? (
            <button
              type="button"
              onClick={() => onSelectChapter(volumeCore.id)}
              className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-xl border border-stone-200/90 bg-[var(--bg-surface)] hover:border-stone-400 dark:border-white/[0.1] dark:hover:border-white/25"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Essencial ({volumeCore.code})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onToggleCompleted(chapter.id)}
              className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-xl border transition-colors ${
                isCompleted
                  ? 'bg-emerald-700/10 border-emerald-700/30 text-emerald-800 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300'
                  : 'border-stone-200/90 bg-[var(--bg-surface)] hover:border-stone-400 dark:border-white/[0.1] dark:hover:border-white/25'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Capítulo concluído' : 'Concluir capítulo'}
            </button>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {nextDeepDiveInVolume && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextDeepDiveInVolume.id)}
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-xl border border-stone-200/90 bg-[var(--bg-surface)] hover:border-amber-700/50 dark:border-white/[0.1] dark:hover:border-amber-500/50"
              >
                Próximo ({nextDeepDiveInVolume.code})
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {nextVolumeCore && (
              <button
                type="button"
                onClick={() => {
                  if (!isCompleted) onToggleCompleted(chapter.id);
                  onSelectChapter(nextVolumeCore.id);
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
              >
                Próximo Volume ({nextVolumeCore.code} — {nextVolumeCore.title})
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </footer>
    </article>
  );
}
