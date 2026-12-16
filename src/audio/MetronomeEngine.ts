import type { TimeSignatureConfig } from '../types/curriculum';
import { audioEngine } from './AudioEngine';
import { getBeatDurationSeconds } from './musicTheory';

export const TIME_SIGNATURE_PRESETS: Record<string, TimeSignatureConfig> = {
  '4/4': {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4 (Quaternário)',
    groupHint: '1 - 2 - 3 - 4'
  },
  '3/4': {
    presetKey: '3/4',
    numerator: 3,
    denominator: 4,
    accents: [2, 0, 0],
    label: '3/4 (Ternário)',
    groupHint: '1 - 2 - 3'
  },
  '6/8': {
    presetKey: '6/8',
    numerator: 6,
    denominator: 8,
    accents: [2, 0, 0, 1, 0, 0],
    label: '6/8 (Composto)',
    groupHint: '3 + 3'
  },
  '12/8': {
    presetKey: '12/8',
    numerator: 12,
    denominator: 8,
    accents: [2, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
    label: '12/8 (Composto)',
    groupHint: '3 + 3 + 3 + 3'
  },
  '5/4': {
    presetKey: '5/4',
    numerator: 5,
    denominator: 4,
    accents: [2, 0, 0, 1, 0],
    label: '5/4 (Ímpar)',
    groupHint: '3 + 2'
  },
  '7/8': {
    presetKey: '7/8',
    numerator: 7,
    denominator: 8,
    accents: [2, 0, 1, 0, 1, 0, 0],
    label: '7/8 (Prog)',
    groupHint: '2 + 2 + 3'
  }
};

export interface MetronomeContextProvider {
  ensureContext(): Pick<
    AudioContext,
    'currentTime' | 'createOscillator' | 'createGain'
  >;
  getMasterGain(): GainNode;
}

/**
 * Dispara um clique percussivo agendado exatamente em `audioTime` (AudioContext.currentTime).
 * level: 2 = acento principal, 1 = acento secundário, 0 = pulso fraco.
 */
export function playMetronomeClick(
  accentLevel = 0,
  audioTime?: number,
  provider: MetronomeContextProvider = audioEngine
): void {
  try {
    const ctx = provider.ensureContext();
    const master = provider.getMasterGain();
    const t = audioTime !== undefined ? audioTime : ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const freq = accentLevel === 2 ? 1320 : accentLevel === 1 ? 990 : 720;
    const peak = accentLevel === 2 ? 0.52 : accentLevel === 1 ? 0.34 : 0.2;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.04);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

    osc.connect(gain);
    gain.connect(master);

    osc.start(t);
    osc.stop(t + 0.05);
  } catch (err) {
    console.error('Erro no clique do metrônomo:', err);
  }
}

export type BeatCallback = (beatIndex: number, accentLevel: number, audioTime: number) => void;

export interface MetronomeEngineOptions {
  bpm?: number;
  timeSignature?: TimeSignatureConfig;
  lookaheadMs?: number;
  scheduleAheadSec?: number;
  onBeat?: BeatCallback;
  audioProvider?: MetronomeContextProvider;
  clickFn?: (accentLevel: number, audioTime: number) => void;
}

/**
 * Lookahead Scheduler de alta precisão (padrão Chris Wilson):
 * Um timer leve (25ms) agenda os cliques no relógio nativo da Web Audio API
 * dentro de uma janela futura de 100ms, eliminando jitter do loop de eventos JS.
 */
export class MetronomeEngine {
  private bpm: number;
  private timeSignature: TimeSignatureConfig;
  private lookaheadMs: number;
  private scheduleAheadSec: number;
  private onBeat?: BeatCallback;
  private audioProvider: MetronomeContextProvider;
  private clickFn: (accentLevel: number, audioTime: number) => void;

  private isPlaying = false;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private uiTimeouts = new Set<ReturnType<typeof setTimeout>>();
  private nextNoteTime = 0;
  private currentBeat = 0;

  constructor(options: MetronomeEngineOptions = {}) {
    this.bpm = options.bpm ?? 70;
    this.timeSignature = options.timeSignature ?? TIME_SIGNATURE_PRESETS['4/4'];
    this.lookaheadMs = options.lookaheadMs ?? 25;
    this.scheduleAheadSec = options.scheduleAheadSec ?? 0.1;
    this.onBeat = options.onBeat;
    this.audioProvider = options.audioProvider ?? audioEngine;
    this.clickFn =
      options.clickFn ??
      ((level, time) => playMetronomeClick(level, time, this.audioProvider));
  }

  setOnBeat(callback?: BeatCallback): void {
    this.onBeat = callback;
  }

  setBpm(bpm: number): void {
    this.bpm = Math.min(240, Math.max(30, Math.round(bpm)));
  }

  setTimeSignature(sig: TimeSignatureConfig): void {
    this.timeSignature = sig;
    this.currentBeat = 0;
  }

  getState(): { isPlaying: boolean; bpm: number; timeSignature: TimeSignatureConfig } {
    return {
      isPlaying: this.isPlaying,
      bpm: this.bpm,
      timeSignature: this.timeSignature
    };
  }

  start(): void {
    if (this.isPlaying) return;

    const ctx = this.audioProvider.ensureContext();
    this.isPlaying = true;
    this.currentBeat = 0;
    this.nextNoteTime = ctx.currentTime + 0.04;

    this.scheduleLoop();
    this.intervalId = setInterval(() => {
      this.scheduleLoop();
    }, this.lookaheadMs);
  }

  stop(): void {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    for (const timeoutId of this.uiTimeouts) {
      clearTimeout(timeoutId);
    }
    this.uiTimeouts.clear();
    this.currentBeat = 0;
  }

  private scheduleLoop(): void {
    if (!this.isPlaying) return;
    const ctx = this.audioProvider.ensureContext();

    while (this.nextNoteTime < ctx.currentTime + this.scheduleAheadSec) {
      this.scheduleSingleBeat(this.currentBeat, this.nextNoteTime, ctx.currentTime);
      this.advanceBeat();
    }
  }

  private scheduleSingleBeat(beatIndex: number, playTime: number, now: number): void {
    const accents = this.timeSignature.accents;
    const accentLevel = accents[beatIndex] ?? 0;

    this.clickFn(accentLevel, playTime);

    if (this.onBeat) {
      const delayMs = Math.max(0, (playTime - now) * 1000);
      const timeoutId = setTimeout(() => {
        this.uiTimeouts.delete(timeoutId);
        if (this.isPlaying && this.onBeat) {
          this.onBeat(beatIndex, accentLevel, playTime);
        }
      }, delayMs);
      this.uiTimeouts.add(timeoutId);
    }
  }

  private advanceBeat(): void {
    const totalBeats = Math.max(1, this.timeSignature.accents.length || this.timeSignature.numerator);
    const stepSeconds = getBeatDurationSeconds(this.bpm, this.timeSignature.denominator);
    this.nextNoteTime += stepSeconds;
    this.currentBeat = (this.currentBeat + 1) % totalBeats;
  }
}
