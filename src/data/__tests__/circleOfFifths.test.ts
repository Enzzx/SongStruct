import { describe, expect, it } from 'vitest';
import { CIRCLE_OF_FIFTHS_KEYS, getCircleNeighbors } from '../circleOfFifths';

describe('circleOfFifths data', () => {
  it('contains all 12 clockwise key positions with valid scales and 7 diatonic chords', () => {
    expect(CIRCLE_OF_FIFTHS_KEYS).toHaveLength(12);

    CIRCLE_OF_FIFTHS_KEYS.forEach((key, idx) => {
      expect(key.position).toBe(idx);
      expect(key.majorScaleNotes).toHaveLength(7);
      expect(key.relativeMinorScaleNotes).toHaveLength(7);
      expect(key.diatonicChords).toHaveLength(7);
      expect(key.diatonicChords.map((c) => c.roman)).toEqual([
        'I',
        'ii',
        'iii',
        'IV',
        'V',
        'vi',
        'vii°'
      ]);
      expect(key.accidentals).toHaveLength(key.accidentalCount);
    });
  });

  it('has exact sharp and flat key signature orders', () => {
    const aMajor = CIRCLE_OF_FIFTHS_KEYS.find((k) => k.id === 'A');
    expect(aMajor?.accidentals).toEqual(['F♯', 'C♯', 'G♯']);
    expect(aMajor?.minorLabel).toBe('F♯m');

    const eFlatMajor = CIRCLE_OF_FIFTHS_KEYS.find((k) => k.id === 'Eb');
    expect(eFlatMajor?.accidentals).toEqual(['B♭', 'E♭', 'A♭']);
    expect(eFlatMajor?.minorLabel).toBe('Cm');
  });

  it('computes IV and V neighbors with wrap-around', () => {
    // C (pos 0) -> IV = F (11), V = G (1)
    expect(getCircleNeighbors(0)).toEqual({ ivIndex: 11, vIndex: 1 });
    // F (pos 11) -> IV = Bb (10), V = C (0)
    expect(getCircleNeighbors(11)).toEqual({ ivIndex: 10, vIndex: 0 });
  });
});
