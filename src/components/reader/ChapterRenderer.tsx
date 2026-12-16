import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Compass, Lightbulb, Sparkles } from 'lucide-react';
import { getDossierExercisesForChapter } from '../../data/dossiers';
import { CATEGORY_LABELS } from '../../data/glossary';
import { getNextVolumeCoreChapter, getVolumeForChapter } from '../../data/volumes';
import type { EarTrainingCompletion } from '../../hooks/useLocalProgress';
import type { VolumeChapter } from '../../types/curriculum';
import { ChordXRay } from '../labs/ChordXRay';
import { CircleOfFifthsWidget } from '../labs/CircleOfFifthsWidget';
import { EarTrainingWidget } from '../labs/EarTrainingWidget';
import { InteractiveFretboard } from '../labs/InteractiveFretboard';
import { IntervalComparator } from '../labs/IntervalComparator';
import { MetronomeWidget } from '../labs/MetronomeWidget';
import { ProgressionPlayer } from '../labs/ProgressionPlayer';
import { DeepDiveBox } from './DeepDiveBox';
import { ExerciseCard } from './ExerciseCard';
import { RichText } from './RichText';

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
  onOpenDictionary
}: ChapterRendererProps) {
  const volume = getVolumeForChapter(chapter.id);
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
    <article className="space-y-6">
      <header className="pb-6 border-b border-stone-300/60 dark:border-[#332D27]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
            {volume && <span>{volume.partTitle}</span>}
            {volume && <span>•</span>}
            <span>
              Vol. {volume?.number ?? ''} • Capítulo {chapter.code}
            </span>
            <span
              className={`px-2 py-0.5 rounded font-semibold ${
                chapter.kind === 'deep-dive'
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'bg-emerald-700/15 text-emerald-800 dark:text-emerald-300'
              }`}
            >
              {chapter.kind === 'deep-dive' ? 'Aprofundamento Técnico' : 'Capítulo Essencial'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg bg-[#F4EFE6] text-stone-700 dark:bg-[#221E1A] dark:text-stone-300">
              <Clock className="w-3.5 h-3.5" />
              {chapter.estimatedStudyDays}
            </span>
            <button
              type="button"
              onClick={() => onToggleCompleted(chapter.id)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg border transition-colors ${
                isCompleted
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'border-stone-300 hover:border-emerald-700 text-stone-700 dark:border-[#3A342E] dark:text-stone-300 dark:hover:border-emerald-500'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? 'Concluído' : 'Marcar como concluído'}
            </button>
          </div>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {chapter.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-300 mb-3">
          {chapter.subtitle}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {chapter.categories.map((cat) => (
            <span
              key={cat}
              className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-200/70 text-stone-700 dark:bg-[#26221E] dark:text-stone-300"
            >
              {CATEGORY_LABELS[cat]}
            </span>
          ))}
        </div>
      </header>

      {/* Cartão Editorial Sóbrio: Por que aprender isso? + Onde e quando usar */}
      <section className="rounded-2xl border p-5 space-y-4 bg-[#F4EFE6]/70 border-[#E5DCCD] dark:bg-[#1A1714] dark:border-[#332D27]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-amber-800 dark:text-amber-400">
            <Lightbulb className="w-4 h-4" />
            <span>Por que aprender isso?</span>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
            {chapter.whyItMatters}
          </p>
        </div>

        {chapter.whenToUse.length > 0 && (
          <div className="pt-3 border-t border-[#E5DCCD] dark:border-[#332D27] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-400">
              <Compass className="w-4 h-4" />
              <span>Onde e quando usar</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {chapter.whenToUse.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border bg-white/80 border-[#E5DCCD] dark:bg-[#211D19] dark:border-[#342E28]"
                >
                  <div className="font-semibold text-xs sm:text-sm mb-1">{item.context}</div>
                  <p className="text-xs leading-relaxed opacity-85">{item.example}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Blocos do capítulo */}
      {chapter.blocks.map((block, index) => {
        switch (block.type) {
          case 'prose':
            return (
              <section key={index} className="space-y-4 leading-relaxed text-[16px]">
                {block.heading && (
                  <h2 className="font-serif text-2xl font-bold pt-2">{block.heading}</h2>
                )}
                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>
                    <RichText text={p} onOpenDictionary={onOpenDictionary} />
                  </p>
                ))}
              </section>
            );

          case 'callout':
            return (
              <section
                key={index}
                className="space-y-3 pt-4 border-t border-stone-300/50 dark:border-[#332D27]"
              >
                {block.label && (
                  <span className="block text-xs uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-400">
                    {block.label}
                  </span>
                )}
                <div className="p-4 sm:p-5 rounded-xl border text-sm leading-relaxed space-y-2.5 bg-[#F4EFE6] border-[#E5DCCD] dark:bg-[#1D1A17] dark:border-[#332D27]">
                  <p className="font-semibold text-base font-serif">{block.title}</p>
                  <ul className="list-disc pl-5 space-y-1.5 opacity-95">
                    {block.items.map((item, iIdx) => (
                      <li key={iIdx}>
                        <RichText text={item} onOpenDictionary={onOpenDictionary} />
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );

          case 'practical-context':
            return (
              <section
                key={index}
                className="my-5 p-4 sm:p-5 rounded-2xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#1A1714] dark:border-[#332D27] space-y-3"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-400">
                    {block.label ?? 'Aplicação Real'}
                  </span>
                  <h3 className="font-serif text-lg font-bold">{block.title}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {block.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="p-3 rounded-xl border bg-white border-stone-200 dark:bg-[#211D19] dark:border-[#332D27]"
                    >
                      <div className="font-semibold text-xs sm:text-sm mb-1">{item.context}</div>
                      <p className="text-xs leading-relaxed opacity-85">{item.example}</p>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'deep-dive':
            return (
              <DeepDiveBox
                key={index}
                title={block.title}
                paragraphs={block.paragraphs}
                formula={block.formula}
                onOpenDictionary={onOpenDictionary}
              />
            );

          case 'interval-comparator':
            return (
              <IntervalComparator
                key={index}
                title={block.title}
                items={block.items}
              />
            );

          case 'fretboard':
            return <InteractiveFretboard key={index} preset={block.preset} />;

          case 'chord-xray':
            return (
              <ChordXRay
                key={index}
                title={block.title}
                chords={block.chords}
              />
            );

          case 'metronome':
            return (
              <MetronomeWidget
                key={index}
                title={block.title}
                defaultBpm={block.defaultBpm}
                initialTimeSignature={block.timeSignature}
                compact={block.compact}
              />
            );

          case 'progression':
            return (
              <ProgressionPlayer
                key={index}
                title={block.title}
                progressions={block.progressions}
              />
            );

          case 'ear-training':
            return (
              <EarTrainingWidget
                key={block.preset.id}
                preset={block.preset}
                savedProgress={getEarTrainingProgress?.(block.preset.id)}
                onCompleteRound={onCompleteEarTraining}
              />
            );

          case 'circle-of-fifths':
            return (
              <CircleOfFifthsWidget
                key={index}
                preset={block.preset}
              />
            );

          case 'exercise':
            if (!block.exercise) return null;
            return (
              <ExerciseCard
                key={block.exerciseId}
                exercise={block.exercise}
                isChecklistDone={isChecklistDone}
                onToggleChecklist={onToggleChecklist}
                getExerciseCompletion={getExerciseCompletion}
                onSelectChapter={onSelectChapter}
                onSelectDossier={onSelectDossier}
                onOpenDictionary={onOpenDictionary}
              />
            );

          case 'linked-dossier-challenge':
            return (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-xl border flex flex-wrap items-center justify-between gap-3 bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-800/40"
              >
                <div className="text-sm max-w-xl">
                  <span className="font-bold block mb-0.5">{block.title}</span>
                  <span className="opacity-85">{block.description}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDossier(block.dossierId)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 text-white transition-colors"
                >
                  {block.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
        }
      })}

      {/* Desafios Aplicados vindos dos Dossiês de Gênero */}
      {linkedDossierChallenges.length > 0 && (
        <section className="pt-6 border-t border-stone-300/60 dark:border-[#332D27] space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-amber-800 dark:text-amber-400">
                <Compass className="w-4 h-4" />
                <span>Desafios Aplicados (Dossiês de Gênero)</span>
              </div>
              <p className="text-xs sm:text-sm opacity-75 mt-0.5">
                Exercícios reais dos dossiês que aplicam diretamente os conceitos deste capítulo.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {linkedDossierChallenges.map(({ dossierId, dossierName, exercise }) => (
              <div key={`${dossierId}-${exercise.id}`} className="space-y-1">
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectDossier(dossierId)}
                    className="text-[11px] font-mono text-amber-800 hover:underline dark:text-amber-400"
                  >
                    Origem: Dossiê {dossierName} →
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

      {/* Navegação de Rodapé Inteligente */}
      <footer className="pt-8 mt-8 border-t border-stone-300/60 dark:border-[#332D27] space-y-5">
        {chapter.kind === 'core' && volumeDeepDives.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-amber-800 dark:text-amber-400">
              <Sparkles className="w-4 h-4" />
              <span>Aprofundamentos Opcionais deste Volume (Vol. {volume?.number})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {volumeDeepDives.map((dd) => {
                const ddDone = isChapterDoneFn(dd.id);
                return (
                  <button
                    key={dd.id}
                    type="button"
                    onClick={() => onSelectChapter(dd.id)}
                    className="p-4 rounded-xl border text-left transition-colors bg-white border-stone-200 hover:border-amber-600 dark:bg-[#1E1B18] dark:border-[#332D27] dark:hover:border-amber-500 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                          {dd.code} • Aprofundamento
                        </span>
                        {ddDone && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                      <div className="font-serif font-bold text-base">{dd.title}</div>
                      <p className="text-xs opacity-75 mt-1 line-clamp-2">{dd.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-400">
                      Explorar aprofundamento <ArrowRight className="w-3.5 h-3.5" />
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
              className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 dark:border-[#3A342E] dark:bg-[#1E1B18] dark:hover:bg-[#26221E]"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Essencial ({volumeCore.code})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onToggleCompleted(chapter.id)}
              className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border transition-colors ${
                isCompleted
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'border-stone-300 bg-white hover:border-emerald-700 dark:border-[#3A342E] dark:bg-[#1E1B18]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Capítulo concluído' : 'Concluir capítulo atual'}
            </button>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {nextDeepDiveInVolume && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextDeepDiveInVolume.id)}
                className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border border-amber-700/40 bg-amber-50 hover:bg-amber-100 text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/30 dark:hover:bg-amber-950/50 dark:text-amber-300"
              >
                Próximo Aprofundamento ({nextDeepDiveInVolume.code})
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
                className="inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
              >
                Avançar para o próximo Volume ({nextVolumeCore.code} — {nextVolumeCore.title})
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </footer>
    </article>
  );
}
