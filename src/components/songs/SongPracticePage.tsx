import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  FileCheck2,
  Repeat,
  Trash2,
  Upload
} from 'lucide-react';
import { CHAPTER_BY_ID } from '../../data/volumes';
import { matchesLocalTabFile } from '../../data/songs';
import type { GuidedSong, RealSongStudy, SongMeasureGuide } from '../../types/curriculum';
import { deleteSongTab, loadSongTab, saveSongTab } from '../../utils/tabStorage';
import { RichText } from '../reader/RichText';
import { AlphaTabPlayer, type AlphaTabScoreMeta } from './AlphaTabPlayer';

interface SyncedTabFile {
  fileName: string;
  bytes: Uint8Array;
  source: 'indexeddb' | 'local-folder';
}

interface SongPracticePageProps {
  song?: GuidedSong;
  realSong?: RealSongStudy;
  importedFile?: { name: string; bytes: Uint8Array } | null;
  dark: boolean;
  isSongCompleted: boolean;
  onToggleSongCompleted?: () => void;
  isChecklistDone: (exerciseId: string, itemIndex: number) => boolean;
  onToggleChecklist: (exerciseId: string, itemIndex: number) => void;
  onBackToIndex: () => void;
  onSelectChapter: (chapterId: string) => void;
  onOpenDictionary: (termId: string) => void;
  onImportLocalFile: (file: { name: string; bytes: Uint8Array }) => void;
}

