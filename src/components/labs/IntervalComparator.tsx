import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import type { IntervalComparatorItem } from '../../types/curriculum';

interface IntervalComparatorProps {
  title?: string;
  items: IntervalComparatorItem[];
}

export function IntervalComparator({
  title = 'Comparador Auditivo',
  items
}: IntervalComparatorProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [playbackMode, setPlaybackMode] = useState<'melodic' | 'harmonic'>('melodic');

  const handlePlay = (item: IntervalComparatorItem) => {
    setActiveId(item.id);
    if (playbackMode === 'harmonic') {
      guitarSynth.playChord(item.midiNotes, 'strum-down', 8, 1.6);
    } else {
      guitarSynth.playSequence(item.midiNotes, 460, 1.3);
    }
    setTimeout(() => {
      setActiveId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <div className="my-6 rounded-2xl border p-4 sm:p-5 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs uppercase tracking-wider font-bold text-amber-800 dark:text-amber-400">
          {title}
        </span>

        <div className="inline-flex rounded-lg p-0.5 border border-stone-300/60 dark:border-[#3A342E]">
          <button
            type="button"
            onClick={() => setPlaybackMode('melodic')}
            className={`text-[11px] px-2.5 py-1 rounded-md font-semibold transition-colors ${
              playbackMode === 'melodic'
                ? 'bg-stone-800 text-white dark:bg-amber-600'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            Melódico (1→2)
          </button>
          <button
            type="button"
            onClick={() => setPlaybackMode('harmonic')}
            className={`text-[11px] px-2.5 py-1 rounded-md font-semibold transition-colors ${
              playbackMode === 'harmonic'
                ? 'bg-stone-800 text-white dark:bg-amber-600'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            Harmônico (Juntas)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handlePlay(item)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                active
                  ? 'bg-amber-50 border-amber-600 dark:bg-amber-600/20 dark:border-amber-500'
                  : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/50 dark:bg-[#26221E] dark:border-[#3A342E] dark:hover:border-amber-500/50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm">{item.label}</span>
                <Volume2
                  className={`w-4 h-4 ${
                    active ? 'text-amber-600 animate-pulse' : 'opacity-60'
                  }`}
                />
              </div>
              <div className="font-mono text-sm font-bold text-amber-700 dark:text-amber-400">
                {item.notesLabel}
              </div>
              <div className="text-xs opacity-65 mt-0.5">{item.detail}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
