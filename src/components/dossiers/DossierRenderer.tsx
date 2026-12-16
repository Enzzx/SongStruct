import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Disc3,
  Headphones,
  History,
  Music,
  Volume2
} from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { CHAPTER_BY_ID } from '../../data/volumes';
import type { DossierInteractiveConcept, GenreDossier } from '../../types/curriculum';
import { ChordXRay } from '../labs/ChordXRay';
import { InteractiveFretboard } from '../labs/InteractiveFretboard';
import { MetronomeWidget } from '../labs/MetronomeWidget';
import { ProgressionPlayer } from '../labs/ProgressionPlayer';
import { ExerciseCard } from '../reader/ExerciseCard';
import { RichText } from '../reader/RichText';

interface DossierRendererProps {
  dossier: GenreDossier;
  onBackToIndex: () => void;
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
  onBackToIndex,
  onSelectChapter,
  onOpenDictionary,
  isChecklistDone,
  onToggleChecklist,
  getExerciseCompletion
}: DossierRendererProps) {
  const [expandedPioneers, setExpandedPioneers] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(dossier.pioneersAndInfluences.map((p, idx) => [p.artist, idx === 0]))
  );
  const [activeConceptKey, setActiveConceptKey] = useState<string | null>(null);
  const [activeConceptChordIdx, setActiveConceptChordIdx] = useState<number | null>(null);

  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  const clearConceptTimers = () => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current.clear();
  };

  useEffect(() => {
    setExpandedPioneers(
      Object.fromEntries(dossier.pioneersAndInfluences.map((p, idx) => [p.artist, idx === 0]))
    );
    clearConceptTimers();
    setActiveConceptKey(null);
    setActiveConceptChordIdx(null);
  }, [dossier]);

  useEffect(() => {
    return () => clearConceptTimers();
  }, []);

  const togglePioneer = (artist: string) => {
    setExpandedPioneers((prev) => ({ ...prev, [artist]: !prev[artist] }));
  };

  const playTrackConcept = (trackKey: string, concept: DossierInteractiveConcept) => {
    clearConceptTimers();
    setActiveConceptKey(trackKey);

    const stepMs = Math.max(550, Math.round((60000 / Math.max(40, concept.bpm)) * 2));
    concept.midiChords.forEach((chord, idx) => {
      const t = setTimeout(() => {
        timersRef.current.delete(t);
        setActiveConceptChordIdx(idx);
        guitarSynth.playChord(chord.midiNotes, 'strum-down', 28, 1.7);
      }, idx * stepMs);
      timersRef.current.add(t);
    });

    const endTimer = setTimeout(() => {
      timersRef.current.delete(endTimer);
      setActiveConceptKey(null);
      setActiveConceptChordIdx(null);
    }, concept.midiChords.length * stepMs + 700);
    timersRef.current.add(endTimer);
  };

  return (
    <article className="space-y-9">
      {/* Cabeçalho Editorial */}
      <header className="pb-6 border-b border-stone-300/60 dark:border-[#332D27] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToIndex}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold opacity-75 hover:opacity-100"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Todos os Dossiês
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 dark:bg-[#24201C] dark:text-stone-300">
              {dossier.era}
            </span>
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-amber-700/15 text-amber-800 dark:text-amber-300">
              {dossier.difficultyRange}
            </span>
          </div>
        </div>

        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            {dossier.name}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-300">
            {dossier.tagline}
          </p>
        </div>

        <div className="space-y-3">
          {dossier.overview
            .split('\n\n')
            .filter((p) => p.trim().length > 0)
            .map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-[15.5px] leading-relaxed text-stone-800 dark:text-stone-200"
              >
                <RichText text={paragraph} onOpenDictionary={onOpenDictionary} />
              </p>
            ))}
        </div>

        {/* Pré-requisitos clicáveis */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold">
            Pré-requisitos na Trilha:
          </span>
          {dossier.prerequisiteChapterIds.map((chId) => {
            const ch = CHAPTER_BY_ID[chId];
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onSelectChapter(chId)}
                className="text-xs font-mono px-2.5 py-1 rounded-md border transition-colors border-stone-200 bg-white hover:border-amber-700 text-stone-700 dark:border-[#3A342E] dark:bg-[#24201C] dark:hover:border-amber-500 dark:text-stone-300"
              >
                {ch ? `${ch.code} • ${ch.title}` : chId}
              </button>
            );
          })}
        </div>
      </header>

      {/* 1. DNA Teórico */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">DNA Teórico do Gênero</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {dossier.theoreticalDNA.map((dna) => {
            const ch = CHAPTER_BY_ID[dna.linkedChapterId];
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
                      Base teórica: {ch.code} — {ch.title}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Linhagem & Bandas que Moldaram o Gênero */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          <h2 className="font-serif text-2xl font-bold">
            Linhagem &amp; Artistas que Moldaram o Gênero
          </h2>
        </div>

        <div className="relative pl-5 border-l-2 border-amber-700/30 dark:border-amber-500/30 space-y-4">
          {dossier.pioneersAndInfluences.map((pioneer) => {
            const isOpen = Boolean(expandedPioneers[pioneer.artist]);
            return (
              <div
                key={pioneer.artist}
                className="relative rounded-2xl border bg-white border-stone-200 dark:bg-[#1E1B18] dark:border-[#332D27]"
              >
                <span
                  className="absolute -left-[27px] top-5 w-3 h-3 rounded-full bg-amber-700 dark:bg-amber-500 ring-4 ring-[var(--bg-page)]"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => togglePioneer(pioneer.artist)}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-600/15 text-amber-800 dark:text-amber-300">
                        {pioneer.period}
                      </span>
                      <span className="text-xs opacity-75">{pioneer.roleInGenre}</span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold">
                      {pioneer.artist}
                    </h3>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 shrink-0 mt-1 opacity-65" />
                  ) : (
                    <ChevronRight className="w-4 h-4 shrink-0 mt-1 opacity-65" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-stone-200 dark:border-[#332D27] space-y-4">
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      <RichText
                        text={pioneer.theoreticalImpact}
                        onOpenDictionary={onOpenDictionary}
                      />
                    </p>

                    <div className="space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-400">
                        Faixas-Chave para Analisar
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {pioneer.keyTracks.map((track) => (
                          <div
                            key={`${track.title}-${track.year}`}
                            className="p-3 rounded-xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#332D27]"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-semibold text-xs sm:text-sm">
                                {track.title}
                              </span>
                              <span className="font-mono text-[11px] opacity-65">
                                {track.year}
                              </span>
                            </div>
                            <p className="text-xs opacity-80 leading-relaxed">
                              {track.whatToListenFor}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Laboratório Interativo do Gênero */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Music className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          <h2 className="font-serif text-2xl font-bold">Laboratório Interativo do Gênero</h2>
        </div>

        {/* Braço assinatura do gênero */}
        <div className="space-y-2">
          <h3 className="font-serif text-lg font-bold">
            {dossier.signatureFretboardLab.title}
          </h3>
          <p className="text-sm opacity-90 leading-relaxed">
            <RichText
              text={dossier.signatureFretboardLab.description}
              onOpenDictionary={onOpenDictionary}
            />
          </p>
          <InteractiveFretboard preset={dossier.signatureFretboardLab.preset} />
        </div>

        {/* Progressões tocáveis com graus romanos e levada */}
        <ProgressionPlayer
          title="Laboratório Harmônico • Progressões Assinatura"
          progressions={dossier.progressions}
        />

        {/* Metrônomo na métrica do gênero */}
        {dossier.featuredTimeSignature && (
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold">
              {dossier.featuredTimeSignature.title}
            </h3>
            <p className="text-sm opacity-90">
              <RichText
                text={dossier.featuredTimeSignature.description}
                onOpenDictionary={onOpenDictionary}
              />
            </p>
            <MetronomeWidget
              title={`Metrônomo (${dossier.featuredTimeSignature.timeSignature.label ?? ''})`}
              defaultBpm={dossier.featuredTimeSignature.defaultBpm}
              initialTimeSignature={dossier.featuredTimeSignature.timeSignature}
            />
          </div>
        )}

        {/* Raio-X dos acordes */}
        {dossier.chordsToInspect && dossier.chordsToInspect.length > 0 && (
          <ChordXRay
            title="Raio-X dos Acordes Característicos"
            chords={dossier.chordsToInspect}
          />
        )}
      </section>

      {/* 4. Anatomia de Faixas Emblemáticas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Headphones className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          <h2 className="font-serif text-2xl font-bold">Anatomia de Faixas Emblemáticas</h2>
        </div>

        <div className="space-y-4">
          {dossier.trackBreakdowns.map((item) => {
            const key = `${item.artist}-${item.track}`;
            const isPlayingThis = activeConceptKey === key;

            return (
              <div
                key={key}
                className="rounded-2xl border p-5 space-y-3 bg-white border-stone-200 shadow-sm dark:bg-[#1E1B18] dark:border-[#332D27]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="font-bold text-amber-700 dark:text-amber-400">
                        {item.artist}
                      </span>
                      <span>•</span>
                      <span className="opacity-70">{item.year}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold">{item.track}</h3>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#F4EFE6] text-stone-800 dark:bg-[#26221E] dark:text-stone-200">
                    {item.keyAndMeter}
                  </span>
                </div>

                <p className="text-sm font-medium opacity-90">
                  <RichText text={item.whyItMatters} onOpenDictionary={onOpenDictionary} />
                </p>

                <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed opacity-85">
                  {item.musicalAnatomy.map((point, idx) => (
                    <li key={idx}>
                      <RichText text={point} onOpenDictionary={onOpenDictionary} />
                    </li>
                  ))}
                </ul>

                {item.interactiveConcept && (
                  <div className="pt-2 border-t border-stone-200 dark:border-[#332D27] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => playTrackConcept(key, item.interactiveConcept!)}
                      className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      {item.interactiveConcept.label}
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.interactiveConcept.midiChords.map((mc, cIdx) => (
                        <span
                          key={`${mc.label}-${cIdx}`}
                          className={`font-mono text-xs px-2 py-0.5 rounded border transition-colors ${
                            isPlayingThis && activeConceptChordIdx === cIdx
                              ? 'bg-amber-600 border-amber-500 text-white font-bold'
                              : 'bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#3A342E]'
                          }`}
                        >
                          {mc.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Técnicas Idiomáticas & Exercícios Práticos */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Disc3 className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          <h2 className="font-serif text-2xl font-bold">
            Técnicas Idiomáticas &amp; Exercícios Práticos
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {dossier.idiomaticTechniques.map((tech) => {
            const linked = tech.linkedChapterId
              ? CHAPTER_BY_ID[tech.linkedChapterId]
              : undefined;
            return (
              <div
                key={tech.name}
                className="p-4 rounded-xl border flex flex-col justify-between gap-2 bg-[#F4EFE6] border-[#E5DCCD] dark:bg-[#1D1A17] dark:border-[#342E28]"
              >
                <div>
                  <div className="font-serif font-bold text-base mb-1">{tech.name}</div>
                  <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
                    {tech.description}
                  </p>
                </div>
                {linked && (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(linked.id)}
                    className="self-start text-xs font-mono text-amber-800 hover:underline dark:text-amber-400"
                  >
                    Estudar técnica em: {linked.code} • {linked.title}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-3 pt-2">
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
        </div>
      </section>
    </article>
  );
}
