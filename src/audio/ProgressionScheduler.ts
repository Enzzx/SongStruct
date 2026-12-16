import type { ProgressionChord, TimeSignatureConfig } from '../types/curriculum';
import { audioEngine } from './AudioEngine';
import { guitarSynth, type StrumMode } from './GuitarSynth';
import { getBeatDurationSeconds } from './musicTheory';

export interface ProgressionSchedulerOptions {
  chords: ProgressionChord[];
  bpm: number;
  timeSignature: TimeSignatureConfig;
  mode?: StrumMode;
  onChordChange?: (chordIndex: number) => void;
}

/**
 * Agendador Lookahead baseado em `AudioContext.currentTime` para tocar
 * progressões de acordes em loop sem deriva temporal.
 */
export class ProgressionScheduler {
  private chords: ProgressionChord[];
  private bpm: number;
  private timeSignature: TimeSignatureConfig;
  private mode: StrumMode;
  private onChordChange?: (chordIndex: number) => void;

  private isPlaying = false;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private uiTimeouts = new Set<ReturnType<typeof setTimeout>>();
  private nextChordTime = 0;
  private chordIndex = 0;

  private readonly lookaheadMs = 25;
  private readonly scheduleAheadSec = 0.12;

  constructor(options: ProgressionSchedulerOptions) {
    this.chords = options.chords;
    this.bpm = options.bpm;
    this.timeSignature = options.timeSignature;
    this.mode = options.mode ?? 'strum-down';
    this.onChordChange = options.onChordChange;
  }

  setBpm(bpm: number): void {
    this.bpm = Math.min(220, Math.max(40, bpm));
  }

  setMode(mode: StrumMode): void {
    this.mode = mode;
  }

  setChords(chords: ProgressionChord[], timeSignature: TimeSignatureConfig): void {
    this.chords = chords;
    this.timeSignature = timeSignature;
    this.chordIndex = 0;
  }

  start(): void {
    if (this.isPlaying || this.chords.length === 0) return;

    const ctx = audioEngine.ensureContext();
    this.isPlaying = true;
    this.chordIndex = 0;
    this.nextChordTime = ctx.currentTime + 0.04;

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
    this.chordIndex = 0;
  }

  private scheduleLoop(): void {
    if (!this.isPlaying || this.chords.length === 0) return;
    const ctx = audioEngine.ensureContext();

    while (this.nextChordTime < ctx.currentTime + this.scheduleAheadSec) {
      const idx = this.chordIndex;
      const chord = this.chords[idx];
      const beatSec = getBeatDurationSeconds(this.bpm, this.timeSignature.denominator);
      const chordDuration = Math.max(0.5, chord.beats * beatSec);
      const playTime = this.nextChordTime;

      const spreadMs =
        this.mode === 'arpeggio'
          ? Math.min(180, Math.floor((chordDuration * 1000) / Math.max(chord.midiNotes.length, 4)))
          : 28;

      guitarSynth.playChord(chord.midiNotes, this.mode, spreadMs, chordDuration * 0.96, playTime);

      if (this.onChordChange) {
        const delayMs = Math.max(0, (playTime - ctx.currentTime) * 1000);
        const timeoutId = setTimeout(() => {
          this.uiTimeouts.delete(timeoutId);
          if (this.isPlaying && this.onChordChange) {
            this.onChordChange(idx);
          }
        }, delayMs);
        this.uiTimeouts.add(timeoutId);
      }

      this.nextChordTime += chordDuration;
      this.chordIndex = (idx + 1) % this.chords.length;
    }
  }
}
