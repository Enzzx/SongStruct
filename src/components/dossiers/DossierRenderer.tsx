import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, Volume2 } from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { CHAPTER_BY_ID } from '../../data/volumes';
import type { DossierInteractiveConcept, GenreDossier } from '../../types/curriculum';
import { ChordXRay } from '../labs/ChordXRay';
import { InteractiveFretboard } from '../labs/InteractiveFretboard';
import { MetronomeWidget } from '../labs/MetronomeWidget';
import { ProgressionPlayer } from '../labs/ProgressionPlayer';
import { ExerciseCard } from '../reader/ExerciseCard';
import { RichText } from '../reader/RichText';

type DossierTab = 'overview' | 'lab' | 'practice';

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
  const [activeTab, setActiveTab] = useState<DossierTab>('overview');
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
    setActiveTab('overview');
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

  const tabs: Array<{ id: DossierTab; label: string }> = [
    { id: 'overview', label: 'Visão & Linhagem' },
    { id: 'lab', label: 'Laboratório Sonoro' },
    { id: 'practice', label: `Faixas & Prática (${dossier.exercises.length})` }
  ];

  return (
    <article className="space-y-8">
      {/* Cabeçalho Limpo */}
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToIndex}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Todos os Dossiês
          </button>

          <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
            {dossier.era} · {dossier.difficultyRange}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            {dossier.name}
          </h1>
          <p className="max-w-[66ch] text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-400">
            {dossier.tagline}
          </p>
        </div>

        <div className="space-y-3 max-w-[66ch]">
          {dossier.overview
            .split('\n\n')
            .filter((p) => p.trim().length > 0)
            .map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-[15.5px] leading-[1.75] text-stone-800 dark:text-stone-200"
              >
                <RichText text={paragraph} onOpenDictionary={onOpenDictionary} />
              </p>
            ))}
        </div>

        {/* Pré-requisitos clicáveis */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            Pré-requisitos:
          </span>
          {dossier.prerequisiteChapterIds.map((chId) => {
            const ch = CHAPTER_BY_ID[chId];
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onSelectChapter(chId)}
                className="text-xs font-mono px-2.5 py-1 rounded-md border transition-colors border-stone-200/80 bg-[var(--bg-surface)] hover:border-amber-700/50 text-stone-700 dark:border-white/[0.08] dark:hover:border-amber-500/50 dark:text-stone-300"
              >
                {ch ? `${ch.code} · ${ch.title}` : chId}
              </button>
            );
          })}
        </div>
      </header>

      {/* Navegação por Abas */}
      <div
        role="tablist"
        aria-label="Seções do dossiê"
        className="flex flex-wrap gap-6 border-b border-stone-200/80 dark:border-white/[0.08]"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                isActive
                  ? 'border-amber-700 text-stone-900 dark:border-amber-500 dark:text-stone-100'
                  : 'border-transparent text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Aba 1: Visão & Linhagem */}
      {activeTab === 'overview' && (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold">DNA Teórico</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {dossier.theoreticalDNA.map((dna) => {
                const ch = CHAPTER_BY_ID[dna.linkedChapterId];
                return (
                  <div
                    key={dna.title}
                    className="p-4 rounded-xl border flex flex-col justify-between gap-2.5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]"
                  >
                    <div>
                      <h3 className="font-serif font-bold text-base mb-1">{dna.title}</h3>
                      <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                        {dna.summary}
                      </p>
                    </div>
                    {ch && (
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectChapter(ch.id)}
                          className="text-xs font-mono text-amber-800 hover:underline dark:text-amber-400"
                        >
                          {ch.code} — {ch.title} →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold">
              Linhagem &amp; Artistas que Moldaram o Gênero
            </h2>

            <div className="space-y-3">
              {dossier.pioneersAndInfluences.map((pioneer) => {
                const isOpen = Boolean(expandedPioneers[pioneer.artist]);
                return (
                  <div
                    key={pioneer.artist}
                    className="rounded-xl border bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]"
                  >
                    <button
                      type="button"
                      onClick={() => togglePioneer(pioneer.artist)}
                      aria-expanded={isOpen}
                      className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                          {pioneer.period} · {pioneer.roleInGenre}
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold">
                          {pioneer.artist}
                        </h3>
                      </div>
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 shrink-0 mt-1 text-stone-500" />
                      ) : (
                        <ChevronRight className="w-4 h-4 shrink-0 mt-1 text-stone-500" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-stone-200/70 dark:border-white/[0.07] space-y-4">
                        <p className="max-w-[66ch] text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                          <RichText
                            text={pioneer.theoreticalImpact}
                            onOpenDictionary={onOpenDictionary}
                          />
                        </p>

                        <div className="space-y-2 pt-1">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            Faixas-Chave
                          </div>
                          <div className="divide-y divide-stone-200/70 dark:divide-white/[0.07] rounded-lg border border-stone-200/70 dark:border-white/[0.07] bg-[var(--bg-elevated)]">
                            {pioneer.keyTracks.map((track) => (
                              <div
                                key={`${track.title}-${track.year}`}
                                className="px-3.5 py-2.5 space-y-0.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-medium text-xs sm:text-sm text-stone-900 dark:text-stone-100">
                                    {track.title}
                                  </span>
                                  <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                    {track.year}
                                  </span>
                                </div>
                                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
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
        </div>
      )}

      {/* Aba 2: Laboratório Sonoro */}
      {activeTab === 'lab' && (
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-bold">
              {dossier.signatureFretboardLab.title}
            </h2>
            <p className="max-w-[66ch] text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              <RichText
                text={dossier.signatureFretboardLab.description}
                onOpenDictionary={onOpenDictionary}
              />
            </p>
            <InteractiveFretboard preset={dossier.signatureFretboardLab.preset} />
          </div>

          <ProgressionPlayer
            title="Progressões Assinatura"
            progressions={dossier.progressions}
          />

          {dossier.featuredTimeSignature && (
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-bold">
                {dossier.featuredTimeSignature.title}
              </h3>
              <p className="max-w-[66ch] text-sm text-stone-600 dark:text-stone-400">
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

          {dossier.chordsToInspect && dossier.chordsToInspect.length > 0 && (
            <ChordXRay
              title="Acordes Característicos"
              chords={dossier.chordsToInspect}
            />
          )}
        </div>
      )}

      {/* Aba 3: Faixas & Prática */}
      {activeTab === 'practice' && (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold">Anatomia de Faixas Emblemáticas</h2>

            <div className="space-y-4">
              {dossier.trackBreakdowns.map((item) => {
                const key = `${item.artist}-${item.track}`;
                const isPlayingThis = activeConceptKey === key;

                return (
                  <div
                    key={key}
                    className="rounded-xl border p-5 space-y-3 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                          {item.artist} · {item.year}
                        </div>
                        <h3 className="font-serif text-xl font-bold">{item.track}</h3>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-stone-200/70 dark:border-white/[0.07] text-stone-700 dark:text-stone-300">
                        {item.keyAndMeter}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-stone-800 dark:text-stone-200 max-w-[66ch]">
                      <RichText text={item.whyItMatters} onOpenDictionary={onOpenDictionary} />
                    </p>

                    <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400 max-w-[66ch]">
                      {item.musicalAnatomy.map((point, idx) => (
                        <li key={idx}>
                          <RichText text={point} onOpenDictionary={onOpenDictionary} />
                        </li>
                      ))}
                    </ul>

                    {item.interactiveConcept && (
                      <div className="pt-3 border-t border-stone-200/70 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => playTrackConcept(key, item.interactiveConcept!)}
                          className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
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
                                  : 'bg-[var(--bg-elevated)] border-stone-200/80 dark:border-white/[0.08]'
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

          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold">
              Técnicas Idiomáticas &amp; Exercícios
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border p-5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
              {dossier.idiomaticTechniques.map((tech) => {
                const linked = tech.linkedChapterId
                  ? CHAPTER_BY_ID[tech.linkedChapterId]
                  : undefined;
                return (
                  <div key={tech.name} className="space-y-1">
                    <div className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                      {tech.name}
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      {tech.description}
                    </p>
                    {linked && (
                      <button
                        type="button"
                        onClick={() => onSelectChapter(linked.id)}
                        className="text-xs font-mono text-amber-800 hover:underline dark:text-amber-400"
                      >
                        {linked.code} · {linked.title} →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 pt-1">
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
        </div>
      )}
    </article>
  );
}
