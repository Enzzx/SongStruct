import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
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
    <div className="my-5 rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] transition-colors">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
      >
        <div>
          <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Aprofundamento
          </span>
          <span className="font-serif font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100">
            {title}
          </span>
        </div>
        {expanded ? (
          <ChevronDown className="w-4 h-4 shrink-0 text-stone-500" />
        ) : (
          <ChevronRight className="w-4 h-4 shrink-0 text-stone-500" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-3 text-sm leading-relaxed border-t border-stone-200/80 text-stone-700 dark:border-white/[0.08] dark:text-stone-300 space-y-3">
          {paragraphs.map((p, idx) => (
            <p key={idx} className="max-w-[66ch]">
              <RichText text={p} onOpenDictionary={onOpenDictionary} />
            </p>
          ))}
          {formula && (
            <div className="font-mono text-xs sm:text-sm text-center py-2.5 px-3 rounded-lg font-semibold bg-[var(--bg-elevated)] text-stone-900 border border-stone-200/80 dark:text-amber-300 dark:border-white/[0.08]">
              {formula}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
