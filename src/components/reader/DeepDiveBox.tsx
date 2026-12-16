import { useState } from 'react';
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';
import { RichText } from './RichText';

interface DeepDiveBoxProps {
  title: string;
  paragraphs: string[];
  formula?: string;
  onOpenDictionary?: (termId: string) => void;
}

export function DeepDiveBox({
  title,
  paragraphs,
  formula,
  onOpenDictionary
}: DeepDiveBoxProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="my-6 rounded-xl border transition-colors bg-[#F4EFE6] border-[#E5DCCD] dark:bg-[#1D1A17] dark:border-[#342E28]">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
      >
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 rounded-lg bg-amber-700/10 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <span className="block text-[11px] uppercase tracking-wider font-semibold text-amber-800 dark:text-amber-400">
              Aprofundamento Técnico
            </span>
            <span className="font-serif font-bold text-sm sm:text-base">{title}</span>
          </div>
        </div>
        {expanded ? (
          <ChevronDown className="w-4 h-4 shrink-0 opacity-70" />
        ) : (
          <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-3 text-sm leading-relaxed border-t border-[#E5DCCD] text-stone-700 dark:border-[#342E28] dark:text-stone-300 space-y-3">
          {paragraphs.map((p, idx) => (
            <p key={idx}>
              <RichText text={p} onOpenDictionary={onOpenDictionary} />
            </p>
          ))}
          {formula && (
            <div className="font-mono text-center py-2.5 px-3 rounded-lg font-bold bg-white text-stone-900 border border-[#E5DCCD] dark:bg-[#141210] dark:text-amber-300 dark:border-[#342E28]">
              {formula}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
