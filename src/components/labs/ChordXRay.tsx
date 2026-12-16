import { useState } from 'react';
import { Layers, Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { getNoteInfo } from '../../audio/musicTheory';
import { TUNINGS } from '../../data/tunings';
import type { ChordDiagramData, HarmonicRole } from '../../types/curriculum';

interface ChordXRayProps {
  title?: string;
  chords: ChordDiagramData[];
  onEditInSandbox?: (chord: ChordDiagramData) => void;
}

type LabelViewMode = 'role' | 'note' | 'finger';

function getRoleFillColor(role?: HarmonicRole): string {
  switch (role) {
    case 'T':
      return '#D97706'; // âmbar — Tônica
    case '3M':
    case '♭3':
      return '#059669'; // esmeralda — Terça
    case '5J':
    case '♭5':
    case '♯5':
      return '#475569'; // ardósia — Quinta
    default:
      return '#7C3AED'; // violeta — Sétimas, suspensões e tensões
  }
}

export function ChordXRay({
  title = 'Raio-X do Acorde',
  chords,
  onEditInSandbox
}: ChordXRayProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [labelMode, setLabelMode] = useState<LabelViewMode>('role');
  const [flashingString, setFlashingString] = useState<number | null>(null);

  const chord = chords[selectedIdx] ?? chords[0];
  if (!chord) return null;

  const tuning = TUNINGS[chord.tuningId ?? 'standard'] ?? TUNINGS.standard;
  const startFret = chord.startFret ?? 1;
  const fretSpan = 5;

  // Ordenar da 6ª corda (esquerda) para 1ª corda (direita) no diagrama vertical
  const stringsOrdered = [6, 5, 4, 3, 2, 1] as const;

  const playSingleString = (stringNum: 1 | 2 | 3 | 4 | 5 | 6, fret: number) => {
    const strSpec = tuning.strings.find((s) => s.number === stringNum);
    if (!strSpec) return;
    const midi = strSpec.midi + fret;
    guitarSynth.playNote(midi, 1.9);
    setFlashingString(stringNum);
    setTimeout(() => {
      setFlashingString((curr) => (curr === stringNum ? null : curr));
    }, 450);
  };

  const width = 260;
  const height = 250;
  const leftPad = 36;
  const topPad = 42;
  const stringGap = 36;
  const fretGap = 38;

  return (
    <div className="my-6 rounded-2xl border p-4 sm:p-5 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          <h4 className="font-serif font-bold text-base sm:text-lg">{title}</h4>
        </div>

        <div className="inline-flex rounded-lg p-0.5 border border-stone-300/60 dark:border-[#3A342E]">
          {(
            [
              { id: 'role', label: 'Funções' },
              { id: 'note', label: 'Notas' },
              { id: 'finger', label: 'Dedos' }
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setLabelMode(mode.id)}
              className={`text-xs px-2.5 py-1 rounded-md font-semibold transition-colors ${
                labelMode === mode.id
                  ? 'bg-stone-800 text-white dark:bg-amber-600'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Seletor de acorde quando há múltiplos */}
      {chords.length > 1 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {chords.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`font-mono text-xs px-3 py-1.5 rounded-lg font-bold transition-colors ${
                selectedIdx === idx
                  ? 'bg-amber-700 dark:bg-amber-600 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-[#26221E] dark:text-stone-300 dark:hover:bg-[#332D27]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-5 items-center">
        {/* Diagrama SVG */}
        <div className="flex justify-center">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-[250px] h-auto select-none"
            role="img"
            aria-label={`Diagrama do acorde ${chord.name}`}
          >
            {/* Pestana (Nut) ou indicação da casa inicial */}
            {startFret === 1 ? (
              <rect
                x={leftPad - 2}
                y={topPad - 4}
                width={stringGap * 5 + 4}
                height={6}
                rx={2}
                className="fill-stone-800 dark:fill-[#EFE8DA]"
              />
            ) : (
              <text
                x={leftPad - 14}
                y={topPad + fretGap * 0.6}
                textAnchor="end"
                className="fill-amber-700 dark:fill-amber-400 font-mono text-[12px] font-bold"
              >
                {startFret}ª
              </text>
            )}

            {/* Trastes horizontais */}
            {Array.from({ length: fretSpan + 1 }, (_, i) => (
              <line
                key={`fret-${i}`}
                x1={leftPad}
                y1={topPad + i * fretGap}
                x2={leftPad + stringGap * 5}
                y2={topPad + i * fretGap}
                className="stroke-stone-300 dark:stroke-[#4A4138]"
                strokeWidth={1.5}
              />
            ))}

            {/* Cordas verticais */}
            {stringsOrdered.map((sNum, colIdx) => {
              const x = leftPad + colIdx * stringGap;
              const strokeW = 1 + (6 - colIdx) * 0.25;
              return (
                <g key={`str-${sNum}`}>
                  <line
                    x1={x}
                    y1={topPad}
                    x2={x}
                    y2={topPad + fretSpan * fretGap}
                    className="stroke-stone-400 dark:stroke-[#786B5D]"
                    strokeWidth={strokeW}
                  />
                  <text
                    x={x}
                    y={topPad + fretSpan * fretGap + 18}
                    textAnchor="middle"
                    className="fill-stone-500 dark:fill-stone-400 font-mono text-[10px]"
                  >
                    {sNum}ª
                  </text>
                </g>
              );
            })}

            {/* Barras de pestana */}
            {chord.barres?.map((barre, bIdx) => {
              const relFret = barre.fret - startFret + 1;
              if (relFret < 1 || relFret > fretSpan) return null;
              const fromCol = 6 - barre.fromString;
              const toCol = 6 - barre.toString;
              const minCol = Math.min(fromCol, toCol);
              const maxCol = Math.max(fromCol, toCol);
              const x1 = leftPad + minCol * stringGap - 10;
              const w = (maxCol - minCol) * stringGap + 20;
              const y = topPad + (relFret - 0.5) * fretGap - 10;
              return (
                <rect
                  key={`barre-${bIdx}`}
                  x={x1}
                  y={y}
                  width={w}
                  height={20}
                  rx={10}
                  fill="#059669"
                  opacity={0.85}
                />
              );
            })}

            {/* Marcadores de notas / cordas soltas / abafadas */}
            {stringsOrdered.map((sNum, colIdx) => {
              const pos = chord.positions.find((p) => p.string === sNum);
              const x = leftPad + colIdx * stringGap;
              if (!pos || pos.fret === 'x') {
                return (
                  <text
                    key={`pos-${sNum}`}
                    x={x}
                    y={topPad - 16}
                    textAnchor="middle"
                    className="fill-stone-400 dark:fill-stone-500 font-mono text-[14px] font-bold"
                  >
                    ×
                  </text>
                );
              }

              const strSpec = tuning.strings.find((s) => s.number === sNum);
              const noteInfo = strSpec ? getNoteInfo(strSpec.midi + pos.fret) : null;
              const fill = getRoleFillColor(pos.role);
              const isFlashing = flashingString === sNum;

              const labelText =
                labelMode === 'role'
                  ? pos.role ?? '•'
                  : labelMode === 'note'
                  ? pos.noteLabel ?? noteInfo?.cipher ?? '•'
                  : pos.finger ?? (pos.fret === 0 ? '0' : '•');

              if (pos.fret === 0) {
                return (
                  <g
                    key={`pos-${sNum}`}
                    onClick={() => playSingleString(sNum, 0)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={topPad - 20}
                      r={11}
                      fill={isFlashing ? '#F59E0B' : fill}
                      opacity={0.95}
                    />
                    <text
                      x={x}
                      y={topPad - 16}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      className="font-mono text-[10px] font-bold pointer-events-none"
                    >
                      {labelText}
                    </text>
                  </g>
                );
              }

              const relFret = pos.fret - startFret + 1;
              const cy = topPad + (relFret - 0.5) * fretGap;

              return (
                <g
                  key={`pos-${sNum}`}
                  onClick={() => playSingleString(sNum, pos.fret as number)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={x}
                    cy={cy}
                    r={isFlashing ? 14 : 12}
                    fill={isFlashing ? '#F59E0B' : fill}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                  <text
                    x={x}
                    y={cy + 3.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    className="font-mono text-[10px] font-bold pointer-events-none"
                  >
                    {labelText}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Detalhes e Controles de Áudio */}
        <div className="space-y-4">
          <div>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="font-mono text-2xl font-bold text-amber-700 dark:text-amber-400">
                {chord.name}
              </span>
              <span className="font-serif text-base opacity-80">{chord.fullName}</span>
            </div>
            {chord.description && (
              <p className="text-sm leading-relaxed opacity-85 mt-1.5">{chord.description}</p>
            )}
          </div>

          {/* Botões de execução */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => guitarSynth.playChord(chord.midiNotes, 'strum-down', 28, 2.2)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Rasgueio ↓
            </button>
            <button
              type="button"
              onClick={() => guitarSynth.playChord(chord.midiNotes, 'strum-up', 24, 2.2)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-stone-200 hover:bg-stone-100 dark:border-[#3A342E] dark:bg-[#26221E] dark:hover:bg-[#332D27]"
            >
              Rasgueio ↑
            </button>
            <button
              type="button"
              onClick={() => guitarSynth.playChord(chord.midiNotes, 'arpeggio', 165, 2.0)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white"
            >
              Arpejo
            </button>
            {onEditInSandbox && (
              <button
                type="button"
                onClick={() => onEditInSandbox(chord)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-amber-700/50 text-amber-800 hover:bg-amber-50 dark:border-amber-500/50 dark:text-amber-300 dark:hover:bg-amber-950/40"
              >
                Personalizar no Modo Livre →
              </button>
            )}
          </div>

          {/* Legenda funcional */}
          <div className="flex flex-wrap gap-3 text-[11px] pt-2 border-t border-stone-200 dark:border-[#332D27]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" /> Tônica (T)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" /> Terça (3M / ♭3)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#475569]" /> Quinta (5J)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" /> Sétimas &amp; Tensões
            </span>
          </div>

          <p className="text-[11px] opacity-65">
            Dica: clique em qualquer círculo no diagrama para ouvir apenas aquela corda isolada.
          </p>
        </div>
      </div>
    </div>
  );
}
