import { Headphones } from 'lucide-react';
import { CHAPTER_OUTLINE_BY_ID } from '../../data/bookOutline';
import type { GenreDossier } from '../../types/curriculum';
import { ChordXRay } from '../labs/ChordXRay';
import { MetronomeWidget } from '../labs/MetronomeWidget';
import { ProgressionPlayer } from '../labs/ProgressionPlayer';
import { ExerciseCard } from '../reader/ExerciseCard';
import { RichText } from '../reader/RichText';

interface DossierRendererProps {
  dossier: GenreDossier;
  onSelectChapter: (chapterId: string) => void;
  onOpenDictionary: (termId: string) => void;
  isChecklistDone: (exerciseId: string, itemIndex: number) => boolean;
  onToggleChecklist: (exerciseId: string, itemIndex: number) => void;
  getExerciseCompletion: (
    exerciseId: string,
    totalItems: number
  ) => { done: number; total: number; isComplete: boolean };
}

export function DossierRenderer({
  dossier,
  onSelectChapter,
  onOpenDictionary,
  isChecklistDone,
  onToggleChecklist,
  getExerciseCompletion
}: DossierRendererProps) {
  return (
    <article className="space-y-8">
      <header className="pb-6 border-b border-stone-300/60 dark:border-[#332D27]">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-700/15 text-amber-800 dark:text-amber-300 font-bold">
            Dossiê de Gênero
          </span>
          {dossier.prerequisiteChapterIds.map((chId) => {
            const ch = CHAPTER_OUTLINE_BY_ID[chId];
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onSelectChapter(chId)}
                className="text-xs font-mono px-2.5 py-1 rounded-md border transition-colors border-stone-200 bg-white hover:border-amber-700 text-stone-700 dark:border-[#3A342E] dark:bg-[#24201C] dark:hover:border-amber-500 dark:text-stone-300"
              >
                {ch ? `Cap. ${ch.number} • ${ch.title}` : chId}
              </button>
            );
          })}
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {dossier.name}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-300">
          {dossier.tagline}
        </p>
      </header>

      {/* DNA Teórico */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">DNA Teórico do Gênero</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {dossier.theoreticalDNA.map((dna) => {
            const ch = CHAPTER_OUTLINE_BY_ID[dna.linkedChapterId];
            return (
              <div
                key={dna.title}
                className="p-4 rounded-xl border flex flex-col justify-between gap-2 bg-white border-stone-200 dark:bg-[#1E1B18] dark:border-[#332D27]"
              >
                <div>
                  <h3 className="font-serif font-bold text-base mb-1">{dna.title}</h3>
                  <p className="text-sm leading-relaxed opacity-85">{dna.summary}</p>
                </div>
                {ch && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(ch.id)}
                      className="text-xs font-mono text-amber-700 hover:underline dark:text-amber-400"
                    >
                      Base teórica: Cap. {ch.number} — {ch.title}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Técnicas Idiomáticas */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Técnicas Idiomáticas no Violão</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {dossier.idiomaticTechniques.map((tech) => (
            <div
              key={tech.name}
              className="p-4 rounded-xl border bg-[#F4EFE6] border-[#E5DCCD] dark:bg-[#1D1A17] dark:border-[#342E28]"
            >
              <div className="font-serif font-bold text-base mb-1">{tech.name}</div>
              <p className="text-xs sm:text-sm opacity-85 leading-relaxed">{tech.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Laboratório de Métrica */}
      {dossier.featuredTimeSignature && (
        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-bold">
            {dossier.featuredTimeSignature.title}
          </h2>
          <p className="text-sm opacity-90">
            <RichText
              text={dossier.featuredTimeSignature.description}
              onOpenDictionary={onOpenDictionary}
            />
          </p>
          <MetronomeWidget
            title="Sequenciador Assimétrico (7/8)"
            defaultBpm={dossier.featuredTimeSignature.defaultBpm}
            initialTimeSignature={dossier.featuredTimeSignature.timeSignature}
          />
        </section>
      )}

      {/* Progressões Tocáveis */}
      <ProgressionPlayer
        title="Laboratório Harmônico • Progressões do Gênero"
        progressions={dossier.progressions}
      />

      {/* Raio-X dos Acordes Idiomáticos */}
      {dossier.chordsToInspect && dossier.chordsToInspect.length > 0 && (
        <ChordXRay
          title="Raio-X dos Acordes com Cordas Soltas"
          chords={dossier.chordsToInspect}
        />
      )}

      {/* Exercícios Aplicados */}
      {dossier.exercises.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold">Desafios Práticos do Dossiê</h2>
          {dossier.exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              isChecklistDone={isChecklistDone}
              onToggleChecklist={onToggleChecklist}
              getExerciseCompletion={getExerciseCompletion}
              onSelectChapter={onSelectChapter}
              onOpenDictionary={onOpenDictionary}
              showInlineMetronome={false}
            />
          ))}
        </section>
      )}

      {/* Referências para Ouvir & Analisar */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Headphones className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          <h2 className="font-serif text-2xl font-bold">Referências para Ouvir &amp; Analisar</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {dossier.listeningReferences.map((ref) => (
            <div
              key={ref.artist}
              className="p-4 rounded-xl border bg-white border-stone-200 dark:bg-[#1E1B18] dark:border-[#332D27]"
            >
              <div className="font-serif font-bold text-base">{ref.artist}</div>
              <div className="font-mono text-xs text-amber-700 dark:text-amber-400 mb-2">
                {ref.track}
              </div>
              <p className="text-xs leading-relaxed opacity-85">{ref.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
