import { X } from 'lucide-react';
import type { ChapterOutlineItem } from '../../types/curriculum';

interface RoadmapModalProps {
  chapter: ChapterOutlineItem | null;
  onClose: () => void;
}

export function RoadmapModal({ chapter, onClose }: RoadmapModalProps) {
  if (!chapter) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="roadmap-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border p-6 shadow-2xl bg-white border-stone-200 text-stone-900 dark:bg-[#1E1B18] dark:border-[#3A342E] dark:text-stone-100"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold">
              Capítulo {chapter.number} • Roteiro Previsto
            </span>
            <h3 id="roadmap-modal-title" className="font-serif text-2xl font-bold mt-0.5">
              {chapter.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-1.5 rounded-lg hover:bg-stone-500/15"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm leading-relaxed my-4">
          <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#26221E]">
            <strong className="block text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
              Foco Teórico
            </strong>
            {chapter.theory}
          </div>
          <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#26221E]">
            <strong className="block text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
              Foco Prático no Violão
            </strong>
            {chapter.practice}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl font-semibold text-sm bg-amber-700 hover:bg-amber-800 text-white transition-colors"
        >
          Entendi, voltar ao estudo
        </button>
      </div>
    </div>
  );
}
