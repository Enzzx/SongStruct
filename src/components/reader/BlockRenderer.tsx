import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { CHAPTER_BY_ID } from '../../data/volumes';
import type { EarTrainingCompletion } from '../../hooks/useLocalProgress';
import type { DossierAudioConcept, DossierBlock } from '../../types/curriculum';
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

export function slugifySectionTitle(title: string, fallbackIndex: number): string {
  const base = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base ? `ato-${base}` : `ato-${fallbackIndex + 1}`;
}

interface BlockRendererProps {
  blocks: DossierBlock[];
  serifProse?: boolean;
  isChecklistDone: (exerciseId: string, itemIndex: number) => boolean;
  onToggleChecklist: (exerciseId: string, itemIndex: number) => void;
  getExerciseCompletion: (
    exerciseId: string,
    totalItems: number
  ) => { done: number; total: number; isComplete: boolean };
  getEarTrainingProgress?: (presetId: string) => EarTrainingCompletion | undefined;
  onCompleteEarTraining?: (presetId: string, score: number, totalQuestions: number) => void;
  onSelectChapter: (chapterId: string) => void;
  onSelectDossier?: (dossierId: string) => void;
  onOpenDictionary: (termId: string) => void;
}

export function BlockRenderer({
  blocks,
  serifProse = false,
  isChecklistDone,
  onToggleChecklist,
  getExerciseCompletion,
  getEarTrainingProgress,
  onCompleteEarTraining,
  onSelectChapter,
  onSelectDossier,
  onOpenDictionary
}: BlockRendererProps) {
  const [activeCueKey, setActiveCueKey] = useState<string | null>(null);
  const [activeCueChordIdx, setActiveCueChordIdx] = useState<number | null>(null);
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  const clearAudioTimers = () => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current.clear();
  };

  useEffect(() => {
    return () => clearAudioTimers();
  }, []);

  const playListeningConcept = (cueKey: string, concept: DossierAudioConcept) => {
    clearAudioTimers();
    setActiveCueKey(cueKey);

    const stepMs = Math.max(550, Math.round((60000 / Math.max(40, concept.bpm)) * 2));
    concept.midiChords.forEach((chord, idx) => {
      const t = setTimeout(() => {
        timersRef.current.delete(t);
        setActiveCueChordIdx(idx);
        guitarSynth.playChord(chord.midiNotes, 'strum-down', 28, 1.7);
      }, idx * stepMs);
      timersRef.current.add(t);
    });

    const endTimer = setTimeout(() => {
      timersRef.current.delete(endTimer);
      setActiveCueKey(null);
      setActiveCueChordIdx(null);
    }, concept.midiChords.length * stepMs + 700);
    timersRef.current.add(endTimer);
  };

  let sectionCounter = 0;

  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'section-heading': {
            const anchorId = block.id ?? slugifySectionTitle(block.title, sectionCounter);
            sectionCounter += 1;
            return (
              <header
                key={index}
                id={anchorId}
                className="pt-8 mt-8 scroll-mt-16 border-t border-stone-200/80 dark:border-white/[0.08] first:border-t-0 first:pt-0 first:mt-0 space-y-1.5"
              >
                {block.eraTag && (
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    {block.eraTag}
                  </div>
                )}
                <h2 className="font-serif text-2xl sm:text-[26px] font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  {block.title}
                </h2>
                {block.subtitle && (
                  <p className="max-w-[65ch] text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
                    {block.subtitle}
                  </p>
                )}
              </header>
            );
          }

          case 'prose':
            return (
              <section
                key={index}
                className={`max-w-[65ch] space-y-4 ${
                  serifProse
                    ? 'font-serif text-[17.5px] leading-[1.82]'
                    : 'text-[16px] leading-[1.75]'
                } text-stone-800 dark:text-stone-200`}
              >
                {block.heading && (
                  <h2 className="font-serif text-2xl font-bold pt-2 text-stone-900 dark:text-stone-100">
                    {block.heading}
                  </h2>
                )}
                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>
                    <RichText text={p} onOpenDictionary={onOpenDictionary} />
                  </p>
                ))}
              </section>
            );

          case 'listening-cue': {
            const cueKey = `${block.artist}-${block.track}-${index}`;
            const isPlayingThis = activeCueKey === cueKey;
            const linkedChapter = block.linkedChapterId
              ? CHAPTER_BY_ID[block.linkedChapterId]
              : undefined;

            return (
              <aside
                key={index}
                className="max-w-[68ch] rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Audição Guiada · {block.artist} ({block.year})
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                      {block.track}
                    </h3>
                  </div>

                  {block.keyAndMeter && (
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-stone-200/70 dark:border-white/[0.07] text-stone-700 dark:text-stone-300">
                      {block.keyAndMeter}
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  <RichText text={block.whatToNotice} onOpenDictionary={onOpenDictionary} />
                </p>

                {(block.audioConcept || linkedChapter) && (
                  <div className="pt-2.5 border-t border-stone-200/70 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                    {block.audioConcept ? (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => playListeningConcept(cueKey, block.audioConcept!)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          {block.audioConcept.label}
                        </button>
                        <div className="flex flex-wrap items-center gap-1">
                          {block.audioConcept.midiChords.map((mc, cIdx) => (
                            <span
                              key={`${mc.label}-${cIdx}`}
                              className={`font-mono text-xs px-2 py-0.5 rounded border transition-colors ${
                                isPlayingThis && activeCueChordIdx === cIdx
                                  ? 'bg-amber-600 border-amber-500 text-white font-bold'
                                  : 'bg-[var(--bg-elevated)] border-stone-200/80 dark:border-white/[0.08] text-stone-700 dark:text-stone-300'
                              }`}
                            >
                              {mc.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <span />
                    )}

                    {linkedChapter && (
                      <button
                        type="button"
                        onClick={() => onSelectChapter(linkedChapter.id)}
                        className="text-xs font-mono text-amber-800 hover:underline dark:text-amber-400"
                      >
                        Estudar conceito: {linkedChapter.code} →
                      </button>
                    )}
                  </div>
                )}
              </aside>
            );
          }

          case 'contrast-callout': {
            const linkedChapter = block.linkedChapterId
              ? CHAPTER_BY_ID[block.linkedChapterId]
              : undefined;

            return (
              <aside
                key={index}
                className="max-w-[66ch] border-l-2 border-amber-700/60 dark:border-amber-500/60 bg-[var(--bg-callout)]/80 rounded-r-xl px-5 py-4 space-y-2"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  O que diferencia · vs. {block.vsGenre}
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">
                  {block.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  <RichText text={block.explanation} onOpenDictionary={onOpenDictionary} />
                </p>
                {linkedChapter && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(linkedChapter.id)}
                      className="text-xs font-mono text-amber-800 hover:underline dark:text-amber-400"
                    >
                      Aprofundar no {linkedChapter.code} · {linkedChapter.title} →
                    </button>
                  </div>
                )}
              </aside>
            );
          }

          case 'callout':
            return (
              <section
                key={index}
                className="max-w-[66ch] border-l-2 border-amber-700/50 dark:border-amber-500/50 pl-5 py-1 space-y-2"
              >
                {block.label && (
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {block.label}
                  </span>
                )}
                <p className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                  {block.title}
                </p>
                <ul className="list-disc pl-4 space-y-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx}>
                      <RichText text={item} onOpenDictionary={onOpenDictionary} />
                    </li>
                  ))}
                </ul>
              </section>
            );

          case 'practical-context':
            return (
              <section
                key={index}
                className="rounded-xl border border-stone-200/80 bg-white/70 dark:bg-[#1B1815] dark:border-white/[0.08] p-5 space-y-3"
              >
                <div className="space-y-0.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    {block.label ?? 'Aplicação Real'}
                  </span>
                  <h3 className="font-serif text-lg font-bold">{block.title}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
                  {block.items.map((item, iIdx) => (
                    <div key={iIdx} className="space-y-0.5">
                      <div className="font-medium text-sm text-stone-900 dark:text-stone-100">
                        {item.context}
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
                        {item.example}
                      </p>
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
                className="p-4 sm:p-5 rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3"
              >
                <div className="text-sm max-w-xl space-y-0.5">
                  <span className="font-semibold block text-stone-900 dark:text-stone-100">
                    {block.title}
                  </span>
                  <span className="text-stone-600 dark:text-stone-400">
                    {block.description}
                  </span>
                </div>
                {onSelectDossier && (
                  <button
                    type="button"
                    onClick={() => onSelectDossier(block.dossierId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
                  >
                    {block.ctaLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
        }
      })}
    </>
  );
}
