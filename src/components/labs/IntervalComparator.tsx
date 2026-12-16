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
    <div className="my-6 rounded-xl border p-4 sm:p-5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="font-serif font-bold text-base sm:text-lg">{title}</h4>

        <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
          <button
            type="button"
            onClick={() => setPlaybackMode('melodic')}
            className={`text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${
              playbackMode === 'melodic'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            Melódico (1→2)
          </button>
          <button
            type="button"
            onClick={() => setPlaybackMode('harmonic')}
            className={`text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${
              playbackMode === 'harmonic'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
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
