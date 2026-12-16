import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, FileCheck2, Upload } from 'lucide-react';
import { GUIDED_SONGS, REAL_SONG_STUDIES, matchesLocalTabFile } from '../../data/songs';
import type { GuidedSong, RealSongStudy } from '../../types/curriculum';
import { listStoredSongTabIds } from '../../utils/tabStorage';

interface SongsIndexPageProps {
  onSelectSong: (songId: string) => void;
  onSelectChapter: (chapterId: string) => void;
  onImportLocalFile: (file: { name: string; bytes: Uint8Array }) => void;
  isSongCompleted: (songId: string) => boolean;
}

const DIFFICULTY_LABELS: Record<GuidedSong['difficulty'], string> = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado'
};

export function SongsIndexPage({
  onSelectSong,
  onSelectChapter,
  onImportLocalFile,
  isSongCompleted
}: SongsIndexPageProps) {
  const [catalogMode, setCatalogMode] = useState<'real' | 'etudes'>('real');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | GuidedSong['difficulty']>('all');
  const [syncedIds, setSyncedIds] = useState<Set<string>>(() => new Set());
  const [localFolderFiles, setLocalFolderFiles] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    void listStoredSongTabIds().then((ids) => {
      if (active) setSyncedIds(new Set(ids));
    });

    const isDev = Boolean(
      (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV
    );
    if (isDev) {
      void fetch('/@local-tabs/index.json')
        .then((res) => (res.ok ? res.json() : { files: [] }))
        .then((data: { files?: string[] }) => {
          if (active && Array.isArray(data.files)) {
            setLocalFolderFiles(data.files);
          }
        })
        .catch(() => {
          // Sem arquivos em local-tabs/
        });
    }
    return () => {
      active = false;
    };
  }, []);

  const hasLocalTabFor = (song: RealSongStudy): boolean => {
    if (syncedIds.has(song.id)) return true;
    return localFolderFiles.some((name) => matchesLocalTabFile(song, name));
  };

  const filteredRealSongs = REAL_SONG_STUDIES.filter(
    (s) => difficultyFilter === 'all' || s.difficulty === difficultyFilter
  );

  const filteredEtudes = GUIDED_SONGS.filter(
    (s) => difficultyFilter === 'all' || s.difficulty === difficultyFilter
  );

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setImportError(null);
    try {
      const buffer = await file.arrayBuffer();
      if (buffer.byteLength === 0) {
        setImportError('O arquivo selecionado está vazio.');
        return;
      }
      onImportLocalFile({ name: file.name, bytes: new Uint8Array(buffer) });
    } catch {
      setImportError('Não foi possível ler este arquivo no navegador.');
    }
  };

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-stone-200/80 dark:border-white/[0.08] space-y-2">
        <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
          Repertório &amp; Estúdio Guitar Pro
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
          Praticar Músicas
        </h1>
        <p className="max-w-[66ch] text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-400">
          Estude 1 música real icônica por Volume sincronizando seu próprio arquivo{' '}
          <code className="font-mono text-sm">.gp/.gp5/.gpx</code> com o guia teórico — ou
          pratique diretamente os 10 estudos integrados em domínio público sem precisar baixar nada.
        </p>
      </header>

      {/* Importador livre de Guitar Pro / MusicXML */}
      <section
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`rounded-xl border border-dashed p-5 transition-colors flex flex-wrap items-center justify-between gap-4 ${
          isDragging
            ? 'border-amber-700 bg-amber-700/5 dark:border-amber-500 dark:bg-amber-500/10'
            : 'border-stone-300/90 bg-[var(--bg-surface)] dark:border-white/15'
        }`}
      >
        <div className="space-y-1 max-w-[54ch]">
          <div className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
            Abrir qualquer tablatura Guitar Pro ou MusicXML
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Arraste um arquivo <code className="font-mono">.gp</code>,{' '}
            <code className="font-mono">.gp5</code>, <code className="font-mono">.gpx</code> ou{' '}
            <code className="font-mono">.musicxml</code> para abrir imediatamente no estúdio — ou
            escolha uma das 10 músicas abaixo para vincular o arquivo com análise teórica salva no
            navegador.
          </p>
          {importError && (
            <p className="text-xs text-red-700 dark:text-red-400 pt-1">{importError}</p>
          )}
        </div>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".gp,.gp3,.gp4,.gp5,.gpx,.musicxml,.xml,.mxl,.tex"
            className="hidden"
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
          >
            <Upload className="w-4 h-4" />
            Abrir Arquivo Avulso
          </button>
        </div>
      </section>

      {/* Seletores: Músicas Reais vs Estudos Integrados + Dificuldade */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
          <button
            type="button"
            onClick={() => setCatalogMode('real')}
            className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
              catalogMode === 'real'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            Músicas Reais ({REAL_SONG_STUDIES.length})
          </button>
          <button
            type="button"
            onClick={() => setCatalogMode('etudes')}
            className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
              catalogMode === 'etudes'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            Estudos Integrados ({GUIDED_SONGS.length})
          </button>
        </div>

        <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
          {(
            [
              { id: 'all', label: 'Todos os níveis' },
              { id: 'iniciante', label: 'Iniciante' },
              { id: 'intermediario', label: 'Intermediário' },
              { id: 'avancado', label: 'Avançado' }
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setDifficultyFilter(f.id)}
              className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                difficultyFilter === f.id
                  ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Músicas Reais (com sync .gp) */}
      {catalogMode === 'real' ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredRealSongs.map((song) => {
            const done = isSongCompleted(song.id);
            const hasTab = hasLocalTabFor(song);

            return (
              <article
                key={song.id}
                className="rounded-xl border p-5 space-y-3.5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-[60ch]">
                    <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                      Vol. {song.volumeNumber} · {DIFFICULTY_LABELS[song.difficulty]} ·{' '}
                      {song.keySignature} · {song.timeSignatureLabel}
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
                      {song.title}{' '}
                      <span className="font-normal text-stone-500 dark:text-stone-400">
                        — {song.artist} ({song.year})
                      </span>
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {hasTab ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        .gp sincronizado
                      </span>
                    ) : (
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-stone-200/80 dark:border-white/[0.08] text-stone-500 dark:text-stone-400">
                        Aguardando .gp ({song.localFilePrefix})
                      </span>
                    )}

                    {song.analysisStatus === 'synced' && (
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-amber-700/10 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                        Análise sincronizada
                      </span>
                    )}

                    {done && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Aprendida
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600 dark:text-stone-400">
                  {song.conceptsApplied.slice(0, 3).map((concept, idx) => (
                    <span key={concept} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="opacity-40">·</span>}
                      <span>{concept}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/70 dark:border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onSelectChapter(song.chapterId)}
                    className="text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
                  >
                    Revisar teoria: Vol. {song.volumeNumber} →
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectSong(song.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
                  >
                    {hasTab ? 'Abrir música e guia' : 'Carregar .gp e estudar'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredEtudes.map((song) => {
            const done = isSongCompleted(song.id);

            return (
              <article
                key={song.id}
                className="rounded-xl border p-5 space-y-3.5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-[62ch]">
                    <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                      Vol. {song.volumeNumber} · {DIFFICULTY_LABELS[song.difficulty]} ·{' '}
                      {song.keySignature} · {song.timeSignatureLabel} · {song.bpm} BPM
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
                      {song.title}
                    </h2>
                    <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      {song.summary}
                    </p>
                  </div>

                  {done && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Aprendida
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600 dark:text-stone-400">
                  {song.conceptsApplied.slice(0, 3).map((concept, idx) => (
                    <span key={concept} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="opacity-40">·</span>}
                      <span>{concept}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/70 dark:border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onSelectChapter(song.chapterId)}
                    className="text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
                  >
                    Revisar teoria: Vol. {song.volumeNumber} →
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectSong(song.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
                  >
                    Praticar estudo integrado
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
