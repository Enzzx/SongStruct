import { useState } from 'react';
import { Activity, CheckCircle2, Circle, Compass } from 'lucide-react';
import { CHAPTER_OUTLINE_BY_ID } from '../../data/bookOutline';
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

const DIFFICULTY_STYLES: Record<CrossReferenceExercise['difficulty'], string> = {
  iniciante: 'bg-emerald-700/15 text-emerald-800 dark:text-emerald-300',
  intermediario: 'bg-amber-700/15 text-amber-800 dark:text-amber-300',
  avancado: 'bg-rose-700/15 text-rose-800 dark:text-rose-300'
};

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
  onOpenDictionary,
  showInlineMetronome = true
}: ExerciseCardProps) {
  const [metronomeOpen, setMetronomeOpen] = useState(showInlineMetronome);
  const completion = getExerciseCompletion(exercise.id, exercise.practiceChecklist.length);
  const defaultBpm = Math.round((exercise.bpmRange[0] + exercise.bpmRange[1]) / 2);

  return (
    <div className="my-5 rounded-2xl border p-4 sm:p-5 space-y-4 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-[11px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${DIFFICULTY_STYLES[exercise.difficulty]}`}
            >
              {DIFFICULTY_LABELS[exercise.difficulty]}
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 dark:bg-[#26221E] dark:text-stone-300">
              {exercise.bpmRange[0]}–{exercise.bpmRange[1]} BPM •{' '}
              {exercise.timeSignature.label ??
                `${exercise.timeSignature.numerator}/${exercise.timeSignature.denominator}`}
            </span>
            {exercise.sourceDossierId && onSelectDossier && (
              <button
                type="button"
                onClick={() => onSelectDossier(exercise.sourceDossierId!)}
                className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:text-amber-300"
              >
                <Compass className="w-3 h-3" />
                Desafio Aplicado (Dossiê)
              </button>
            )}
          </div>
          <h3 className="font-serif text-xl font-bold">{exercise.title}</h3>
        </div>

        <div className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#F4EFE6] text-stone-700 dark:bg-[#26221E] dark:text-stone-300">
          {completion.done}/{completion.total} concluídos
        </div>
      </div>

      <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
        <RichText text={exercise.description} onOpenDictionary={onOpenDictionary} />
      </p>

      {exercise.linkedChapterIds.length > 0 && onSelectChapter && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] uppercase tracking-wider opacity-60 font-semibold mr-1">
            Conexões:
          </span>
          {exercise.linkedChapterIds.map((chId) => {
            const outline = CHAPTER_OUTLINE_BY_ID[chId];
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onSelectChapter(chId)}
                className="text-xs font-mono px-2 py-0.5 rounded-md border border-stone-200 bg-[#FAF8F5] hover:border-amber-700 text-stone-700 dark:border-[#3A342E] dark:bg-[#24201C] dark:hover:border-amber-500 dark:text-stone-300 transition-colors"
              >
                {outline ? `Cap. ${outline.number} • ${outline.title}` : chId}
              </button>
            );
          })}
        </div>
      )}

      {exercise.tabSnippet && exercise.tabSnippet.length > 0 && (
        <pre className="font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto border bg-stone-900 text-amber-300 border-stone-800 dark:bg-[#141210] dark:border-[#332D27]">
          {exercise.tabSnippet.join('\n')}
        </pre>
      )}

      {/* Checklist interativo persistente */}
      <div className="space-y-2 pt-1">
        <div className="text-xs uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-400">
          Checklist de Prática
        </div>
        <ul className="space-y-2">
          {exercise.practiceChecklist.map((item, idx) => {
            const done = isChecklistDone(exercise.id, idx);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => onToggleChecklist(exercise.id, idx)}
                  className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left text-sm transition-colors ${
                    done
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800/50 dark:text-emerald-200'
                      : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/40 dark:bg-[#24201C] dark:border-[#332D27] dark:hover:border-amber-500/40'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                  ) : (
                    <Circle className="w-4 h-4 mt-0.5 shrink-0 opacity-45" />
                  )}
                  <span className={done ? 'line-through opacity-80' : ''}>{item}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Metrônomo acoplado */}
      <div className="pt-2 border-t border-stone-200 dark:border-[#332D27]">
        {!metronomeOpen ? (
          <button
            type="button"
            onClick={() => setMetronomeOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg bg-[#F4EFE6] hover:bg-[#EAE1D3] text-stone-800 dark:bg-[#26221E] dark:hover:bg-[#322D27] dark:text-stone-200"
          >
            <Activity className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
            Abrir metrônomo do exercício ({defaultBpm} BPM •{' '}
            {exercise.timeSignature.numerator}/{exercise.timeSignature.denominator})
          </button>
        ) : (
          <MetronomeWidget
            defaultBpm={defaultBpm}
            initialTimeSignature={exercise.timeSignature}
            title={`Metrônomo do Exercício (${exercise.timeSignature.numerator}/${exercise.timeSignature.denominator})`}
            compact
          />
        )}
      </div>
    </div>
  );
}
