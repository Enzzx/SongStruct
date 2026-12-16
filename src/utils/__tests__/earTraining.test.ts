import { describe, expect, it } from 'vitest';
import type { EarTrainingPreset } from '../../types/curriculum';
import { generateEarTrainingRound, resolveQuestionMidiNotes } from '../earTraining';

const SAMPLE_PRESET: EarTrainingPreset = {
  id: 'test-preset',
  mode: 'interval',
  questionsPerRound: 5,
  allowRootRandomization: true,
  rootMidiRange: [40, 52],
  pool: [
    {
      id: 'semitom',
      label: 'Semitom',
      semitoneOffsets: [0, 1],
      explanation: '1 semitom'
    },
    {
      id: 'tom',
      label: 'Tom',
      semitoneOffsets: [0, 2],
      explanation: '2 semitons'
    },
    {
      id: 'quarta',
      label: 'Quarta Justa',
      semitoneOffsets: [0, 5],
      explanation: '5 semitons'
    }
  ]
};

describe('earTraining utilities', () => {
  it('resolves MIDI notes from semitoneOffsets and midiNotes with optional transposition', () => {
    expect(
      resolveQuestionMidiNotes(SAMPLE_PRESET.pool[2], 45, true)
    ).toEqual([45, 50]);

    const fixedChord = {
      id: 'major',
      label: 'Maior',
      midiNotes: [48, 52, 55],
      explanation: 'Tríade maior'
    };

    expect(resolveQuestionMidiNotes(fixedChord, 43, false)).toEqual([48, 52, 55]);
    expect(resolveQuestionMidiNotes(fixedChord, 43, true)).toEqual([43, 47, 50]);
  });

  it('generates requested round length without consecutive duplicates and within root range', () => {
    let seed = 0.13;
    const deterministicRng = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    const round = generateEarTrainingRound(SAMPLE_PRESET, deterministicRng);
    expect(round).toHaveLength(5);

    for (let i = 0; i < round.length; i++) {
      expect(round[i].rootMidi).toBeGreaterThanOrEqual(40);
      expect(round[i].rootMidi).toBeLessThanOrEqual(52);
      if (i > 0) {
        expect(round[i].item.id).not.toBe(round[i - 1].item.id);
      }
    }
  });
});
