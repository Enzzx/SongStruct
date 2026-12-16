import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, SlidersHorizontal, Volume2, XCircle } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { getIntervalLabel, getNoteInfo, noteNameToPitchClass } from '../../audio/musicTheory';
import { TUNING_LIST, TUNINGS } from '../../data/tunings';
import type { FretboardPreset, FretboardQuizChallenge, GuitarStringSpec } from '../../types/curriculum';

interface FretboardFilterPreset {
  label: string;
  root: number;
  positions?: Array<{ s: number; f: number }>;
}

const FILTER_PRESETS: Record<string, FretboardFilterPreset> = {
  free: { label: 'Explorar Livre', root: 0 },
  open: { label: 'Cordas Soltas', root: 4 },
  naturals: { label: 'Notas Naturais', root: 0 },
  strings65: { label: 'Mapa Cordas 6 e 5', root: 4 },
  cMajor: { label: 'Escala de Dó Maior', root: 0 },
  emChord: {
    label: 'Acorde Em',
    root: 4,
    positions: [
      { s: 6, f: 0 },
      { s: 5, f: 2 },
      { s: 4, f: 2 },
      { s: 3, f: 0 },
      { s: 2, f: 0 },
      { s: 1, f: 0 }
    ]
  },
  cChord: {
    label: 'Acorde C',
    root: 0,
    positions: [
      { s: 5, f: 3 },
      { s: 4, f: 2 },
      { s: 3, f: 0 },
      { s: 2, f: 1 },
      { s: 1, f: 0 }
    ]
  }
};

const DEFAULT_QUIZ_CHALLENGES: FretboardQuizChallenge[] = [
  {
    id: 'default-g-6',
    prompt: 'Encontre a nota Sol (G) na 6ª corda (Mi grave).',
    targetString: 6,
    targetPitchClass: 7,
    hint: 'Na 6ª corda: Solta = E, casa 1 = F, casa 2 = F♯, casa 3 = G.'
  },
  {
    id: 'default-c-5',
    prompt: 'Clique na nota Dó (C) na 5ª corda (Lá).',
    targetString: 5,
    targetPitchClass: 0,
    hint: 'A 5ª corda solta é Lá (A). Avance 1 tom até Si (casa 2) e 1 semitom até Dó (casa 3).'
  }
];

interface InteractiveFretboardProps {
  preset?: FretboardPreset;
}

