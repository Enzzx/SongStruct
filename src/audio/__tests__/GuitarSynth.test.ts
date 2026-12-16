import { describe, expect, it } from 'vitest';
import { generateKarplusStrongSamples } from '../GuitarSynth';

function computeRms(samples: Float32Array, start: number, end: number): number {
  let sumSq = 0;
  const count = Math.max(1, end - start);
  for (let i = start; i < end; i++) {
    sumSq += samples[i] * samples[i];
  }
  return Math.sqrt(sumSq / count);
}

describe('Karplus-Strong GuitarSynth', () => {
  it('generates bounded, finite samples of expected duration', () => {
    const sampleRate = 44100;
    const duration = 1.5;
    const samples = generateKarplusStrongSamples(110, sampleRate, duration, 0.5);

    expect(samples.length).toBe(Math.floor(sampleRate * duration));

    let allFinite = true;
    let minSample = Infinity;
    let maxSample = -Infinity;
    for (let i = 0; i < samples.length; i++) {
      const v = samples[i];
      if (!Number.isFinite(v)) allFinite = false;
      if (v < minSample) minSample = v;
      if (v > maxSample) maxSample = v;
    }

    expect(allFinite).toBe(true);
    expect(minSample).toBeGreaterThanOrEqual(-1);
    expect(maxSample).toBeLessThanOrEqual(1);
  });

  it('decays naturally over time without exploding', () => {
    const sampleRate = 44100;
    const samples = generateKarplusStrongSamples(220, sampleRate, 1.5, 0.55);

    const earlyRms = computeRms(samples, 0, Math.floor(sampleRate * 0.15));
    const lateRms = computeRms(samples, Math.floor(sampleRate * 1.1), samples.length);

    expect(earlyRms).toBeGreaterThan(0.05);
    expect(lateRms).toBeLessThan(earlyRms * 0.5);
  });

  it('remains stable for high treble frequencies (1st string 12th fret E5)', () => {
    const sampleRate = 44100;
    const samples = generateKarplusStrongSamples(659.25, sampleRate, 1.0, 0.45);

    const earlyRms = computeRms(samples, 0, Math.floor(sampleRate * 0.1));
    const tailRms = computeRms(samples, Math.floor(sampleRate * 0.8), samples.length);

    expect(earlyRms).toBeGreaterThan(0.02);
    expect(tailRms).toBeLessThan(earlyRms);
  });
});
