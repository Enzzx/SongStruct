import { describe, expect, it } from 'vitest';
import {
  freqToMidi,
  getBeatDurationSeconds,
  getIntervalLabel,
  getNoteInfo,
  getScalePitchClasses,
  midiToFreq,
  noteNameToPitchClass
} from '../musicTheory';

describe('musicTheory', () => {
  it('converts MIDI notes to exact tempered frequencies', () => {
    expect(midiToFreq(69)).toBeCloseTo(440, 4);
    expect(midiToFreq(57)).toBeCloseTo(220, 4);
    expect(midiToFreq(45)).toBeCloseTo(110, 4);
    expect(midiToFreq(40)).toBeCloseTo(82.4069, 3);
  });

  it('converts frequency back to nearest MIDI note', () => {
    expect(freqToMidi(440)).toBe(69);
    expect(freqToMidi(82.41)).toBe(40);
  });

  it('resolves note info with sharps, flats, and Portuguese names', () => {
    const e2 = getNoteInfo(40);
    expect(e2.cipher).toBe('E');
    expect(e2.fullCipher).toBe('E2');
    expect(e2.pt).toBe('Mi');
    expect(e2.isNatural).toBe(true);

    const fSharp = getNoteInfo(42, false);
    expect(fSharp.cipher).toBe('F#');
    expect(fSharp.pt).toBe('Fá♯');
    expect(fSharp.isNatural).toBe(false);

    const gFlat = getNoteInfo(42, true);
    expect(gFlat.cipher).toBe('Gb');
    expect(gFlat.pt).toBe('Sol♭');
  });

  it('parses note names with unicode or ASCII accidentals', () => {
    expect(noteNameToPitchClass('C')).toBe(0);
    expect(noteNameToPitchClass('F♯')).toBe(6);
    expect(noteNameToPitchClass('Gb')).toBe(6);
    expect(noteNameToPitchClass('B♭3')).toBe(10);
  });

  it('computes interval labels and scale pitch classes', () => {
    expect(getIntervalLabel(7, 0)).toBe('5J');
    expect(getIntervalLabel(4, 0)).toBe('3M');
    expect(getIntervalLabel(10, 4)).toBe('♯4/♭5');
    expect(getScalePitchClasses(0, [0, 2, 4, 5, 7, 9, 11])).toEqual([
      0, 2, 4, 5, 7, 9, 11
    ]);
  });

  it('calculates beat duration from BPM and time signature denominator', () => {
    expect(getBeatDurationSeconds(120, 4)).toBeCloseTo(0.5, 5);
    expect(getBeatDurationSeconds(120, 8)).toBeCloseTo(0.25, 5);
    expect(getBeatDurationSeconds(60, 4)).toBeCloseTo(1.0, 5);
  });
});
