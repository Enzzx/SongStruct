import type { AudioExample } from '../types/curriculum';
import { audioEngine } from './AudioEngine';
import { playMetronomeClick } from './MetronomeEngine';
import { getBeatDurationSeconds, midiToFreq } from './musicTheory';

export type StrumMode = 'strum-down' | 'strum-up' | 'arpeggio';

/**
 * Gera amostras de corda dedilhada usando Karplus-Strong com atraso fracionário linear
 * para manter afinação exata inclusive nas casas mais agudas do violão.
 */
export function generateKarplusStrongSamples(
  frequency: number,
  sampleRate: number,
  duration: number,
  velocity = 0.45
): Float32Array {
  const safeFreq = Math.max(40, Math.min(frequency, sampleRate / 4));
  const safeRate = Math.max(8000, sampleRate);
  const totalSamples = Math.max(1, Math.floor(safeRate * Math.max(0.05, duration)));
  const output = new Float32Array(totalSamples);

  const loopDelay = Math.max(2, safeRate / safeFreq - 0.5);
  const p = Math.floor(loopDelay);
  const frac = loopDelay - p;
  const ringLen = p + 2;
  const ring = new Float32Array(ringLen);

  // Excitação inicial suave e sem DC offset simulando palhetada/dedilhado
  let mean = 0;
  let prevNoise = 0;
  const amp = Math.min(1, Math.max(0.05, velocity)) * 1.45;
  for (let i = 0; i < ringLen; i++) {
    const raw = Math.random() * 2 - 1;
    // Leve pré-filtragem para evitar estalo metálico no ataque
    const shaped = (raw * 0.65 + prevNoise * 0.35) * amp;
    prevNoise = raw;
    ring[i] = shaped;
    mean += shaped;
  }
  mean /= ringLen;
  for (let i = 0; i < ringLen; i++) {
    ring[i] -= mean;
  }

  // Fator de decaimento calibrado por registro (bordões sustentam por mais tempo)
  const decay = safeFreq < 180 ? 0.9972 : safeFreq < 380 ? 0.9962 : 0.9945;

  let writeIdx = 0;
  let prevDelayed = 0;

  for (let i = 0; i < totalSamples; i++) {
    const idxA = (writeIdx - p + ringLen) % ringLen;
    const idxB = (writeIdx - p - 1 + ringLen) % ringLen;
    const delayed = ring[idxA] * (1 - frac) + ring[idxB] * frac;
    const filtered = 0.5 * (delayed + prevDelayed) * decay;
    prevDelayed = delayed;

    const sample = Math.max(-1, Math.min(1, ring[writeIdx]));
    output[i] = sample;
    ring[writeIdx] = filtered;
    writeIdx = (writeIdx + 1) % ringLen;
  }

  return output;
}

class GuitarSynth {
  playFrequency(
    frequency: number,
    duration = 1.8,
    velocity = 0.45,
    startTime?: number
  ): void {
    try {
      const ctx = audioEngine.ensureContext();
      const master = audioEngine.getMasterGain();
      const now = startTime !== undefined ? Math.max(ctx.currentTime, startTime) : ctx.currentTime;
      const sampleRate = ctx.sampleRate;
      const samples = generateKarplusStrongSamples(frequency, sampleRate, duration, velocity);

      const buffer = ctx.createBuffer(1, samples.length, sampleRate);
      buffer.getChannelData(0).set(samples);

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      // Corpo acústico: filtro passa-baixa com envelope de brilho no ataque
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.Q.value = 0.7;
      filter.frequency.setValueAtTime(Math.min(4500, frequency * 7.0), now);
      filter.frequency.exponentialRampToValueAtTime(
        Math.max(480, frequency * 2.3),
        now + duration * 0.85
      );

      const gain = ctx.createGain();
      const clampedVel = Math.min(0.95, Math.max(0.05, velocity));
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(clampedVel, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      source.start(now);
      source.stop(now + duration + 0.05);
    } catch (err) {
      console.error('Erro ao sintetizar nota:', err);
    }
  }

  playNote(midiNote: number, duration = 1.8, velocity = 0.45, startTime?: number): void {
    this.playFrequency(midiToFreq(midiNote), duration, velocity, startTime);
  }

  playChord(
    midiNotes: number[],
    mode: StrumMode = 'strum-down',
    spreadMs?: number,
    duration = 2.2,
    startTime?: number
  ): void {
    if (midiNotes.length === 0) return;

    const ctx = audioEngine.ensureContext();
    const baseTime = startTime !== undefined ? Math.max(ctx.currentTime, startTime) : ctx.currentTime;

    const ordered = [...midiNotes].sort((a, b) => (mode === 'strum-up' ? b - a : a - b));
    const defaultSpread = mode === 'arpeggio' ? 160 : mode === 'strum-up' ? 24 : 28;
    const delaySec = (spreadMs ?? defaultSpread) / 1000;
    const perNoteVel = mode === 'arpeggio' ? 0.42 : 0.33;

    ordered.forEach((midi, idx) => {
      if (midi > 0) {
        this.playNote(midi, duration, perNoteVel, baseTime + idx * delaySec);
      }
    });
  }

  playSequence(
    midiNotes: number[],
    stepMs = 380,
    duration = 1.15,
    startTime?: number
  ): void {
    if (midiNotes.length === 0) return;

    const ctx = audioEngine.ensureContext();
    const baseTime = startTime !== undefined ? Math.max(ctx.currentTime, startTime) : ctx.currentTime;
    const stepSec = stepMs / 1000;

    midiNotes.forEach((midi, idx) => {
      if (midi > 0) {
        this.playNote(midi, duration, 0.42, baseTime + idx * stepSec);
      }
    });
  }

  playAudioExample(example: AudioExample): void {
    const ctx = audioEngine.ensureContext();
    const now = ctx.currentTime + 0.02;

    if (example.type === 'rhythm') {
      const accents = example.accents ?? [2, 0, 0, 0];
      const stepSec = getBeatDurationSeconds(example.bpm ?? 112, example.denominator ?? 4);
      accents.forEach((level, idx) => {
        playMetronomeClick(level, now + idx * stepSec);
      });
      return;
    }

    const notes = example.midiNotes ?? [];
    if (notes.length === 0) return;

    switch (example.type) {
      case 'note':
        this.playNote(notes[0], 1.7, 0.46, now);
        break;
      case 'interval':
        this.playSequence(notes, 450, 1.3, now);
        break;
      case 'scale':
        this.playSequence(notes, 240, 1.05, now);
        break;
      case 'chord':
        this.playChord(notes, 'strum-down', 30, 2.2, now);
        break;
    }
  }
}

export const guitarSynth = new GuitarSynth();
export type { GuitarSynth };
