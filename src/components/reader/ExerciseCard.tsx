import { useState } from 'react';
import { Activity, CheckCircle2, Circle } from 'lucide-react';
import { CHAPTER_BY_ID } from '../../data/volumes';
import type { CrossReferenceExercise } from '../../types/curriculum';
import { MetronomeWidget } from '../labs/MetronomeWidget';
import { RichText } from './RichText';

interface ExerciseCardProps {
  exercise: CrossReferenceExercise;
  isChecklistDone: (exerciseId: string, itemIndex: number) => boolean;
  onToggleChecklist: (exerciseId: string, itemIndex: number) => void;
  getExerciseCompletion: (
    exerciseId: string,
    totalItems: number
  ) => { done: number; total: number; isComplete: boolean };
  onSelectChapter?: (chapterId: string) => void;
  onSelectDossier?: (dossierId: string) => void;
  onOpenDictionary?: (termId: string) => void;
  showInlineMetronome?: boolean;
}

const DIFFICULTY_LABELS: Record<CrossReferenceExercise['difficulty'], string> = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado'
};

export function ExerciseCard({
  exercise,
  isChecklistDone,
  onToggleChecklist,
  getExerciseCompletion,
  onSelectChapter,
  onSelectDossier,
  onOpenDictionary
}: ExerciseCardProps) {
  const [metronomeOpen, setMetronomeOpen] = useState(false);
  const completion = getExerciseCompletion(exercise.id, exercise.practiceChecklist.length);
  const defaultBpm = Math.round((exercise.bpmRange[0] + exercise.bpmRange[1]) / 2);
  const timeSigText =
    exercise.timeSignature.label ??
    `${exercise.timeSignature.numerator}/${exercise.timeSignature.denominator}`;

  return (
    <div className="my-5 rounded-xl border p-5 space-y-4 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span>
              {DIFFICULTY_LABELS[exercise.difficulty]} · {exercise.bpmRange[0]}–{exercise.bpmRange[1]} BPM ·{' '}
              {timeSigText}
            </span>
            {exercise.sourceDossierId && onSelectDossier && (
              <>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => onSelectDossier(exercise.sourceDossierId!)}
                  className="text-amber-800 hover:underline dark:text-amber-400"
                >
                  Dossiê
                </button>
              </>
            )}
          </div>
          <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
            {exercise.title}
          </h3>
        </div>

        <div
          className={`font-mono text-xs px-2.5 py-1 rounded-md ${
            completion.isComplete
              ? 'bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          {completion.done}/{completion.total}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 max-w-[66ch]">
        <RichText text={exercise.description} onOpenDictionary={onOpenDictionary} />
      </p>

      {exercise.linkedChapterIds.length > 0 && onSelectChapter && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-stone-500 dark:text-stone-400 mr-1">Conexões:</span>
          {exercise.linkedChapterIds.map((chId) => {
            const linkedChapter = CHAPTER_BY_ID[chId];
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onSelectChapter(chId)}
                className="font-mono px-2 py-0.5 rounded-md border border-stone-200/80 text-stone-600 hover:border-amber-700/50 hover:text-stone-900 dark:border-white/[0.08] dark:text-stone-300 dark:hover:border-amber-500/50 transition-colors"
              >
                {linkedChapter ? `${linkedChapter.code} · ${linkedChapter.title}` : chId}
              </button>
            );
          })}
        </div>
      )}

      {exercise.tabSnippet && exercise.tabSnippet.length > 0 && (
        <pre className="font-mono text-xs sm:text-sm p-4 rounded-lg overflow-x-auto border bg-stone-900 text-amber-300 border-stone-800 dark:bg-[#13110F] dark:border-white/[0.08]">
          {exercise.tabSnippet.join('\n')}
        </pre>
      )}

      {/* Checklist interativo persistente */}
      <div className="space-y-1.5 pt-1">
        <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
          Checklist de Prática
        </div>
        <ul className="divide-y divide-stone-200/60 dark:divide-white/[0.06]">
          {exercise.practiceChecklist.map((item, idx) => {
            const done = isChecklistDone(exercise.id, idx);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => onToggleChecklist(exercise.id, idx)}
                  className="w-full flex items-start gap-2.5 py-2 px-2 rounded-lg text-left text-sm transition-colors hover:bg-stone-900/[0.03] dark:hover:bg-white/[0.04]"
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="w-4 h-4 mt-0.5 shrink-0 text-stone-400 dark:text-stone-500" />
                  )}
                  <span
                    className={
                      done
                        ? 'line-through text-stone-500 dark:text-stone-400'
                        : 'text-stone-800 dark:text-stone-200'
                    }
                  >
                    {item}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Metrônomo sob demanda */}
      <div className="pt-3 border-t border-stone-200/70 dark:border-white/[0.07]">
        {!metronomeOpen ? (
          <button
            type="button"
            onClick={() => setMetronomeOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg border border-stone-200/90 text-stone-700 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300 dark:hover:border-white/25 transition-colors"
          >
            <Activity className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
            Abrir metrônomo ({defaultBpm} BPM · {exercise.timeSignature.numerator}/
            {exercise.timeSignature.denominator})
          </button>
        ) : (
          <div className="space-y-2">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setMetronomeOpen(false)}
                className="text-xs text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
              >
                Recolher metrônomo
              </button>
            </div>
            <MetronomeWidget
              defaultBpm={defaultBpm}
              initialTimeSignature={exercise.timeSignature}
              title={`Metrônomo (${exercise.timeSignature.numerator}/${exercise.timeSignature.denominator})`}
              compact
            />
          </div>
        )}
      </div>
    </div>
  );
}
