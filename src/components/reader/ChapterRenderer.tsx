import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { CATEGORY_LABELS } from '../../data/glossary';
import type { EarTrainingCompletion } from '../../hooks/useLocalProgress';
import type { Chapter } from '../../types/curriculum';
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
  chapter: Chapter;
  isCompleted: boolean;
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
  return (
    <article className="space-y-6">
      <header className="pb-6 border-b border-stone-300/60 dark:border-[#332D27]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <span>{chapter.partTitle}</span>
            <span>•</span>
            <span>Capítulo {chapter.number}</span>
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
              {isCompleted ? 'Capítulo concluído' : 'Marcar como concluído'}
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
              <section key={index} className="space-y-3 pt-4 border-t border-stone-300/50 dark:border-[#332D27]">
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
    </article>
  );
}
