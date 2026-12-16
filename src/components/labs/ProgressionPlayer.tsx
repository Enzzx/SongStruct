import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';
import { guitarSynth, type StrumMode } from '../../audio/GuitarSynth';
import { ProgressionScheduler } from '../../audio/ProgressionScheduler';
import type { ProgressionData } from '../../types/curriculum';
import { RichText } from '../reader/RichText';
import { ChordXRay } from './ChordXRay';

interface ProgressionPlayerProps {
  title?: string;
  progressions: ProgressionData[];
}

export function ProgressionPlayer({
  title = 'Laboratório Harmônico • Progressão Tocável',
  progressions
}: ProgressionPlayerProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeChordIdx, setActiveChordIdx] = useState<number | null>(null);
  const [isLooping, setIsLooping] = useState(false);
  const [playMode, setPlayMode] = useState<StrumMode>('strum-down');
  const [bpm, setBpm] = useState(() => progressions[0]?.bpm ?? 84);
  const [showXRay, setShowXRay] = useState(false);

  const prog = progressions[selectedIdx] ?? progressions[0];
  const schedulerRef = useRef<ProgressionScheduler | null>(null);

  const stopLoop = useCallback(() => {
    schedulerRef.current?.stop();
    setIsLooping(false);
    setActiveChordIdx(null);
  }, []);

  useEffect(() => {
    return () => {
      schedulerRef.current?.stop();
    };
  }, []);

  if (!prog) return null;

  const handleSelectProgression = (idx: number) => {
    stopLoop();
    setSelectedIdx(idx);
    const target = progressions[idx];
    if (target) {
      setBpm(target.bpm);
    }
  };

  const handlePlaySingleChord = (idx: number) => {
    const chord = prog.chords[idx];
    if (!chord) return;
    setActiveChordIdx(idx);
    guitarSynth.playChord(
      chord.midiNotes,
      playMode,
      playMode === 'arpeggio' ? 140 : 30,
      2.0
    );
  };

  const toggleLoop = () => {
    if (isLooping) {
      stopLoop();
      return;
    }

    const scheduler = new ProgressionScheduler({
      chords: prog.chords,
      bpm,
      timeSignature: prog.timeSignature,
      mode: playMode,
      onChordChange: (idx) => setActiveChordIdx(idx)
    });
    schedulerRef.current = scheduler;
    setIsLooping(true);
    scheduler.start();
  };

  const handleBpmChange = (nextBpm: number) => {
    setBpm(nextBpm);
    schedulerRef.current?.setBpm(nextBpm);
  };

  const handleModeChange = (nextMode: StrumMode) => {
    setPlayMode(nextMode);
    schedulerRef.current?.setMode(nextMode);
  };

  const diagramsInProg = prog.chords
    .map((c) => c.chordDiagram)
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <section className="my-6 rounded-xl border p-4 sm:p-5 space-y-4 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {title}
          </span>
          <h3 className="font-serif text-xl font-bold mt-0.5">{prog.name}</h3>
          <div className="flex flex-wrap items-center gap-2 mt-1 text-xs font-mono text-stone-500 dark:text-stone-400">
            {prog.subtitle && <span>{prog.subtitle}</span>}
            {prog.subtitle && prog.romanNumerals && <span>·</span>}
            {prog.romanNumerals && (
              <span className="font-medium text-amber-800 dark:text-amber-400">
                {prog.romanNumerals}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {progressions.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              {progressions.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProgression(idx)}
                  className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-colors ${
                    selectedIdx === idx
                      ? 'bg-amber-700 border-amber-700 text-white'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100 dark:border-[#3A342E] dark:bg-[#26221E] dark:hover:bg-[#332D27]'
                  }`}
                >
                  {idx + 1}. {p.subtitle ?? p.name}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={toggleLoop}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg text-white transition-colors ${
              isLooping
                ? 'bg-red-700 hover:bg-red-800'
                : 'bg-emerald-800 hover:bg-emerald-900 dark:bg-emerald-700 dark:hover:bg-emerald-600'
            }`}
          >
            {isLooping ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            {isLooping ? 'Parar Loop' : 'Tocar em Loop'}
          </button>
        </div>
      </div>

      {/* Controles de execução */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
        <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
          {(
            [
              { id: 'strum-down', label: 'Rasgueio ↓' },
              { id: 'arpeggio', label: 'Arpejo' }
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModeChange(m.id)}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                playMode === m.id
                  ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="opacity-65 font-mono">Andamento:</span>
          <input
            type="range"
            min={50}
            max={140}
            value={bpm}
            onChange={(e) => handleBpmChange(Number(e.target.value))}
            aria-label="BPM da progressão"
            className="w-28 accent-amber-700 cursor-pointer"
          />
          <span className="font-mono font-bold w-16">{bpm} BPM</span>
        </div>
      </div>

      {/* Grade de acordes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {prog.chords.map((chord, idx) => {
          const active = activeChordIdx === idx;
          return (
            <button
              key={`${chord.label}-${idx}`}
              type="button"
              onClick={() => handlePlaySingleChord(idx)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                active
                  ? 'bg-amber-50 border-amber-600 scale-[1.02] shadow-sm dark:bg-amber-600/20 dark:border-amber-500'
                  : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/50 dark:bg-[#26221E] dark:border-[#3A342E] dark:hover:border-amber-500/50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xl font-bold text-amber-700 dark:text-amber-400">
                  {chord.label}
                </span>
                <Volume2 className={`w-4 h-4 ${active ? 'text-amber-600' : 'opacity-50'}`} />
              </div>
              {chord.functionLabel && (
                <div className="text-xs font-semibold mb-1">{chord.functionLabel}</div>
              )}
              {chord.description && (
                <p className="text-xs opacity-75 leading-snug">{chord.description}</p>
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        {prog.grooveNote && (
          <div className="p-3 rounded-xl text-xs sm:text-sm leading-relaxed border bg-[#FAF8F5] border-stone-200 text-stone-700 dark:bg-[#24201C] dark:border-[#332D27] dark:text-stone-300">
            <strong className="text-emerald-800 dark:text-emerald-400">Mão Direita / Levada: </strong>
            <RichText text={prog.grooveNote} />
          </div>
        )}
        <div className="p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed bg-[#F4EFE6] text-stone-700 dark:bg-[#181512] dark:text-stone-300">
          <strong className="text-amber-800 dark:text-amber-400">Análise Harmônica: </strong>
          <RichText text={prog.analysis} />
        </div>
      </div>

      {diagramsInProg.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowXRay((v) => !v)}
            className="text-xs font-semibold underline text-amber-800 dark:text-amber-400"
          >
            {showXRay ? 'Ocultar Raio-X dos voicings' : 'Abrir Raio-X dos voicings desta progressão'}
          </button>
          {showXRay && (
            <ChordXRay title="Voicings da Progressão" chords={diagramsInProg} />
          )}
        </div>
      )}
    </section>
  );
}
