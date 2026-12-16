import { useCallback, useEffect, useRef, useState } from 'react';
import * as alphaTab from '@coderline/alphatab';
import {
  Activity,
  ListMusic,
  Loader2,
  Pause,
  Play,
  Repeat,
  Square,
  Timer,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';

export interface AlphaTabScoreMeta {
  title: string;
  artist: string;
  barCount: number;
  tempo: number;
}

interface TrackControlState {
  index: number;
  name: string;
  isMute: boolean;
  isSolo: boolean;
  volume: number;
}

interface AlphaTabPlayerProps {
  alphaTex?: string;
  fileBytes?: Uint8Array;
  fileName?: string;
  preferredTrackHint?: string;
  dark: boolean;
  loopRange?: { startBar: number; endBar: number } | null;
  onClearLoopRange?: () => void;
  onActiveBarChange?: (barNumber: number) => void;
  onScoreMetadata?: (meta: AlphaTabScoreMeta) => void;
}

const SPEED_OPTIONS = [0.5, 0.7, 0.85, 1.0, 1.15] as const;
const ZOOM_OPTIONS = [0.85, 1.0, 1.15] as const;

function formatMs(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

function applyThemeResources(
  resources: alphaTab.RenderingResources,
  dark: boolean
) {
  const setCol = (hex: string) => alphaTab.model.Color.fromJson(hex)!;
  if (dark) {
    resources.staffLineColor = setCol('#4A433B');
    resources.barSeparatorColor = setCol('#7A7065');
    resources.barNumberColor = setCol('#F59E0B');
    resources.mainGlyphColor = setCol('#F2EFE9');
    resources.secondaryGlyphColor = setCol('#A8A29E');
    resources.scoreInfoColor = setCol('#F2EFE9');
  } else {
    resources.staffLineColor = setCol('#D6D3D1');
    resources.barSeparatorColor = setCol('#78716C');
    resources.barNumberColor = setCol('#B45309');
    resources.mainGlyphColor = setCol('#1C1917');
    resources.secondaryGlyphColor = setCol('#57534E');
    resources.scoreInfoColor = setCol('#1C1917');
  }
}

function countTrackNotes(track: alphaTab.model.Track): number {
  const staff = track.staves[0];
  if (!staff) return 0;
  let total = 0;
  for (const bar of staff.bars) {
    for (const voice of bar.voices) {
      for (const beat of voice.beats) {
        if (!beat.isRest) {
          total += beat.notes.length;
        }
      }
    }
  }
  return total;
}

const GUITAR_TRACK_RE = /guitar|viol|acoustic|nylon|steel|clean|rhythm|lead/i;
const EXCLUDED_TRACK_RE =
  /vocal|voice|choir|bass|drum|perc|string|cello|violin|horn|piano|key|organ|tambourine/i;

function pickDefaultTrackIndex(score: alphaTab.model.Score, hint?: string): number {
  if (score.tracks.length <= 1) return 0;

  const stats = score.tracks.map((track, index) => ({
    index,
    name: track.name || '',
    notes: countTrackNotes(track)
  }));

  if (hint && hint.trim().length > 0) {
    const normHint = hint.trim().toLowerCase();
    const hinted = stats
      .filter((s) => s.notes > 0 && s.name.toLowerCase().includes(normHint))
      .sort((a, b) => b.notes - a.notes);
    if (hinted.length > 0) return hinted[0].index;
  }

  const guitars = stats
    .filter(
      (s) =>
        s.notes > 0 && GUITAR_TRACK_RE.test(s.name) && !EXCLUDED_TRACK_RE.test(s.name)
    )
    .sort((a, b) => b.notes - a.notes);

  if (guitars.length > 0) return guitars[0].index;

  return 0;
}

export function AlphaTabPlayer({
  alphaTex,
  fileBytes,
  fileName,
  preferredTrackHint,
  dark,
  loopRange,
  onClearLoopRange,
  onActiveBarChange,
  onScoreMetadata
}: AlphaTabPlayerProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<alphaTab.AlphaTabApi | null>(null);
  const loadedOnceRef = useRef(false);

  const onActiveBarChangeRef = useRef(onActiveBarChange);
  const onScoreMetadataRef = useRef(onScoreMetadata);
  const preferredTrackHintRef = useRef(preferredTrackHint);
  onActiveBarChangeRef.current = onActiveBarChange;
  onScoreMetadataRef.current = onScoreMetadata;
  preferredTrackHintRef.current = preferredTrackHint;

  const [soundFontReady, setSoundFontReady] = useState(false);
  const [soundFontProgress, setSoundFontProgress] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1.0);
  const [isLooping, setIsLooping] = useState(false);
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [countInOn, setCountInOn] = useState(false);
  const [staveView, setStaveView] = useState<'score-tab' | 'tab' | 'score'>('score-tab');
  const [zoom, setZoom] = useState<number>(1.0);

  const [currentBar, setCurrentBar] = useState(1);
  const [totalBars, setTotalBars] = useState(0);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);

  const [tracks, setTracks] = useState<TrackControlState[]>([]);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [mixerOpen, setMixerOpen] = useState(false);

  const applySectionLoop = useCallback(
    (api: alphaTab.AlphaTabApi, range: { startBar: number; endBar: number } | null | undefined) => {
      const score = api.score;
      if (!score || score.masterBars.length === 0) return;

      if (!range) {
        api.playbackRange = null;
        return;
      }

      const maxIdx = score.masterBars.length - 1;
      const startIdx = Math.max(0, Math.min(maxIdx, range.startBar - 1));
      const endIdx = Math.max(startIdx, Math.min(maxIdx, range.endBar - 1));

      const startTick = score.masterBars[startIdx].start;
      const endTick =
        endIdx < maxIdx
          ? score.masterBars[endIdx + 1].start - 1
          : score.masterBars[endIdx].start + score.masterBars[endIdx].calculateDuration();

      const pbRange = new alphaTab.synth.PlaybackRange();
      pbRange.startTick = startTick;
      pbRange.endTick = endTick;
      api.playbackRange = pbRange;
      api.isLooping = true;
      setIsLooping(true);
      api.tickPosition = startTick;
      setCurrentBar(startIdx + 1);
      onActiveBarChangeRef.current?.(startIdx + 1);
    },
    []
  );

  // Inicializa instância única do AlphaTabApi
  useEffect(() => {
    const el = surfaceRef.current;
    if (!el) return;

    const baseUrl =
      (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
    const settings = new alphaTab.Settings();
    settings.core.fontDirectory = `${baseUrl}font/`;
    settings.core.useWorkers = true;
    settings.player.enablePlayer = true;
    settings.player.enableCursor = true;
    settings.player.enableUserInteraction = true;
    settings.player.soundFont = `${baseUrl}soundfont/sonivox.sf2`;
    settings.player.scrollMode = alphaTab.ScrollMode.Continuous;
    settings.display.layoutMode = alphaTab.LayoutMode.Page;
    settings.display.staveProfile = alphaTab.StaveProfile.ScoreTab;
    settings.display.scale = 1.0;
    applyThemeResources(settings.display.resources, dark);

    const api = new alphaTab.AlphaTabApi(el, settings);
    apiRef.current = api;
    loadedOnceRef.current = false;

    const offSoundFontProgress = api.soundFontLoad.on((args) => {
      if (args.total > 0) {
        setSoundFontProgress(Math.round((args.loaded / args.total) * 100));
      }
    });

    const offSoundFontLoaded = api.soundFontLoaded.on(() => {
      setSoundFontReady(true);
      setSoundFontProgress(100);
    });

    const offError = api.error.on((err) => {
      setLoadError(err.message || 'Erro ao interpretar a partitura/tablatura.');
    });

    const offState = api.playerStateChanged.on((args) => {
      setIsPlaying(args.state === alphaTab.synth.PlayerState.Playing);
    });

    const offPos = api.playerPositionChanged.on((args) => {
      setPositionMs(args.currentTime);
      setDurationMs(args.endTime);
    });

    const offBeat = api.playedBeatChanged.on((beat) => {
      const barNum = beat.voice.bar.masterBar.index + 1;
      setCurrentBar(barNum);
      onActiveBarChangeRef.current?.(barNum);
    });

    const offScore = api.scoreLoaded.on((score) => {
      setLoadError(null);
      const count = score.masterBars.length;
      setTotalBars(count);
      setCurrentBar(1);
      onActiveBarChangeRef.current?.(1);

      const trackStates: TrackControlState[] = score.tracks.map((t, idx) => ({
        index: idx,
        name: t.name || `Faixa ${idx + 1}`,
        isMute: t.playbackInfo.isMute,
        isSolo: t.playbackInfo.isSolo,
        volume: t.playbackInfo.volume
      }));
      setTracks(trackStates);
      const bestIdx = pickDefaultTrackIndex(score, preferredTrackHintRef.current);
      setActiveTrackIndex(bestIdx);
      if (bestIdx !== 0 && score.tracks[bestIdx]) {
        api.renderTracks([score.tracks[bestIdx]]);
      }

      onScoreMetadataRef.current?.({
        title: score.title || fileName || 'Partitura',
        artist: score.artist || '',
        barCount: count,
        tempo: score.tempo
      });
    });

    return () => {
      offSoundFontProgress();
      offSoundFontLoaded();
      offError();
      offState();
      offPos();
      offBeat();
      offScore();
      api.destroy();
      apiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Carrega ou atualiza alphaTex / arquivo binário (.gp/.gpx/.gp5/.musicxml)
  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    setLoadError(null);
    setPositionMs(0);

    if (fileBytes && fileBytes.byteLength > 0) {
      api.load(fileBytes);
      loadedOnceRef.current = true;
    } else if (alphaTex) {
      api.tex(alphaTex);
      loadedOnceRef.current = true;
    }
  }, [alphaTex, fileBytes]);

  // Atualiza tema claro/escuro ao vivo
  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    applyThemeResources(api.settings.display.resources, dark);
    api.updateSettings();
    if (loadedOnceRef.current) {
      api.render();
    }
  }, [dark]);

  // Sincroniza loop A-B vindo do Guia Teórico
  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    applySectionLoop(api, loopRange);
  }, [loopRange, applySectionLoop]);

  const handlePlayPause = () => {
    const api = apiRef.current;
    if (!api || !soundFontReady) return;
    api.playPause();
  };

  const handleStop = () => {
    const api = apiRef.current;
    if (!api) return;
    api.stop();
    setCurrentBar(1);
    setPositionMs(0);
    onActiveBarChange?.(1);
  };

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (apiRef.current) {
      apiRef.current.playbackSpeed = nextSpeed;
    }
  };

  const handleToggleLoop = () => {
    const next = !isLooping;
    setIsLooping(next);
    if (apiRef.current) {
      apiRef.current.isLooping = next;
      if (!next && loopRange) {
        apiRef.current.playbackRange = null;
        onClearLoopRange?.();
      }
    }
  };

  const handleToggleMetronome = () => {
    const next = !metronomeOn;
    setMetronomeOn(next);
    if (apiRef.current) {
      apiRef.current.metronomeVolume = next ? 1.0 : 0;
    }
  };

  const handleToggleCountIn = () => {
    const next = !countInOn;
    setCountInOn(next);
    if (apiRef.current) {
      apiRef.current.countInVolume = next ? 1.0 : 0;
    }
  };

  const handleStaveViewChange = (nextView: 'score-tab' | 'tab' | 'score') => {
    setStaveView(nextView);
    const api = apiRef.current;
    if (!api) return;
    api.settings.display.staveProfile =
      nextView === 'tab'
        ? alphaTab.StaveProfile.Tab
        : nextView === 'score'
        ? alphaTab.StaveProfile.Score
        : alphaTab.StaveProfile.ScoreTab;
    api.updateSettings();
    api.render();
  };

  const handleZoomChange = (nextZoom: number) => {
    setZoom(nextZoom);
    const api = apiRef.current;
    if (!api) return;
    api.settings.display.scale = nextZoom;
    api.updateSettings();
    api.render();
  };

  const handleSelectTrack = (trackIndex: number) => {
    const api = apiRef.current;
    if (!api || !api.score) return;
    const target = api.score.tracks[trackIndex];
    if (!target) return;
    setActiveTrackIndex(trackIndex);
    api.renderTracks([target]);
  };

  const handleToggleTrackMute = (trackIndex: number) => {
    const api = apiRef.current;
    if (!api || !api.score) return;
    const target = api.score.tracks[trackIndex];
    if (!target) return;
    const nextMute = !tracks[trackIndex]?.isMute;
    api.changeTrackMute([target], nextMute);
    setTracks((prev) =>
      prev.map((t) => (t.index === trackIndex ? { ...t, isMute: nextMute } : t))
    );
  };

  const handleToggleTrackSolo = (trackIndex: number) => {
    const api = apiRef.current;
    if (!api || !api.score) return;
    const target = api.score.tracks[trackIndex];
    if (!target) return;
    const nextSolo = !tracks[trackIndex]?.isSolo;
    api.changeTrackSolo([target], nextSolo);
    setTracks((prev) =>
      prev.map((t) => (t.index === trackIndex ? { ...t, isSolo: nextSolo } : t))
    );
  };

  const handleTrackVolumeChange = (trackIndex: number, vol: number) => {
    const api = apiRef.current;
    if (!api || !api.score) return;
    const target = api.score.tracks[trackIndex];
    if (!target) return;
    api.changeTrackVolume([target], vol);
    setTracks((prev) =>
      prev.map((t) => (t.index === trackIndex ? { ...t, volume: vol } : t))
    );
  };

  return (
    <section className="rounded-xl border border-stone-200/80 bg-[var(--bg-surface)] dark:border-white/[0.08] overflow-hidden">
      {/* Barra de Transporte Estilo Songsterr */}
      <div className="p-3.5 sm:p-4 border-b border-stone-200/80 dark:border-white/[0.08] bg-[var(--bg-elevated)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Play / Stop / Posição */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayPause}
              disabled={!soundFontReady}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white disabled:opacity-50 transition-colors"
            >
              {!soundFontReady ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Áudio {soundFontProgress}%</span>
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Tocar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleStop}
              title="Parar e voltar ao início"
              aria-label="Parar"
              className="p-2 rounded-lg border border-stone-200/90 text-stone-700 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300 dark:hover:border-white/25 transition-colors"
            >
              <Square className="w-4 h-4" />
            </button>

            <div className="px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-stone-200/80 dark:border-white/[0.08] font-mono text-xs text-stone-700 dark:text-stone-300">
              Comp. <strong className="text-stone-900 dark:text-stone-100">{currentBar}</strong>
              {totalBars > 0 ? `/${totalBars}` : ''}
              {durationMs > 0 && (
                <span className="ml-2 opacity-65">
                  {formatMs(positionMs)} / {formatMs(durationMs)}
                </span>
              )}
            </div>
          </div>

          {/* Loop, Metrônomo, Count-in, Mixer */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleLoop}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                isLooping
                  ? 'border-amber-700/40 bg-amber-700/10 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                  : 'border-stone-200/90 text-stone-600 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300'
              }`}
              title="Repetir música ou trecho selecionado"
            >
              <Repeat className="w-3.5 h-3.5" />
              Loop
            </button>

            <button
              type="button"
              onClick={handleToggleMetronome}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                metronomeOn
                  ? 'border-amber-700/40 bg-amber-700/10 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                  : 'border-stone-200/90 text-stone-600 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300'
              }`}
              title="Ligar/desligar clique de metrônomo"
            >
              <Activity className="w-3.5 h-3.5" />
              Metrônomo
            </button>

            <button
              type="button"
              onClick={handleToggleCountIn}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                countInOn
                  ? 'border-amber-700/40 bg-amber-700/10 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                  : 'border-stone-200/90 text-stone-600 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300'
              }`}
              title="Contagem de 1 compasso antes de começar"
            >
              <Timer className="w-3.5 h-3.5" />
              Contagem
            </button>

            {tracks.length > 0 && (
              <button
                type="button"
                onClick={() => setMixerOpen((v) => !v)}
                aria-expanded={mixerOpen}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                  mixerOpen
                    ? 'border-amber-700/40 bg-amber-700/10 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                    : 'border-stone-200/90 text-stone-600 hover:border-stone-400 dark:border-white/[0.1] dark:text-stone-300'
                }`}
              >
                <ListMusic className="w-3.5 h-3.5" />
                Faixas ({tracks.length})
              </button>
            )}
          </div>
        </div>

        {/* Linha 2: Velocidade, Visualização e Zoom */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200/60 dark:border-white/[0.06] text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-stone-500 dark:text-stone-400">Velocidade:</span>
            <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
              {SPEED_OPTIONS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => handleSpeedChange(sp)}
                  className={`font-mono px-2 py-1 rounded-md transition-colors ${
                    speed === sp
                      ? 'bg-white text-stone-900 shadow-xs font-semibold dark:bg-white/10 dark:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                  }`}
                >
                  {Math.round(sp * 100)}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
              {(
                [
                  { id: 'score-tab', label: 'Partitura + Tab' },
                  { id: 'tab', label: 'Só Tab' },
                  { id: 'score', label: 'Só Partitura' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleStaveViewChange(opt.id)}
                  className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                    staveView === opt.id
                      ? 'bg-white text-stone-900 shadow-xs dark:bg-white/10 dark:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-lg p-0.5 bg-stone-900/[0.05] dark:bg-white/[0.05]">
              {ZOOM_OPTIONS.map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => handleZoomChange(z)}
                  className={`font-mono px-2 py-1 rounded-md transition-colors ${
                    zoom === z
                      ? 'bg-white text-stone-900 shadow-xs font-semibold dark:bg-white/10 dark:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                  }`}
                >
                  {Math.round(z * 100)}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chip de Loop A-B ativo */}
        {loopRange && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-amber-700/10 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200 text-xs font-mono">
            <span>
              Loop A–B ativo: compassos {loopRange.startBar} a {loopRange.endBar}
            </span>
            {onClearLoopRange && (
              <button
                type="button"
                onClick={onClearLoopRange}
                className="inline-flex items-center gap-1 hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                Limpar
              </button>
            )}
          </div>
        )}

        {/* Mixer de Faixas */}
        {mixerOpen && tracks.length > 0 && (
          <div className="pt-2 border-t border-stone-200/60 dark:border-white/[0.06] space-y-2">
            {tracks.map((tr) => (
              <div
                key={tr.index}
                className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[var(--bg-surface)] border border-stone-200/80 dark:border-white/[0.08] text-xs"
              >
                <button
                  type="button"
                  onClick={() => handleSelectTrack(tr.index)}
                  className={`font-medium text-left truncate max-w-[220px] ${
                    activeTrackIndex === tr.index
                      ? 'text-amber-800 dark:text-amber-400 font-semibold'
                      : 'text-stone-700 dark:text-stone-300 hover:underline'
                  }`}
                >
                  {tr.index + 1}. {tr.name}
                  {activeTrackIndex === tr.index ? ' (Exibindo)' : ''}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleTrackMute(tr.index)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded border font-mono ${
                      tr.isMute
                        ? 'bg-red-600/15 border-red-500/40 text-red-700 dark:text-red-300'
                        : 'border-stone-200/80 text-stone-600 dark:border-white/[0.08] dark:text-stone-300'
                    }`}
                    title="Silenciar faixa"
                  >
                    {tr.isMute ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                    M
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleTrackSolo(tr.index)}
                    className={`px-2 py-1 rounded border font-mono ${
                      tr.isSolo
                        ? 'bg-amber-600/15 border-amber-500/40 text-amber-800 dark:text-amber-300 font-bold'
                        : 'border-stone-200/80 text-stone-600 dark:border-white/[0.08] dark:text-stone-300'
                    }`}
                    title="Solar faixa"
                  >
                    S
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={16}
                    step={1}
                    value={tr.volume}
                    onChange={(e) => handleTrackVolumeChange(tr.index, Number(e.target.value))}
                    aria-label={`Volume de ${tr.name}`}
                    className="w-20 accent-amber-700 cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {loadError && (
        <div className="p-4 text-sm text-red-800 bg-red-50 border-b border-red-200 dark:bg-red-950/30 dark:text-red-200 dark:border-red-900/50">
          {loadError}
        </div>
      )}

      {/* Superfície da Partitura / Tablatura alphaTab */}
      <div className="p-3 sm:p-5 overflow-x-auto">
        <div
          ref={surfaceRef}
          className="at-surface min-h-[320px] min-w-[620px]"
        />
      </div>

      <div className="px-4 py-2.5 border-t border-stone-200/70 dark:border-white/[0.07] text-[11px] font-mono text-stone-500 dark:text-stone-400 flex flex-wrap items-center justify-between gap-2">
        <span>
          Dica: clique em qualquer nota para posicionar o cursor ou arraste sobre os compassos para criar um loop A–B manual.
        </span>
        <span>Motor: alphaTab + SONiVOX SF2</span>
      </div>
    </section>
  );
}
