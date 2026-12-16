import { useEffect, useMemo, useRef, useState } from 'react';
import { CircleDot, Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import {
  CIRCLE_OF_FIFTHS_KEYS,
  getCircleNeighbors,
  TREBLE_FLAT_Y,
  TREBLE_SHARP_Y,
  type HarmonicFunctionPT
} from '../../data/circleOfFifths';
import type { CircleOfFifthsPreset } from '../../types/curriculum';

interface CircleOfFifthsWidgetProps {
  preset?: CircleOfFifthsPreset;
}

const MAJOR_SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11];
const MINOR_SCALE_INTERVALS = [0, 2, 3, 5, 7, 8, 10];

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad)
  };
}

function createAnnularSectorPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
): string {
  const outerStart = polarToCartesian(cx, cy, outerR, startDeg);
  const outerEnd = polarToCartesian(cx, cy, outerR, endDeg);
  const innerEnd = polarToCartesian(cx, cy, innerR, endDeg);
  const innerStart = polarToCartesian(cx, cy, innerR, startDeg);

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 0 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 0 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z'
  ].join(' ');
}

function getFunctionBadgeClasses(fn: HarmonicFunctionPT): string {
  switch (fn) {
    case 'Tônica':
      return 'bg-amber-600/15 text-amber-800 dark:text-amber-300';
    case 'Subdominante':
      return 'bg-emerald-700/15 text-emerald-800 dark:text-emerald-300';
    case 'Dominante':
      return 'bg-rose-700/15 text-rose-800 dark:text-rose-300';
  }
}

