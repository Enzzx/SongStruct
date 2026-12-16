import { Activity, Play, Square } from 'lucide-react';
import { TIME_SIGNATURE_PRESETS } from '../../audio/MetronomeEngine';
import { useMetronome } from '../../hooks/useMetronome';
import type { TimeSignatureConfig } from '../../types/curriculum';

interface MetronomeWidgetProps {
  defaultBpm?: number;
  initialTimeSignature?: TimeSignatureConfig;
  title?: string;
  compact?: boolean;
}

export function MetronomeWidget({
  defaultBpm = 70,
  initialTimeSignature,
  title = 'Metrônomo de Estúdio',
  compact = false
}: MetronomeWidgetProps) {
  const {
    isPlaying,
    bpm,
    setBpm,
    timeSig,
    setTimeSig,
    currentBeat,
    toggle,
    tapTempo
  } = useMetronome(defaultBpm, initialTimeSignature);

  const activePresetKey =
    timeSig.presetKey ?? `${timeSig.numerator}/${timeSig.denominator}`;

  return (
    <div className="my-4 rounded-2xl border p-4 sm:p-5 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          <h4 className="font-serif font-bold text-base">{title}</h4>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {Object.entries(TIME_SIGNATURE_PRESETS).map(([key, cfg]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTimeSig(cfg)}
              className={`font-mono text-xs px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                activePresetKey === key
                  ? 'bg-amber-700 dark:bg-amber-600 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-[#2A2520] dark:text-stone-300 dark:hover:bg-[#352F29]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Indicadores visuais dos pulsos */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 my-4 flex-wrap">
        {timeSig.accents.map((accent, idx) => {
          const isActive = currentBeat === idx;
          const isGroupStart = accent > 0;
          return (
            <div key={idx} className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-all duration-75 border ${
                  isActive
                    ? accent === 2
                      ? 'bg-amber-600 text-white border-amber-500 scale-110 shadow-md'
                      : accent === 1
                      ? 'bg-emerald-700 text-white border-emerald-600 scale-105'
                      : 'bg-stone-700 text-white border-stone-600 scale-105'
                    : 'bg-stone-100 text-stone-500 border-stone-200 dark:bg-[#26221E] dark:text-stone-400 dark:border-[#3A342E]'
                }`}
              >
                {idx + 1}
              </div>
              {isGroupStart && (
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    accent === 2 ? 'bg-amber-600' : 'bg-emerald-600'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {timeSig.groupHint && (
        <div className="text-center text-xs font-mono mb-4 text-stone-500 dark:text-stone-400">
          Agrupamento:{' '}
          <strong className="text-stone-800 dark:text-stone-200">{timeSig.groupHint}</strong>
        </div>
      )}

      {/* Controles de BPM, Tap Tempo e Play */}
      <div className={`flex ${compact ? 'flex-col sm:flex-row' : 'flex-col sm:flex-row'} items-center gap-3`}>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={toggle}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors text-white ${
              isPlaying
                ? 'bg-red-700 hover:bg-red-800'
                : 'bg-emerald-800 hover:bg-emerald-900 dark:bg-emerald-700 dark:hover:bg-emerald-600'
            }`}
          >
            {isPlaying ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            {isPlaying ? 'Parar' : 'Iniciar'}
          </button>

          <button
            type="button"
            onClick={tapTempo}
            className="px-3 py-2.5 rounded-xl font-mono text-xs font-bold border border-stone-200 bg-stone-50 hover:bg-stone-100 dark:border-[#3A342E] dark:bg-[#26221E] dark:hover:bg-[#332D27]"
            title="Clique no pulso desejado para detectar o BPM"
          >
            TAP
          </button>
        </div>

        <div className="flex-1 w-full flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setBpm((b) => Math.max(40, b - 5))}
            className="px-2.5 py-1 rounded-lg font-mono text-sm font-bold bg-stone-100 hover:bg-stone-200 dark:bg-[#2A2520] dark:hover:bg-[#352F29]"
          >
            -5
          </button>
          <input
            type="range"
            min={40}
            max={220}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            aria-label="Andamento em BPM"
            className="flex-1 accent-amber-700 cursor-pointer"
          />
          <button
            type="button"
            onClick={() => setBpm((b) => Math.min(220, b + 5))}
            className="px-2.5 py-1 rounded-lg font-mono text-sm font-bold bg-stone-100 hover:bg-stone-200 dark:bg-[#2A2520] dark:hover:bg-[#352F29]"
          >
            +5
          </button>
          <div className="font-mono text-sm font-bold w-20 text-right">
            {bpm} <span className="text-xs font-normal opacity-60">BPM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
