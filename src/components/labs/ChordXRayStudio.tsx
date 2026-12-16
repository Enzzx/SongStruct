import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  Layers,
  Sliders,
  Volume2
} from 'lucide-react';
import { identifyChordFromMidi } from '../../audio/chordIdentifier';
import {
  CHORD_QUALITIES,
  CHORD_ROOTS,
  getChordFormulaSummary,
  getChordVoicings,
  type ChordQualityId
} from '../../audio/chordVoicings';
import { guitarSynth } from '../../audio/GuitarSynth';
import { getNoteInfo } from '../../audio/musicTheory';
import { TUNING_LIST, TUNINGS } from '../../data/tunings';
import type { ChordDiagramData, ChordStringPosition } from '../../types/curriculum';
import { ChordXRay } from './ChordXRay';

type StudioTab = 'explorer' | 'sandbox';
type SandboxFrets = Record<1 | 2 | 3 | 4 | 5 | 6, number | 'x'>;

const QUALITY_GROUPS: Array<'Tríades & Suspensos' | 'Tétrades' | 'Extensões'> = [
  'Tríades & Suspensos',
  'Tétrades',
  'Extensões'
];

const INITIAL_SANDBOX_FRETS: SandboxFrets = {
  6: 0,
  5: 2,
  4: 2,
  3: 0,
  2: 0,
  1: 0
};