export function CircleOfFifthsWidget({ preset }: CircleOfFifthsWidgetProps) {
  const initialIndex = useMemo(() => {
    if (!preset?.initialKeyId) return 0;
    const idx = CIRCLE_OF_FIFTHS_KEYS.findIndex((k) => k.id === preset.initialKeyId);
    return idx >= 0 ? idx : 0;
  }, [preset?.initialKeyId]);

  const [selectedPos, setSelectedPos] = useState(initialIndex);
  const [focusRing, setFocusRing] = useState<'major' | 'minor'>('major');
  const [activeChordDeg, setActiveChordDeg] = useState<number | null>(null);
  const [activeScaleIdx, setActiveScaleIdx] = useState<number | null>(null);

  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  const clearTimers = () => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current.clear();
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectedKey = CIRCLE_OF_FIFTHS_KEYS[selectedPos] ?? CIRCLE_OF_FIFTHS_KEYS[0];
  const { ivIndex, vIndex } = getCircleNeighbors(selectedPos);
  const ivKey = CIRCLE_OF_FIFTHS_KEYS[ivIndex];
  const vKey = CIRCLE_OF_FIFTHS_KEYS[vIndex];

  const showMinorRing = preset?.showMinorRing ?? true;
  const showHarmonicField = preset?.showHarmonicField ?? true;

  const handlePlayScale = (mode: 'major' | 'minor') => {
    clearTimers();
    const baseMidi = mode === 'major' ? selectedKey.rootMidi : selectedKey.rootMidi + 9;
    const intervals = mode === 'major' ? MAJOR_SCALE_INTERVALS : MINOR_SCALE_INTERVALS;
    const midis = [...intervals.map((step) => baseMidi + step), baseMidi + 12];

    guitarSynth.playSequence(midis, 250, 1.05);

    midis.forEach((_, idx) => {
      const t = setTimeout(() => {
        timersRef.current.delete(t);
        setActiveScaleIdx(idx < 7 ? idx : null);
      }, idx * 250);
      timersRef.current.add(t);
    });
  };

  const handlePlayDiatonicChord = (degree: number, midiNotes: number[]) => {
    setActiveChordDeg(degree);
    guitarSynth.playChord(midiNotes, 'strum-down', 28, 2.0);
    const t = setTimeout(() => {
      timersRef.current.delete(t);
      setActiveChordDeg((curr) => (curr === degree ? null : curr));
    }, 900);
    timersRef.current.add(t);
  };

  const cx = 190;
  const cy = 190;
  const outerR = 172;
  const midR = showMinorRing ? 114 : 72;
  const innerR = 64;

  const accidentalGlyph = selectedKey.accidentalType === 'sharp' ? '♯' : '♭';
  const yPositions =
    selectedKey.accidentalType === 'sharp' ? TREBLE_SHARP_Y : TREBLE_FLAT_Y;

  return (
    <section className="my-6 rounded-2xl border p-4 sm:p-6 space-y-5 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CircleDot className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          <h3 className="font-serif font-bold text-lg sm:text-xl">
            {preset?.title ?? 'Ciclo das Quintas & Armaduras de Clave'}
          </h3>
        </div>
        <div className="text-xs font-mono opacity-75">
          Sentido horário: +1♯ (quintas) • Anti-horário: +1♭ (quartas)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start">
        {/* Roda SVG Interativa */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 380 380"
            className="w-full max-w-[360px] h-auto select-none"
            role="img"
            aria-label="Ciclo das Quintas Interativo"
          >
            {CIRCLE_OF_FIFTHS_KEYS.map((keyItem) => {
              const startAngle = keyItem.position * 30 - 15;
              const endAngle = keyItem.position * 30 + 15;
              const midAngle = keyItem.position * 30;

              const isSelected = keyItem.position === selectedPos;
              const isIV = keyItem.position === ivIndex;
              const isV = keyItem.position === vIndex;

              const outerPath = createAnnularSectorPath(
                cx,
                cy,
                midR,
                outerR,
                startAngle,
                endAngle
              );
              const outerLabelPos = polarToCartesian(
                cx,
                cy,
                (midR + outerR) / 2,
                midAngle
              );

              const innerPath = showMinorRing
                ? createAnnularSectorPath(cx, cy, innerR, midR, startAngle, endAngle)
                : '';
              const innerLabelPos = polarToCartesian(
                cx,
                cy,
                (innerR + midR) / 2,
                midAngle
              );

              const outerSectorClass = isSelected
                ? 'fill-amber-600 dark:fill-amber-600'
                : isIV
                ? 'fill-emerald-600/20 hover:fill-emerald-600/35 dark:fill-emerald-500/25 dark:hover:fill-emerald-500/40'
                : isV
                ? 'fill-rose-600/20 hover:fill-rose-600/35 dark:fill-rose-500/25 dark:hover:fill-rose-500/40'
                : 'fill-[#FAF8F5] hover:fill-amber-100/80 dark:fill-[#26221E] dark:hover:fill-[#332D27]';

              const innerSectorClass = isSelected
                ? 'fill-amber-700/85 dark:fill-amber-700/85'
                : isIV
                ? 'fill-emerald-700/15 hover:fill-emerald-700/30 dark:fill-emerald-500/15'
                : isV
                ? 'fill-rose-700/15 hover:fill-rose-700/30 dark:fill-rose-500/15'
                : 'fill-[#F4EFE6] hover:fill-amber-100/60 dark:fill-[#1D1A17] dark:hover:fill-[#2C2722]';

              const outerTextClass = isSelected
                ? 'fill-white'
                : 'fill-stone-900 dark:fill-stone-100';

              const innerTextClass = isSelected
                ? 'fill-amber-50'
                : 'fill-stone-700 dark:fill-stone-300';

              const isEnharmonicSlot = keyItem.position === 6;

              return (
                <g key={keyItem.id}>
                  <path
                    d={outerPath}
                    onClick={() => {
                      clearTimers();
                      setActiveScaleIdx(null);
                      setSelectedPos(keyItem.position);
                      setFocusRing('major');
                    }}
                    className={`${outerSectorClass} stroke-stone-300 dark:stroke-[#3A342E] transition-colors cursor-pointer`}
                    strokeWidth={1.25}
                  />
                  <text
                    x={outerLabelPos.x}
                    y={outerLabelPos.y + 4}
                    textAnchor="middle"
                    className={`${outerTextClass} font-mono font-bold pointer-events-none ${
                      isEnharmonicSlot ? 'text-[10.5px]' : 'text-[13px]'
                    }`}
                  >
                    {keyItem.majorLabel}
                  </text>

                  {showMinorRing && (
                    <>
                      <path
                        d={innerPath}
                        onClick={() => {
                          clearTimers();
                          setActiveScaleIdx(null);
                          setSelectedPos(keyItem.position);
                          setFocusRing('minor');
                        }}
                        className={`${innerSectorClass} stroke-stone-300 dark:stroke-[#3A342E] transition-colors cursor-pointer`}
                        strokeWidth={1.25}
                      />
                      <text
                        x={innerLabelPos.x}
                        y={innerLabelPos.y + 3.5}
                        textAnchor="middle"
                        className={`${innerTextClass} font-mono font-semibold pointer-events-none ${
                          isEnharmonicSlot ? 'text-[8.5px]' : 'text-[10.5px]'
                        }`}
                      >
                        {keyItem.minorLabel}
                      </text>
                    </>
                  )}
                </g>
              );
            })}

            {/* Miolo Central */}
            <circle
              cx={cx}
              cy={cy}
              r={innerR - 4}
              className="fill-white stroke-stone-300 dark:fill-[#141210] dark:stroke-[#3A342E]"
              strokeWidth={1.5}
            />
            <text
              x={cx}
              y={cy - 10}
              textAnchor="middle"
              className="fill-amber-700 dark:fill-amber-400 font-mono text-[22px] font-bold"
            >
              {focusRing === 'major' ? selectedKey.majorLabel : selectedKey.minorLabel}
            </text>
            <text
              x={cx}
              y={cy + 10}
              textAnchor="middle"
              className="fill-stone-600 dark:fill-stone-400 font-mono text-[11px]"
            >
              {selectedKey.accidentalCount === 0
                ? '0 acidentes'
                : `${selectedKey.accidentalCount} ${
                    selectedKey.accidentalType === 'sharp'
                      ? selectedKey.accidentalCount === 1
                        ? 'sustenido'
                        : 'sustenidos'
                      : selectedKey.accidentalCount === 1
                      ? 'bemol'
                      : 'bemóis'
                  }`}
            </text>
            <text
              x={cx}
              y={cy + 26}
              textAnchor="middle"
              className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]"
            >
              Relativa: {focusRing === 'major' ? selectedKey.minorLabel : selectedKey.majorLabel}
            </text>
          </svg>

          {/* Legenda dos vizinhos */}
          <div className="flex flex-wrap justify-center gap-3 text-[11px] mt-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
              I ({selectedKey.majorLabel}) / vi ({selectedKey.minorLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              IV ({ivKey.majorLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
              V ({vKey.majorLabel})
            </span>
          </div>
        </div>

        {/* Painel Sincronizado */}
        <div className="space-y-4">
          {/* 1. Armadura de Clave */}
          <div className="p-4 rounded-xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#3A342E] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400 font-bold">
                  Armadura de Clave (Key Signature)
                </div>
                <h4 className="font-serif text-lg font-bold">
                  {selectedKey.majorNamePT} / {selectedKey.minorNamePT}
                </h4>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-600/15 text-amber-800 dark:text-amber-300">
                {selectedKey.accidentalCount === 0
                  ? 'Natural (sem acidentes)'
                  : `${selectedKey.accidentalCount}${accidentalGlyph}`}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Mini-pauta SVG em Clave de Sol */}
              <svg
                viewBox="0 0 210 80"
                className="w-52 h-20 shrink-0 rounded-lg border bg-white border-stone-200 dark:bg-[#161310] dark:border-[#332D27]"
                role="img"
                aria-label={`Armadura de clave de ${selectedKey.majorNamePT}`}
              >
                {[20, 30, 40, 50, 60].map((y) => (
                  <line
                    key={y}
                    x1={10}
                    y1={y}
                    x2={200}
                    y2={y}
                    className="stroke-stone-400 dark:stroke-stone-600"
                    strokeWidth={1}
                  />
                ))}
                {/* Clave de Sol estilizada */}
                <text
                  x={16}
                  y={55}
                  className="fill-stone-800 dark:fill-stone-200 font-serif text-[40px]"
                >
                  𝄞
                </text>
                {selectedKey.accidentals.map((acc, idx) => (
                  <text
                    key={acc}
                    x={58 + idx * 21}
                    y={yPositions[idx] + 5}
                    className="fill-amber-700 dark:fill-amber-400 font-mono text-[16px] font-bold"
                  >
                    {accidentalGlyph}
                  </text>
                ))}
              </svg>

              <div className="space-y-2 flex-1">
                {selectedKey.accidentals.length === 0 ? (
                  <p className="text-xs sm:text-sm opacity-85">
                    Todas as sete notas são naturais (equivalente às teclas brancas do piano).
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    <div className="text-xs opacity-75">Ordem exata na armadura:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedKey.accidentals.map((acc, idx) => (
                        <span
                          key={acc}
                          className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-white border border-stone-200 text-amber-800 dark:bg-[#191613] dark:border-[#3A342E] dark:text-amber-300"
                        >
                          {idx + 1}. {acc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {selectedKey.enharmonicNote && (
                  <p className="text-xs opacity-75 italic">{selectedKey.enharmonicNote}</p>
                )}
              </div>
            </div>
          </div>

          {/* 2. Escala Maior e Relativa Menor */}
          <div className="p-4 rounded-xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#3A342E] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-bold">
                Escala da Tonalidade
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handlePlayScale('major')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Ouvir {selectedKey.majorLabel} Maior
                </button>
                <button
                  type="button"
                  onClick={() => handlePlayScale('minor')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 dark:border-[#3A342E] dark:bg-[#1B1815] dark:hover:bg-[#2C2722]"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Ouvir {selectedKey.minorLabel}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {(focusRing === 'major'
                ? selectedKey.majorScaleNotes
                : selectedKey.relativeMinorScaleNotes
              ).map((note, idx) => (
                <div
                  key={`${note}-${idx}`}
                  className={`py-2 px-1 rounded-lg border text-center transition-colors ${
                    activeScaleIdx === idx
                      ? 'bg-amber-600 border-amber-500 text-white'
                      : 'bg-white border-stone-200 dark:bg-[#191613] dark:border-[#332D27]'
                  }`}
                >
                  <div className="font-mono text-[10px] opacity-65">{idx + 1}º</div>
                  <div className="font-mono text-xs sm:text-sm font-bold">{note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Campo Harmônico Diatônico */}
          {showHarmonicField && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400 font-bold">
                  Campo Harmônico Diatônico (I – ii – iii – IV – V – vi – vii°)
                </div>
                <span className="text-xs opacity-65">Clique em qualquer acorde para ouvir</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-2">
                {selectedKey.diatonicChords.map((chord) => {
                  const isPlayingChord = activeChordDeg === chord.degree;
                  return (
                    <button
                      key={chord.roman}
                      type="button"
                      onClick={() =>
                        handlePlayDiatonicChord(chord.degree, chord.midiNotes)
                      }
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        isPlayingChord
                          ? 'bg-amber-50 border-amber-600 scale-[1.03] shadow-sm dark:bg-amber-600/20 dark:border-amber-500'
                          : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/50 dark:bg-[#24201C] dark:border-[#3A342E] dark:hover:border-amber-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-bold opacity-70">
                          {chord.roman}
                        </span>
                        <Volume2
                          className={`w-3 h-3 ${
                            isPlayingChord ? 'text-amber-600' : 'opacity-45'
                          }`}
                        />
                      </div>
                      <div className="font-mono text-base font-bold text-amber-700 dark:text-amber-400 mt-0.5 truncate">
                        {chord.chordName}
                      </div>
                      <span
                        className={`inline-block mt-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded ${getFunctionBadgeClasses(
                          chord.harmonicFunction
                        )}`}
                      >
                        {chord.harmonicFunction}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
