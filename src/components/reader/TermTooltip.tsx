import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { CATEGORY_LABELS, GLOSSARY_BY_ID } from '../../data/glossary';

interface TermTooltipProps {
  termId: string;
  children?: React.ReactNode;
  onOpenDictionary?: (termId: string) => void;
}

export function TermTooltip({ termId, children, onOpenDictionary }: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const entry = GLOSSARY_BY_ID[termId];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!entry) {
    return <span>{children}</span>;
  }

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline font-medium border-b border-dotted transition-colors cursor-help rounded-sm px-0.5 text-amber-800 border-amber-700/70 hover:bg-amber-100/70 dark:text-amber-400 dark:border-amber-400/70 dark:hover:bg-amber-500/10"
      >
        {children || entry.term}
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 sm:w-80 p-4 rounded-xl shadow-xl border text-left block bg-white border-stone-200 text-stone-800 dark:bg-[#221F1B] dark:border-[#3A342E] dark:text-stone-100"
        >
          <span className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-serif font-bold text-base">{entry.term}</span>
            {entry.symbol && (
              <span className="font-mono text-xs px-2 py-0.5 rounded-md font-semibold bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                {entry.symbol}
              </span>
            )}
          </span>

          <span className="block text-xs leading-relaxed mb-2.5 text-stone-600 dark:text-stone-300">
            {entry.shortDefinition}
          </span>

          {entry.formula && (
            <span className="block font-mono text-[11px] px-2.5 py-1.5 rounded-lg mb-2.5 bg-[#FAF8F5] text-stone-700 border border-stone-200 dark:bg-[#171411] dark:text-amber-300 dark:border-[#332D27]">
              {entry.formula}
            </span>
          )}

          <span className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200 dark:border-[#332D27]">
            <span className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-emerald-800 dark:text-emerald-400">
                {CATEGORY_LABELS[entry.category]}
              </span>
              {onOpenDictionary && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(false);
                    onOpenDictionary(entry.id);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] underline opacity-75 hover:opacity-100"
                >
                  <BookOpen className="w-3 h-3" />
                  Dicionário
                </button>
              )}
            </span>

            {entry.audioExample && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (entry.audioExample) {
                    guitarSynth.playAudioExample(entry.audioExample);
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Ouvir
              </button>
            )}
          </span>
        </span>
      )}
    </span>
  );
}