export function ChordXRayStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>('explorer');

  // Estado do Explorador Universal
  const [rootPc, setRootPc] = useState<number>(0); // C
  const [qualityId, setQualityId] = useState<ChordQualityId>('major');

  // Estado do Construtor Livre (Sandbox)
  const [tuningId, setTuningId] = useState<string>('standard');
  const [startFret, setStartFret] = useState<number>(1);
  const [sandboxFrets, setSandboxFrets] = useState<SandboxFrets>(INITIAL_SANDBOX_FRETS);
  const [preferredRootPc, setPreferredRootPc] = useState<number | undefined>(undefined);

  const explorerVoicings = useMemo(
    () => getChordVoicings(rootPc, qualityId),
    [rootPc, qualityId]
  );

  const tuning = TUNINGS[tuningId] ?? TUNINGS.standard;
  const visibleFrets = useMemo(
    () => Array.from({ length: 5 }, (_, i) => startFret + i),
    [startFret]
  );

  const sandboxSoundingNotes = useMemo(() => {
    const entries: Array<{
      stringNum: 1 | 2 | 3 | 4 | 5 | 6;
      fret: number;
      midi: number;
      pitchClass: number;
      pt: string;
      fullCipher: string;
      cipher: string;
      freq: number;
    }> = [];

    for (const s of [6, 5, 4, 3, 2, 1] as const) {
      const f = sandboxFrets[s];
      if (f === 'x') continue;
      const spec = tuning.strings.find((str) => str.number === s);
      if (!spec) continue;
      const midi = spec.midi + f;
      const info = getNoteInfo(midi);
      entries.push({
        stringNum: s,
        fret: f,
        midi,
        pitchClass: info.pitchClass,
        pt: info.pt,
        fullCipher: info.fullCipher,
        cipher: info.cipher.replace('#', '♯'),
        freq: info.freq
      });
    }
    return entries;
  }, [sandboxFrets, tuning]);

  const sandboxMidiNotes = useMemo(
    () => sandboxSoundingNotes.map((n) => n.midi),
    [sandboxSoundingNotes]
  );

  const identified = useMemo(
    () => identifyChordFromMidi(sandboxMidiNotes, preferredRootPc),
    [sandboxMidiNotes, preferredRootPc]
  );

  const sandboxDiagram: ChordDiagramData = useMemo(() => {
    const positions: ChordStringPosition[] = ([6, 5, 4, 3, 2, 1] as const).map((s) => {
      const fret = sandboxFrets[s];
      if (fret === 'x') return { string: s, fret: 'x' };
      const note = sandboxSoundingNotes.find((n) => n.stringNum === s);
      return {
        string: s,
        fret,
        role: note ? identified.roleForPitchClass(note.pitchClass) : 'T',
        noteLabel: note?.cipher ?? ''
      };
    });

    return {
      id: 'sandbox-live',
      name: identified.primaryName,
      fullName: identified.fullName,
      rootNote: identified.rootPitchClass !== null ? CHORD_ROOTS[identified.rootPitchClass].label : '—',
      tuningId,
      startFret,
      positions,
      midiNotes: sandboxMidiNotes
    };
  }, [sandboxFrets, sandboxSoundingNotes, identified, tuningId, startFret, sandboxMidiNotes]);

  const uniqueSandboxPcs = useMemo(
    () => Array.from(new Set(sandboxSoundingNotes.map((n) => n.pitchClass))),
    [sandboxSoundingNotes]
  );

  const handleLoadIntoSandbox = (chord: ChordDiagramData) => {
    const nextFrets: SandboxFrets = { 6: 'x', 5: 'x', 4: 'x', 3: 'x', 2: 'x', 1: 'x' };
    for (const pos of chord.positions) {
      nextFrets[pos.string] = pos.fret;
    }
    setTuningId(chord.tuningId ?? 'standard');
    setStartFret(chord.startFret ?? 1);
    setSandboxFrets(nextFrets);
    setPreferredRootPc(undefined);
    setActiveTab('sandbox');
  };

  const handleToggleStringOpenMute = (stringNum: 1 | 2 | 3 | 4 | 5 | 6) => {
    setSandboxFrets((prev) => {
      const curr = prev[stringNum];
      const nextVal: number | 'x' = curr === 0 ? 'x' : 0;
      if (nextVal === 0) {
        const spec = tuning.strings.find((s) => s.number === stringNum);
        if (spec) guitarSynth.playNote(spec.midi, 1.5);
      }
      return { ...prev, [stringNum]: nextVal };
    });
  };

  const handleClickGridFret = (stringNum: 1 | 2 | 3 | 4 | 5 | 6, fret: number) => {
    setSandboxFrets((prev) => {
      const curr = prev[stringNum];
      const nextVal: number | 'x' = curr === fret ? 0 : fret;
      const spec = tuning.strings.find((s) => s.number === stringNum);
      if (spec) {
        guitarSynth.playNote(spec.midi + nextVal, 1.6);
      }
      return { ...prev, [stringNum]: nextVal };
    });
  };

  const handleShiftFrets = (delta: number) => {
    setStartFret((prev) => Math.min(11, Math.max(1, prev + delta)));
    setSandboxFrets((prev) => {
      const next: SandboxFrets = { ...prev };
      for (const s of [6, 5, 4, 3, 2, 1] as const) {
        const v = prev[s];
        if (typeof v === 'number' && v > 0) {
          const shifted = v + delta;
          if (shifted >= 1 && shifted <= 16) {
            next[s] = shifted;
          }
        }
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Alternador de Modo */}
      <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
        <button
          type="button"
          onClick={() => setActiveTab('explorer')}
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-4 py-1.5 rounded-md transition-colors ${
            activeTab === 'explorer'
              ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
              : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Explorador Universal
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('sandbox')}
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-4 py-1.5 rounded-md transition-colors ${
            activeTab === 'sandbox'
              ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
              : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          Montar Livre
        </button>
      </div>

      {activeTab === 'explorer' ? (
        <div className="space-y-5">
          {/* Painel Seletor de Tônica e Qualidade */}
          <div className="rounded-xl border p-4 sm:p-5 space-y-5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
            {/* 12 Tônicas */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                1. Fundamental (Tônica)
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-1.5">
                {CHORD_ROOTS.map((r) => (
                  <button
                    key={r.pitchClass}
                    type="button"
                    onClick={() => setRootPc(r.pitchClass)}
                    className={`font-mono text-xs py-2 px-1 rounded-lg font-bold border transition-colors ${
                      rootPc === r.pitchClass
                        ? 'bg-amber-700 border-amber-700 text-white dark:bg-amber-600 dark:border-amber-600'
                        : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/60 dark:bg-[#26221E] dark:border-[#3A342E] dark:hover:border-amber-500/60'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Qualidades agrupadas */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  2. Qualidade / Extensão
                </span>
                <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                  {getChordFormulaSummary(qualityId)}
                </span>
              </div>

              <div className="space-y-2.5">
                {QUALITY_GROUPS.map((groupName) => (
                  <div key={groupName} className="space-y-1.5">
                    <div className="text-[11px] font-mono uppercase opacity-60">{groupName}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {CHORD_QUALITIES.filter((q) => q.group === groupName).map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setQualityId(q.id)}
                          className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                            qualityId === q.id
                              ? 'bg-emerald-800 border-emerald-800 text-white dark:bg-emerald-700 dark:border-emerald-700'
                              : 'bg-[#FAF8F5] border-stone-200 hover:border-emerald-600/50 dark:bg-[#26221E] dark:border-[#3A342E] dark:hover:border-emerald-500/50'
                          }`}
                        >
                          <span className="font-mono font-bold mr-1">
                            {q.suffix || 'M'}
                          </span>
                          <span className="opacity-80">{q.namePT}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ChordXRay
            title={`Voicings para ${CHORD_ROOTS[rootPc].label.split(' / ')[0]}${
              CHORD_QUALITIES.find((q) => q.id === qualityId)?.suffix ?? ''
            }`}
            chords={explorerVoicings}
            onEditInSandbox={handleLoadIntoSandbox}
          />
        </div>
      ) : (
        <div className="space-y-5">
          {/* Painel Superior do Sandbox */}
          <div className="rounded-xl border p-4 sm:p-5 space-y-4 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100">
                  Construtor Manual de Acordes
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-[60ch]">
                  Clique no topo de uma corda para alternar entre solta (0) e abafada (×),
                  ou clique em qualquer casa para montar e ouvir em tempo real.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs">
                  <span className="opacity-65">Afinação:</span>
                  <select
                    value={tuningId}
                    onChange={(e) => setTuningId(e.target.value)}
                    className="font-mono text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 bg-stone-50 dark:border-[#3A342E] dark:bg-[#26221E]"
                  >
                    {TUNING_LIST.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setSandboxFrets({ 6: 0, 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });
                    setPreferredRootPc(undefined);
                  }}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 dark:border-[#3A342E] dark:hover:bg-[#2A2520]"
                >
                  Todas Soltas (0)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSandboxFrets({ 6: 'x', 5: 'x', 4: 'x', 3: 'x', 2: 'x', 1: 'x' });
                    setPreferredRootPc(undefined);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 dark:border-[#3A342E] dark:hover:bg-[#2A2520]"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  Limpar (×)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
              {/* Grade Clicável de 6 Cordas × 5 Casas */}
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <button
                    type="button"
                    disabled={startFret <= 1}
                    onClick={() => handleShiftFrets(-1)}
                    className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-lg border border-stone-200 disabled:opacity-40 dark:border-[#3A342E]"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    -1 casa
                  </button>
                  <span className="font-mono text-xs font-bold">
                    Região: {startFret}ª–{startFret + 4}ª casa
                  </span>
                  <button
                    type="button"
                    disabled={startFret >= 11}
                    onClick={() => handleShiftFrets(1)}
                    className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-lg border border-stone-200 disabled:opacity-40 dark:border-[#3A342E]"
                  >
                    +1 casa
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Cabeçalho Solta / Abafada */}
                <div className="rounded-2xl border p-3 bg-[#FAF8F5] border-stone-200 dark:bg-[#15120F] dark:border-[#332D27]">
                  <div className="grid grid-cols-[36px_repeat(6,1fr)] gap-1 mb-2 items-center">
                    <div className="text-[10px] font-mono opacity-60 text-center">Solta</div>
                    {([6, 5, 4, 3, 2, 1] as const).map((sNum) => {
                      const val = sandboxFrets[sNum];
                      const isOpen = val === 0;
                      const isMuted = val === 'x';
                      return (
                        <button
                          key={`head-${sNum}`}
                          type="button"
                          onClick={() => handleToggleStringOpenMute(sNum)}
                          className={`h-8 rounded-lg font-mono text-xs font-bold border transition-colors ${
                            isOpen
                              ? 'bg-emerald-700 border-emerald-700 text-white'
                              : isMuted
                              ? 'bg-stone-200 border-stone-300 text-stone-600 dark:bg-[#2A2520] dark:border-[#3A342E] dark:text-stone-400'
                              : 'bg-white border-stone-300 text-stone-700 hover:border-amber-600 dark:bg-[#1E1B18] dark:border-[#3A342E] dark:text-stone-300'
                          }`}
                          title={`Corda ${sNum}: clique para alternar solta (0) / abafada (×)`}
                        >
                          {isOpen ? '0' : isMuted ? '×' : '↓'}
                        </button>
                      );
                    })}
                  </div>

                  {/* Casas */}
                  <div className="space-y-1.5">
                    {visibleFrets.map((fret) => (
                      <div
                        key={`row-${fret}`}
                        className="grid grid-cols-[36px_repeat(6,1fr)] gap-1 items-center"
                      >
                        <div className="font-mono text-xs font-bold text-center opacity-70">
                          {fret}ª
                        </div>
                        {([6, 5, 4, 3, 2, 1] as const).map((sNum) => {
                          const selected = sandboxFrets[sNum] === fret;
                          const spec = tuning.strings.find((str) => str.number === sNum);
                          const info = spec ? getNoteInfo(spec.midi + fret) : null;
                          return (
                            <button
                              key={`cell-${sNum}-${fret}`}
                              type="button"
                              onClick={() => handleClickGridFret(sNum, fret)}
                              className={`h-10 rounded-lg border font-mono text-xs font-bold transition-all ${
                                selected
                                  ? 'bg-amber-600 border-amber-500 text-white shadow'
                                  : 'bg-white border-stone-200 text-stone-500 hover:border-amber-500/70 hover:text-stone-900 dark:bg-[#221D18] dark:border-[#383028] dark:text-stone-400 dark:hover:text-stone-100'
                              }`}
                            >
                              {info?.cipher.replace('#', '♯') ?? '•'}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-[36px_repeat(6,1fr)] gap-1 mt-2 text-center font-mono text-[10px] opacity-60">
                    <div />
                    <div>6ª</div>
                    <div>5ª</div>
                    <div>4ª</div>
                    <div>3ª</div>
                    <div>2ª</div>
                    <div>1ª</div>
                  </div>
                </div>
              </div>

              {/* Análise Ao Vivo do Acorde Montado */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#3A342E] space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider opacity-65 block">
                        Identificação Harmônica ao Vivo
                      </span>
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono text-3xl font-bold text-amber-700 dark:text-amber-400">
                          {identified.primaryName}
                        </span>
                        <span className="font-serif text-base opacity-85">
                          {identified.fullName}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        disabled={sandboxMidiNotes.length === 0}
                        onClick={() =>
                          guitarSynth.playChord(sandboxMidiNotes, 'strum-down', 28, 2.2)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 disabled:opacity-40 text-white"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Rasgueio ↓
                      </button>
                      <button
                        type="button"
                        disabled={sandboxMidiNotes.length === 0}
                        onClick={() =>
                          guitarSynth.playChord(sandboxMidiNotes, 'strum-up', 24, 2.2)
                        }
                        className="text-xs font-semibold px-2.5 py-2 rounded-lg border border-stone-200 disabled:opacity-40 dark:border-[#3A342E]"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={sandboxMidiNotes.length === 0}
                        onClick={() =>
                          guitarSynth.playChord(sandboxMidiNotes, 'arpeggio', 160, 2.0)
                        }
                        className="text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 disabled:opacity-40 text-white"
                      >
                        Arpejo
                      </button>
                    </div>
                  </div>

                  {identified.alternatives.length > 0 && (
                    <div className="text-xs opacity-75">
                      Leituras alternativas:{' '}
                      <span className="font-mono font-semibold">
                        {identified.alternatives.join(' • ')}
                      </span>
                    </div>
                  )}

                  {uniqueSandboxPcs.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[11px] font-mono opacity-65">
                        Fixar Tônica de referência:
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreferredRootPc(undefined)}
                        className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                          preferredRootPc === undefined
                            ? 'bg-stone-800 text-white border-stone-800 dark:bg-amber-600 dark:border-amber-600'
                            : 'border-stone-300 dark:border-[#3A342E]'
                        }`}
                      >
                        Auto
                      </button>
                      {uniqueSandboxPcs.map((pc) => {
                        const label = getNoteInfo(60 + pc).cipher.replace('#', '♯');
                        return (
                          <button
                            key={pc}
                            type="button"
                            onClick={() => setPreferredRootPc(pc)}
                            className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                              preferredRootPc === pc
                                ? 'bg-amber-700 text-white border-amber-700'
                                : 'border-stone-300 dark:border-[#3A342E]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Tabela Corda a Corda */}
                <div className="overflow-x-auto rounded-xl border border-stone-200 dark:border-[#332D27]">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#F4EFE6] dark:bg-[#24201C] font-mono uppercase text-[11px]">
                      <tr>
                        <th className="py-2 px-3">Corda</th>
                        <th className="py-2 px-3">Casa</th>
                        <th className="py-2 px-3">Nota</th>
                        <th className="py-2 px-3">Função</th>
                        <th className="py-2 px-3 text-right">Frequência</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 dark:divide-[#2D2823]">
                      {sandboxSoundingNotes.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-4 px-3 text-center opacity-60">
                            Nenhuma corda soando no momento.
                          </td>
                        </tr>
                      ) : (
                        sandboxSoundingNotes.map((entry) => (
                          <tr
                            key={entry.stringNum}
                            onClick={() => guitarSynth.playNote(entry.midi, 1.5)}
                            className="hover:bg-amber-500/10 cursor-pointer"
                          >
                            <td className="py-2 px-3 font-mono">{entry.stringNum}ª</td>
                            <td className="py-2 px-3 font-mono">
                              {entry.fret === 0 ? 'Solta' : `Casa ${entry.fret}`}
                            </td>
                            <td className="py-2 px-3 font-semibold">
                              {entry.pt}{' '}
                              <span className="font-mono opacity-70">({entry.fullCipher})</span>
                            </td>
                            <td className="py-2 px-3 font-mono font-bold text-amber-700 dark:text-amber-400">
                              {identified.roleForPitchClass(entry.pitchClass)}
                            </td>
                            <td className="py-2 px-3 font-mono text-right opacity-80">
                              {entry.freq.toFixed(1)} Hz
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <ChordXRay
            title="Diagrama SVG do Acorde Montado"
            chords={[sandboxDiagram]}
          />
        </div>
      )}
    </div>
  );
}
