import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { CHAPTER_BY_ID } from '../../data/volumes';
import { CATEGORY_LABELS, GLOSSARY_TERMS } from '../../data/glossary';
import type { TheoryCategory } from '../../types/curriculum';

interface DictionaryPageProps {
  initialTermId?: string;
  onSelectChapter: (chapterId: string) => void;
}

const ALL_CATEGORIES: Array<'todos' | TheoryCategory> = [
  'todos',
  'acustica',
  'braco',
  'harmonia',
  'ritmo',
  'tecnica'
];

export function DictionaryPage({ initialTermId, onSelectChapter }: DictionaryPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'todos' | TheoryCategory>('todos');

  useEffect(() => {
    if (!initialTermId) return;
    setCategory('todos');
    setQuery('');
    const el = document.getElementById(`term-card-${initialTermId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [initialTermId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat = category === 'todos' || item.category === category;
      const matchQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.shortDefinition.toLowerCase().includes(q) ||
        item.fullExplanation.toLowerCase().includes(q) ||
        (item.symbol ?? '').toLowerCase().includes(q) ||
        (item.formula ?? '').toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
          Dicionário Técnico
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-[62ch]">
          {GLOSSARY_TERMS.length} termos com símbolo musical, fórmula, aplicação direta
          no violão e áudio.
        </p>
      </header>

      {/* Busca e filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar termo, símbolo (♯, ♭, 7M) ou fórmula..."
            aria-label="Buscar no dicionário"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/40 bg-white border-stone-200 text-stone-900 dark:bg-[#1E1B18] dark:border-[#332D27] dark:text-stone-100"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`text-xs font-semibold px-3 py-2 rounded-xl transition-colors ${
                category === cat
                  ? 'bg-amber-700 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-[#26221E] dark:text-stone-300 dark:hover:bg-[#332D27]'
              }`}
            >
              {cat === 'todos' ? 'Todos' : CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Lista */}
      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl border text-center text-sm opacity-75 bg-white border-stone-200 dark:bg-[#1E1B18] dark:border-[#332D27]">
          Nenhum termo encontrado para "{query}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const isHighlighted = initialTermId === item.id;
            const relatedChapter = item.relatedChapterId
              ? CHAPTER_BY_ID[item.relatedChapterId]
              : undefined;

            return (
              <div
                key={item.id}
                id={`term-card-${item.id}`}
                className={`p-4 sm:p-5 rounded-xl border flex flex-col justify-between gap-3 transition-colors ${
                  isHighlighted
                    ? 'ring-2 ring-amber-600 border-amber-600 bg-amber-50/40 dark:bg-[#231E19]'
                    : 'bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <h3 className="font-serif text-lg font-bold">{item.term}</h3>
                    </div>
                    {item.symbol && (
                      <span className="font-mono text-xs px-2.5 py-1 rounded-lg font-bold bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                        {item.symbol}
                      </span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed opacity-90 mb-2.5">
                    {item.fullExplanation}
                  </p>

                  {item.formula && (
                    <div className="font-mono text-xs px-3 py-1.5 rounded-lg mb-2.5 bg-stone-100 text-stone-800 dark:bg-[#141210] dark:text-amber-300">
                      {item.formula}
                    </div>
                  )}

                  <div className="text-xs p-2.5 rounded-lg bg-[#FAF8F5] text-stone-700 dark:bg-[#26221E] dark:text-stone-300">
                    <strong className="text-amber-700 dark:text-amber-400">No violão: </strong>
                    {item.guitarTip}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-200/70 dark:border-[#332D27]">
                  {relatedChapter ? (
                    <button
                      type="button"
                      onClick={() => onSelectChapter(relatedChapter.id)}
                      className="inline-flex items-center gap-1 text-xs font-mono text-stone-600 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400"
                    >
                      {relatedChapter.code}: {relatedChapter.title}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <span />
                  )}

                  {item.audioExample && (
                    <button
                      type="button"
                      onClick={() => item.audioExample && guitarSynth.playAudioExample(item.audioExample)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Ouvir exemplo
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