export function SongPracticePage({
  song,
  realSong,
  importedFile,
  dark,
  isSongCompleted,
  onToggleSongCompleted,
  isChecklistDone,
  onToggleChecklist,
  onBackToIndex,
  onSelectChapter,
  onOpenDictionary,
  onImportLocalFile
}: SongPracticePageProps) {
  const [activeBar, setActiveBar] = useState(1);
  const [loopRange, setLoopRange] = useState<{ startBar: number; endBar: number } | null>(null);
  const [localMeta, setLocalMeta] = useState<AlphaTabScoreMeta | null>(null);

  const [syncedTab, setSyncedTab] = useState<SyncedTabFile | null>(null);
  const [isDraggingRealTab, setIsDraggingRealTab] = useState(false);
  const [realTabError, setRealTabError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const realFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveBar(1);
    setLoopRange(null);
    setLocalMeta(null);
    setRealTabError(null);
  }, [song?.id, realSong?.id, importedFile]);

  // Carrega automaticamente o .gp salvo no IndexedDB ou presente em local-tabs/ (em dev)
  useEffect(() => {
    if (!realSong) {
      setSyncedTab(null);
      return;
    }

    let cancelled = false;

    const resolveRealTab = async () => {
      const stored = await loadSongTab(realSong.id);
      if (cancelled) return;
      if (stored) {
        setSyncedTab({
          fileName: stored.fileName,
          bytes: stored.bytes,
          source: 'indexeddb'
        });
        return;
      }

      const isDev = Boolean(
        (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV
      );
      if (isDev) {
        try {
          const idxRes = await fetch('/@local-tabs/index.json');
          if (!idxRes.ok) {
            if (!cancelled) setSyncedTab(null);
            return;
          }
          const data = (await idxRes.json()) as { files?: string[] };
          const matched = data.files?.find((f) => matchesLocalTabFile(realSong, f));
          if (matched) {
            const fileRes = await fetch(`/@local-tabs/${encodeURIComponent(matched)}`);
            if (fileRes.ok) {
              const buf = await fileRes.arrayBuffer();
              if (!cancelled && buf.byteLength > 0) {
                setSyncedTab({
                  fileName: matched,
                  bytes: new Uint8Array(buf),
                  source: 'local-folder'
                });
                return;
              }
            }
          }
        } catch {
          // Sem pasta local-tabs ativa
        }
      }

      if (!cancelled) setSyncedTab(null);
    };

    void resolveRealTab();

    return () => {
      cancelled = true;
    };
  }, [realSong]);

  const activeGuides: SongMeasureGuide[] = realSong?.measureGuides ?? song?.measureGuides ?? [];

  const activeGuideIndex = useMemo(() => {
    if (activeGuides.length === 0) return -1;
    const found = activeGuides.findIndex(
      (g) => activeBar >= g.startBar && activeBar <= g.endBar
    );
    if (found >= 0) return found;
    return activeBar > (activeGuides[activeGuides.length - 1]?.endBar ?? 0)
      ? activeGuides.length - 1
      : 0;
  }, [activeGuides, activeBar]);

  const activeGuide =
    activeGuideIndex >= 0 ? activeGuides[activeGuideIndex] : undefined;

  const handleUploadNewLocal = async (file: File | undefined) => {
    if (!file) return;
    const buf = await file.arrayBuffer();
    if (buf.byteLength > 0) {
      onImportLocalFile({ name: file.name, bytes: new Uint8Array(buf) });
    }
  };

  const handleUploadForRealSong = async (file: File | undefined) => {
    if (!file || !realSong) return;
    setRealTabError(null);
    try {
      const buf = await file.arrayBuffer();
      if (buf.byteLength === 0) {
        setRealTabError('O arquivo selecionado está vazio.');
        return;
      }
      const bytes = new Uint8Array(buf);
      await saveSongTab(realSong.id, file.name, bytes);
      setSyncedTab({
        fileName: file.name,
        bytes,
        source: 'indexeddb'
      });
    } catch {
      setRealTabError('Não foi possível ler ou salvar este arquivo no navegador.');
    }
  };

  const handleRemoveSyncedTab = async () => {
    if (!realSong) return;
    await deleteSongTab(realSong.id);
    setSyncedTab(null);
  };

  if (!song && !realSong && !importedFile) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={onBackToIndex}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Voltar ao Repertório
        </button>

        <div className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-8 text-center space-y-4">
          <h1 className="font-serif text-2xl font-bold">Nenhum arquivo local carregado</h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-[48ch] mx-auto">
            Arquivos avulsos não ficam armazenados após recarregar a página. Selecione um arquivo
            novamente ou escolha uma música guiada da trilha.
          </p>
          <div className="flex justify-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".gp,.gp3,.gp4,.gp5,.gpx,.musicxml,.xml,.mxl,.tex"
              className="hidden"
              onChange={(e) => {
                void handleUploadNewLocal(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-amber-700 text-white hover:bg-amber-800"
            >
              <Upload className="w-4 h-4" />
              Abrir arquivo Guitar Pro
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeEntry = realSong ?? song;
  const checklistId = activeEntry ? `song-${activeEntry.id}` : '';
  const practiceSteps = realSong?.practiceSteps ?? song?.practiceSteps ?? [];

  return (
    <article className="space-y-8">
      {/* Cabeçalho */}
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToIndex}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Todas as Músicas
          </button>

          {activeEntry ? (
            <button
              type="button"
              onClick={onToggleSongCompleted}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                isSongCompleted
                  ? 'bg-emerald-700/10 border-emerald-700/30 text-emerald-800 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300'
                  : 'border-stone-200/90 text-stone-600 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isSongCompleted ? 'Música aprendida' : 'Marcar como aprendida'}
            </button>
          ) : (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".gp,.gp3,.gp4,.gp5,.gpx,.musicxml,.xml,.mxl,.tex"
                className="hidden"
                onChange={(e) => {
                  void handleUploadNewLocal(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-stone-200/90 text-stone-700 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300"
              >
                <Upload className="w-3.5 h-3.5" />
                Trocar arquivo
              </button>
            </div>
          )}
        </div>

        {realSong ? (
          <>
            <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
              Volume {realSong.volumeNumber} · Música Real · {realSong.keySignature} ·{' '}
              {realSong.timeSignatureLabel} · {realSong.bpm} BPM
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
              {realSong.title}{' '}
              <span className="font-normal text-stone-500 dark:text-stone-400">
                — {realSong.artist} ({realSong.year})
              </span>
            </h1>
            <p className="max-w-[66ch] text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
              <RichText text={realSong.whyThisSong} onOpenDictionary={onOpenDictionary} />
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                Capítulos aplicados:
              </span>
              {realSong.linkedChapterIds.map((chId) => {
                const ch = CHAPTER_BY_ID[chId];
                return (
                  <button
                    key={chId}
                    type="button"
                    onClick={() => onSelectChapter(chId)}
                    className="text-xs font-mono px-2.5 py-1 rounded-md border border-stone-200/80 bg-[var(--bg-surface)] hover:border-amber-700/50 text-stone-700 dark:border-white/[0.08] dark:text-stone-300 dark:hover:border-amber-500/50 transition-colors"
                  >
                    {ch ? `${ch.code} · ${ch.title}` : chId}
                  </button>
                );
              })}
            </div>
          </>
        ) : song ? (
          <>
            <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
              Volume {song.volumeNumber} · Estudo Integrado · {song.keySignature} ·{' '}
              {song.timeSignatureLabel} · {song.bpm} BPM · {song.tuningLabel}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
              {song.title}
            </h1>
            <p className="max-w-[66ch] text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              {song.composerOrOrigin} — {song.summary}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                Capítulos aplicados:
              </span>
              {song.linkedChapterIds.map((chId) => {
                const ch = CHAPTER_BY_ID[chId];
                return (
                  <button
                    key={chId}
                    type="button"
                    onClick={() => onSelectChapter(chId)}
                    className="text-xs font-mono px-2.5 py-1 rounded-md border border-stone-200/80 bg-[var(--bg-surface)] hover:border-amber-700/50 text-stone-700 dark:border-white/[0.08] dark:text-stone-300 dark:hover:border-amber-500/50 transition-colors"
                  >
                    {ch ? `${ch.code} · ${ch.title}` : chId}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
              Arquivo Local Importado
              {localMeta ? ` · ${localMeta.barCount} compassos · ${localMeta.tempo} BPM` : ''}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
              {localMeta?.title || importedFile?.name}
            </h1>
            {localMeta?.artist && (
              <p className="text-sm text-stone-600 dark:text-stone-400">{localMeta.artist}</p>
            )}
          </>
        )}
      </header>

      {/* Área do Player para Música Real (Dropzone quando não sincronizada, ou alphaTab quando carregada) */}
      {realSong ? (
        <div className="space-y-3">
          <input
            ref={realFileInputRef}
            type="file"
            accept=".gp,.gp3,.gp4,.gp5,.gpx,.musicxml,.xml,.mxl,.tex"
            className="hidden"
            onChange={(e) => {
              void handleUploadForRealSong(e.target.files?.[0]);
              e.target.value = '';
            }}
          />

          {syncedTab ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-emerald-700/25 bg-emerald-700/5 dark:border-emerald-500/25 dark:bg-emerald-500/10 text-xs">
                <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200">
                  <FileCheck2 className="w-4 h-4 shrink-0" />
                  <span>
                    Tablatura sincronizada:{' '}
                    <strong className="font-mono">{syncedTab.fileName}</strong>
                    <span className="opacity-75 ml-1.5">
                      (
                      {syncedTab.source === 'local-folder'
                        ? 'carregada de local-tabs/'
                        : 'salva localmente no navegador'}
                      )
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => realFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-stone-300/80 bg-[var(--bg-surface)] text-stone-700 hover:border-stone-500 dark:border-white/15 dark:text-stone-200"
                  >
                    <Upload className="w-3 h-3" />
                    Trocar .gp
                  </button>
                  {syncedTab.source === 'indexeddb' && (
                    <button
                      type="button"
                      onClick={() => void handleRemoveSyncedTab()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-red-300/70 text-red-700 hover:bg-red-50 dark:border-red-800/60 dark:text-red-300 dark:hover:bg-red-950/30"
                      title="Remover arquivo salvo deste navegador"
                    >
                      <Trash2 className="w-3 h-3" />
                      Remover
                    </button>
                  )}
                </div>
              </div>

              <AlphaTabPlayer
                fileBytes={syncedTab.bytes}
                fileName={syncedTab.fileName}
                preferredTrackHint={realSong.preferredTrackHint}
                dark={dark}
                loopRange={loopRange}
                onClearLoopRange={() => setLoopRange(null)}
                onActiveBarChange={setActiveBar}
                onScoreMetadata={setLocalMeta}
              />
            </>
          ) : (
            <section
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingRealTab(true);
              }}
              onDragLeave={() => setIsDraggingRealTab(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingRealTab(false);
                void handleUploadForRealSong(e.dataTransfer.files?.[0]);
              }}
              className={`rounded-xl border border-dashed p-6 sm:p-8 text-center space-y-4 transition-colors ${
                isDraggingRealTab
                  ? 'border-amber-700 bg-amber-700/5 dark:border-amber-500 dark:bg-amber-500/10'
                  : 'border-stone-300/90 bg-[var(--bg-surface)] dark:border-white/15'
              }`}
            >
              <div className="space-y-1.5 max-w-[56ch] mx-auto">
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  Sincronizar Guitar Pro (.gp / .gp5 / .gpx)
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold">
                  Carregue sua tablatura de {realSong.title}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  Por direitos autorais, o arquivo Guitar Pro da música original fica apenas no
                  seu dispositivo. Arraste o arquivo para cá (salvo automaticamente no seu
                  navegador via IndexedDB) ou, rodando localmente em <code className="font-mono">npm run dev</code>, salve em{' '}
                  <code className="font-mono">local-tabs/{realSong.localFilePrefix}-...gp5</code>.
                </p>
                {realTabError && (
                  <p className="text-xs text-red-700 dark:text-red-400 pt-1">{realTabError}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => realFileInputRef.current?.click()}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
              >
                <Upload className="w-4 h-4" />
                Selecionar arquivo Guitar Pro
              </button>
            </section>
          )}
        </div>
      ) : (
        <AlphaTabPlayer
          alphaTex={song?.alphaTex}
          fileBytes={importedFile?.bytes}
          fileName={importedFile?.name}
          dark={dark}
          loopRange={loopRange}
          onClearLoopRange={() => setLoopRange(null)}
          onActiveBarChange={setActiveBar}
          onScoreMetadata={setLocalMeta}
        />
      )}

      {/* Coach Teórico Sincronizado */}
      {activeEntry && activeGuide && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Guia Teórico · Compasso {activeBar}
                {realSong?.analysisStatus === 'synced'
                  ? ' · Análise sincronizada compasso a compasso'
                  : realSong?.analysisStatus === 'preliminary'
                  ? ' (Mapa preliminar — aguardando .gp íntegro para ajuste fino)'
                  : ''}
              </div>
              <h2 className="font-serif text-2xl font-bold">
                O que está acontecendo neste trecho
              </h2>
            </div>

            {/* Navegador rápido entre seções */}
            <div className="flex flex-wrap gap-1.5">
              {activeGuides.map((g, idx) => {
                const isCurrent = idx === activeGuideIndex;
                const isLooped =
                  loopRange?.startBar === g.startBar && loopRange?.endBar === g.endBar;

                return (
                  <button
                    key={`${g.startBar}-${g.endBar}`}
                    type="button"
                    onClick={() => {
                      setActiveBar(g.startBar);
                      setLoopRange({ startBar: g.startBar, endBar: g.endBar });
                    }}
                    className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-colors ${
                      isLooped || isCurrent
                        ? 'border-amber-700/50 bg-amber-700/10 text-amber-900 font-semibold dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-200'
                        : 'border-stone-200/80 text-stone-600 hover:border-stone-400 dark:border-white/[0.08] dark:text-stone-400'
                    }`}
                  >
                    Comp. {g.startBar}–{g.endBar}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                  {activeGuide.sectionLabel} · Compassos {activeGuide.startBar} a{' '}
                  {activeGuide.endBar}
                </div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-mono text-lg font-bold text-amber-800 dark:text-amber-400">
                    {activeGuide.chordSymbol}
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-stone-200/80 dark:border-white/[0.08] text-stone-700 dark:text-stone-300">
                    {activeGuide.romanNumeral}
                  </span>
                </div>
                <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  {activeGuide.conceptFocus}
                </div>
              </div>

              {(song || syncedTab) && (
                <button
                  type="button"
                  onClick={() => {
                    const alreadyLooped =
                      loopRange?.startBar === activeGuide.startBar &&
                      loopRange?.endBar === activeGuide.endBar;
                    setLoopRange(
                      alreadyLooped
                        ? null
                        : { startBar: activeGuide.startBar, endBar: activeGuide.endBar }
                    );
                  }}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors ${
                    loopRange?.startBar === activeGuide.startBar &&
                    loopRange?.endBar === activeGuide.endBar
                      ? 'bg-amber-700 border-amber-700 text-white dark:bg-amber-600 dark:border-amber-600'
                      : 'border-stone-200/90 text-stone-700 hover:border-amber-700/50 dark:border-white/[0.1] dark:text-stone-200'
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" />
                  {loopRange?.startBar === activeGuide.startBar &&
                  loopRange?.endBar === activeGuide.endBar
                    ? 'Loop neste trecho ativo'
                    : `Praticar em loop (${activeGuide.startBar}–${activeGuide.endBar})`}
                </button>
              )}
            </div>

            <p className="max-w-[66ch] text-sm sm:text-[15px] leading-[1.7] text-stone-800 dark:text-stone-200">
              <RichText text={activeGuide.coachingNote} onOpenDictionary={onOpenDictionary} />
            </p>

            {activeGuide.rightHandTip && (
              <div className="border-l-2 border-amber-700/50 dark:border-amber-500/50 pl-4 py-0.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                <strong className="text-stone-900 dark:text-stone-200">Mão direita / técnica: </strong>
                {activeGuide.rightHandTip}
              </div>
            )}
          </div>

          {/* Roteiro de Prática */}
          <div className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] p-5 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Roteiro Passo a Passo para Dominar a Música
            </div>
            <ul className="divide-y divide-stone-200/60 dark:divide-white/[0.06]">
              {practiceSteps.map((step, idx) => {
                const done = isChecklistDone(checklistId, idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => onToggleChecklist(checklistId, idx)}
                      className="w-full flex items-start gap-2.5 py-2.5 px-2 rounded-lg text-left text-sm transition-colors hover:bg-stone-900/[0.03] dark:hover:bg-white/[0.04]"
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 mt-0.5 shrink-0 text-stone-400 dark:text-stone-500" />
                      )}
                      <span
                        className={
                          done
                            ? 'line-through text-stone-500 dark:text-stone-400'
                            : 'text-stone-800 dark:text-stone-200'
                        }
                      >
                        {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