export function InteractiveFretboard({ preset }: InteractiveFretboardProps) {
  const quizMode = Boolean(preset?.quizMode);
  const fretCount = Math.min(15, Math.max(12, preset?.frets ?? 12));
  const challenges = preset?.quizChallenges ?? DEFAULT_QUIZ_CHALLENGES;

  const [tuningId, setTuningId] = useState(preset?.tuningId ?? 'standard');
  const [displayMode, setDisplayMode] = useState<'notes' | 'intervals' | 'hz'>(
    preset?.showIntervals ? 'intervals' : 'notes'
  );
  const [useFlats, setUseFlats] = useState(false);
  const hasCustomPreset = Boolean(
    (preset?.highlightNotes && preset.highlightNotes.length > 0) ||
      (preset?.lockedPositions && preset.lockedPositions.length > 0)
  );
  const [activeFilter, setActiveFilter] = useState<string>(
    preset?.initialPresetKey ?? (hasCustomPreset ? 'custom' : 'open')
  );

  const tuning = TUNINGS[tuningId] ?? TUNINGS.standard;
  const firstString = tuning.strings[5];

  const [inspected, setInspected] = useState(() => ({
    stringNum: firstString.number,
    fret: 0,
    ...getNoteInfo(firstString.midi, false)
  }));
  const [activeFlash, setActiveFlash] = useState<string | null>(null);
  const [showOptions, setShowOptions] = useState(false);

  // Estado do Quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const frets = useMemo(() => Array.from({ length: fretCount + 1 }, (_, i) => i), [fretCount]);
  const fretMarkers = useMemo(() => [3, 5, 7, 9, 12, 15].filter((f) => f <= fretCount), [fretCount]);
  const currentChallenge = challenges[quizIndex];

  const customHighlightPitchClasses = useMemo(() => {
    if (!preset?.highlightNotes || preset.highlightNotes.length === 0) return null;
    return new Set(preset.highlightNotes.map(noteNameToPitchClass));
  }, [preset?.highlightNotes]);

  const activeRootPitchClass = useMemo(() => {
    if (preset?.rootNote) return noteNameToPitchClass(preset.rootNote);
    return FILTER_PRESETS[activeFilter]?.root ?? 0;
  }, [preset?.rootNote, activeFilter]);

  const isHighlighted = (stringNum: number, fret: number, pitchClass: number, isNatural: boolean) => {
    if (quizMode) return false;
    if (preset?.lockedPositions && activeFilter === 'custom') {
      return preset.lockedPositions.some((p) => p.string === stringNum && p.fret === fret);
    }
    if (customHighlightPitchClasses && activeFilter === 'custom') {
      return customHighlightPitchClasses.has(pitchClass);
    }
    if (activeFilter === 'free') return false;
    if (activeFilter === 'open') return fret === 0;
    if (activeFilter === 'naturals') return isNatural;
    if (activeFilter === 'strings65') return (stringNum === 6 || stringNum === 5) && isNatural;
    if (activeFilter === 'cMajor') return [0, 2, 4, 5, 7, 9, 11].includes(pitchClass);
    if (activeFilter === 'emChord' || activeFilter === 'cChord') {
      return FILTER_PRESETS[activeFilter].positions?.some((p) => p.s === stringNum && p.f === fret) ?? false;
    }
    return false;
  };

  const validateQuizClick = (stringNum: number, fret: number, pitchClass: number): boolean => {
    if (!currentChallenge) return false;
    if (currentChallenge.targetString !== undefined && currentChallenge.targetString !== stringNum) {
      return false;
    }
    if (currentChallenge.targetFret !== undefined && currentChallenge.targetFret !== fret) {
      return false;
    }
    if (
      currentChallenge.targetPitchClass !== undefined &&
      currentChallenge.targetPitchClass !== pitchClass
    ) {
      return false;
    }
    return true;
  };

  const handleFretClick = (str: GuitarStringSpec, fret: number) => {
    const midi = str.midi + fret;
    const info = getNoteInfo(midi, useFlats);
    guitarSynth.playNote(midi, 1.7);
    setInspected({ stringNum: str.number, fret, ...info });

    const key = `${str.number}-${fret}`;
    setActiveFlash(key);
    setTimeout(() => {
      setActiveFlash((curr) => (curr === key ? null : curr));
    }, 450);

    if (quizMode && currentChallenge) {
      const ok = validateQuizClick(str.number, fret, info.pitchClass);
      if (ok) {
        if (!answeredCurrent) {
          setScore((s) => s + 1);
          setAnsweredCurrent(true);
        }
        setFeedback({
          ok: true,
          message: `Correto! ${info.pt} (${info.fullCipher}) na ${str.number}ª corda, ${
            fret === 0 ? 'solta' : `casa ${fret}`
          }.`
        });
      } else {
        setFeedback({
          ok: false,
          message: `Você tocou ${info.pt} (${info.fullCipher}). Dica: ${currentChallenge.hint}`
        });
      }
    }
  };

  const handlePlaySelection = () => {
    if (activeFilter === 'custom') {
      if (preset?.lockedPositions && preset.lockedPositions.length > 0) {
        const sorted = [...preset.lockedPositions].sort((a, b) => b.string - a.string);
        const midis = sorted
          .map((p) => {
            const str = tuning.strings.find((g) => g.number === p.string);
            return str ? str.midi + p.fret : 0;
          })
          .filter((m) => m > 0);
        guitarSynth.playChord(midis, 'strum-down', 30, 2.2);
        return;
      }
      if (customHighlightPitchClasses) {
        const rootPc = activeRootPitchClass;
        const baseMidi = 48 + rootPc;
        const scaleMidis = Array.from(customHighlightPitchClasses)
          .map((pc) => {
            const dist = (pc - rootPc + 12) % 12;
            return baseMidi + dist;
          })
          .sort((a, b) => a - b);
        scaleMidis.push(baseMidi + 12);
        guitarSynth.playSequence(scaleMidis, 260, 1.1);
        return;
      }
    }

    if (activeFilter === 'emChord' || activeFilter === 'cChord') {
      const positions = [...(FILTER_PRESETS[activeFilter].positions ?? [])].sort((a, b) => b.s - a.s);
      const midis = positions
        .map((p) => {
          const str = tuning.strings.find((g) => g.number === p.s);
          return str ? str.midi + p.f : 0;
        })
        .filter((m) => m > 0);
      guitarSynth.playChord(midis, 'strum-down', 30, 2.2);
      return;
    }

    if (activeFilter === 'cMajor') {
      guitarSynth.playSequence([48, 50, 52, 53, 55, 57, 59, 60], 280, 1.1);
      return;
    }

    const openMidis = [...tuning.strings].reverse().map((s) => s.midi);
    guitarSynth.playChord(openMidis, 'strum-down', 90, 2.2);
  };

  const getCellLabel = (pitchClass: number, cipher: string, freq: number) => {
    if (displayMode === 'hz') return `${Math.round(freq)}`;
    if (displayMode === 'intervals') return getIntervalLabel(pitchClass, activeRootPitchClass);
    return cipher;
  };

  const gridTemplateStyle = {
    gridTemplateColumns: `54px repeat(${fretCount}, minmax(0, 1fr))`
  };

  return (
    <div className="my-6 rounded-xl border p-4 sm:p-5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
      {quizMode ? (
        <div className="mb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-400">
              {preset?.title ?? 'Desafio Prático no Braço'} ({quizIndex + 1}/{challenges.length})
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-600/15 text-amber-800 dark:text-amber-400">
                Pontuação: {score}
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuizIndex(0);
                  setScore(0);
                  setAnsweredCurrent(false);
                  setFeedback(null);
                }}
                title="Reiniciar quiz"
                className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 dark:border-[#3A342E] dark:hover:bg-[#2A2520]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p className="font-serif font-bold text-base sm:text-lg mb-3">
            {currentChallenge?.prompt}
          </p>

          {feedback && (
            <div
              className={`flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl text-sm mb-2 ${
                feedback.ok
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-900 dark:bg-emerald-950/60 dark:border-emerald-700/50 dark:text-emerald-200'
                  : 'bg-red-50 border border-red-200 text-red-900 dark:bg-red-950/50 dark:border-red-800/50 dark:text-red-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {feedback.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
              {feedback.ok && (
                <button
                  type="button"
                  onClick={() => {
                    setFeedback(null);
                    setAnsweredCurrent(false);
                    setQuizIndex((i) => (i + 1) % challenges.length);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white"
                >
                  Próximo <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 mb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">
                {preset?.title ?? `Braço Interativo (6 Cordas × ${fretCount} Trastes)`}
              </h4>
              {tuningId !== 'standard' && (
                <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                  Afinação: {tuning.label}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
                {(
                  [
                    { id: 'notes', label: 'Notas' },
                    { id: 'intervals', label: 'Intervalos' }
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDisplayMode(m.id)}
                    className={`text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${
                      displayMode === m.id
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowOptions((v) => !v)}
                aria-expanded={showOptions}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                  showOptions
                    ? 'border-amber-700/40 bg-amber-700/10 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                    : 'border-stone-200/90 text-stone-600 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300 dark:hover:border-white/25'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Opções
              </button>

              <button
                type="button"
                onClick={handlePlaySelection}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Ouvir
              </button>
            </div>
          </div>

          {showOptions && (
            <div className="pt-3 border-t border-stone-200/70 dark:border-white/[0.07] space-y-3">
              {/* Filtros de destaque */}
              <div className="flex flex-wrap gap-1.5">
                {hasCustomPreset && (
                  <button
                    type="button"
                    onClick={() => setActiveFilter('custom')}
                    className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                      activeFilter === 'custom'
                        ? 'bg-amber-700 dark:bg-amber-600 text-white'
                        : 'bg-stone-900/[0.05] text-stone-700 hover:bg-stone-900/[0.09] dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.1]'
                    }`}
                  >
                    {preset?.customPresetLabel ?? 'Foco do Capítulo'}
                  </button>
                )}
                {Object.entries(FILTER_PRESETS).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveFilter(key)}
                    className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                      activeFilter === key
                        ? 'bg-amber-700 dark:bg-amber-600 text-white'
                        : 'bg-stone-900/[0.05] text-stone-700 hover:bg-stone-900/[0.09] dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.1]'
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>

              {/* Controles avançados: Hz, afinação e acidentes */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setDisplayMode((curr) => (curr === 'hz' ? 'notes' : 'hz'))
                    }
                    className={`font-mono px-2.5 py-1 rounded-lg border transition-colors ${
                      displayMode === 'hz'
                        ? 'border-amber-700 bg-amber-700 text-white'
                        : 'border-stone-200/90 text-stone-600 dark:border-white/[0.1] dark:text-stone-300'
                    }`}
                  >
                    Mostrar Hz
                  </button>

                  <label className="inline-flex items-center gap-1.5">
                    <span className="text-stone-500 dark:text-stone-400">Afinação:</span>
                    <select
                      value={tuningId}
                      onChange={(e) => setTuningId(e.target.value)}
                      className="font-mono text-xs px-2 py-1 rounded-lg border border-stone-200/90 bg-[var(--bg-elevated)] dark:border-white/[0.1] focus:outline-none"
                    >
                      {TUNING_LIST.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setUseFlats((v) => !v)}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg border border-stone-200/90 bg-[var(--bg-elevated)] dark:border-white/[0.1]"
                >
                  Notação: {useFlats ? 'Bemóis (♭)' : 'Sustenidos (♯)'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Braço do Violão */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[680px] select-none">
          {/* Numeração dos trastes */}
          <div
            className="grid mb-1 text-center font-mono text-[11px] opacity-65"
            style={gridTemplateStyle}
          >
            <div>Solta</div>
            {frets.slice(1).map((f) => (
              <div
                key={f}
                className={
                  fretMarkers.includes(f) ? 'font-bold text-amber-700 dark:text-amber-400 opacity-100' : ''
                }
              >
                {f}
              </div>
            ))}
          </div>

          {/* Escala em madeira */}
          <div className="rounded-xl border overflow-hidden bg-[#3B2A1E] border-[#2A1D14] dark:bg-[#241C16] dark:border-[#3F3228]">
            {tuning.strings.map((str) => (
              <div key={str.number} className="grid relative h-10 items-center" style={gridTemplateStyle}>
                {/* Corda metálica */}
                <div
                  className="absolute left-[54px] right-0 pointer-events-none"
                  style={{
                    height: `${str.gauge}px`,
                    background: 'linear-gradient(180deg, #E7E0D3 0%, #9E9281 100%)',
                    opacity: 0.85
                  }}
                />

                {frets.map((fret) => {
                  const info = getNoteInfo(str.midi + fret, useFlats);
                  const highlighted = isHighlighted(str.number, fret, info.pitchClass, info.isNatural);
                  const isFlashing = activeFlash === `${str.number}-${fret}`;
                  const isRoot = highlighted && info.pitchClass === activeRootPitchClass;

                  return (
                    <button
                      key={fret}
                      type="button"
                      onClick={() => handleFretClick(str, fret)}
                      aria-label={`${str.number}ª corda, ${fret === 0 ? 'solta' : `casa ${fret}`}, ${info.pt}`}
                      className={`relative h-full flex items-center justify-center group focus:outline-none ${
                        fret === 0
                          ? 'bg-[#1D1510] border-r-4 border-[#EFE8DA]'
                          : 'border-r border-[#8A7B6A]/60 hover:bg-white/5'
                      }`}
                    >
                      <span
                        className={`z-10 w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition-transform ${
                          isFlashing
                            ? 'bg-amber-400 text-stone-950 scale-115 shadow-lg'
                            : highlighted
                            ? isRoot
                              ? 'bg-amber-600 text-white shadow'
                              : 'bg-emerald-700 text-white shadow'
                            : fret === 0
                            ? 'bg-stone-700/80 text-stone-200 group-hover:bg-amber-600 group-hover:text-white'
                            : 'bg-transparent text-transparent group-hover:bg-amber-500/85 group-hover:text-stone-950'
                        }`}
                      >
                        {quizMode
                          ? isFlashing
                            ? info.cipher
                            : fret === 0
                            ? str.name.replace(/\d+$/, '')
                            : '•'
                          : getCellLabel(info.pitchClass, info.cipher, info.freq)}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Pontos de marcação */}
          <div className="grid mt-1.5 text-center" style={gridTemplateStyle}>
            <div />
            {frets.slice(1).map((f) => (
              <div key={f} className="flex items-center justify-center gap-1">
                {fretMarkers.includes(f) && (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-700/60 dark:bg-amber-400/60" />
                    {f === 12 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-700/60 dark:bg-amber-400/60" />
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Barra de inspeção ao vivo */}
      {!quizMode && (
        <div className="mt-4 pt-3 border-t border-stone-200/70 dark:border-white/[0.07] flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-600 dark:text-stone-400">
          <span>
            <strong className="font-serif text-sm text-stone-900 dark:text-stone-100">
              {inspected.pt}
            </strong>{' '}
            <span className="font-mono text-amber-700 dark:text-amber-400">
              ({inspected.fullCipher})
            </span>
          </span>
          <span className="font-mono">
            {inspected.stringNum}ª corda · {inspected.fret === 0 ? 'Solta' : `Casa ${inspected.fret}`}
          </span>
          <span className="font-mono">{inspected.freq.toFixed(1)} Hz</span>
          <span className="font-mono">
            Grau {getIntervalLabel(inspected.pitchClass, activeRootPitchClass)}
          </span>
        </div>
      )}
    </div>
  );
}
