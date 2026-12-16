import { describe, expect, it } from 'vitest';
import { identifyChordFromMidi } from '../chordIdentifier';

describe('identifyChordFromMidi', () => {
  it('handles empty, single-note, and dyad inputs gracefully', () => {
    expect(identifyChordFromMidi([]).primaryName).toBe('—');

    const single = identifyChordFromMidi([40]);
    expect(single.primaryName).toBe('E');

    const power = identifyChordFromMidi([40, 47, 52]);
    expect(power.primaryName).toBe('E5');
  });

  it('identifies open triads and inversions accurately', () => {
    const em = identifyChordFromMidi([40, 47, 52, 55, 59, 64]);
    expect(em.primaryName).toBe('Em');
    expect(em.isInversion).toBe(false);

    const cMajor = identifyChordFromMidi([48, 52, 55, 60, 64]);
    expect(cMajor.primaryName).toBe('C');

    // C/E (E2 no baixo)
    const cOverE = identifyChordFromMidi([40, 48, 52, 55, 60]);
    expect(cOverE.primaryName).toBe('C/E');
    expect(cOverE.isInversion).toBe(true);
  });

  it('identifies seventh chords, extensions, and suspended chords', () => {
    expect(identifyChordFromMidi([43, 47, 50, 53, 59, 67]).primaryName).toBe('G7');
    expect(identifyChordFromMidi([48, 52, 55, 59, 64]).primaryName).toBe('C7M');
    expect(identifyChordFromMidi([47, 53, 57, 62]).primaryName).toBe('Bm7♭5');
    expect(identifyChordFromMidi([40, 47, 54, 55, 59, 64]).primaryName).toBe('Em(add9)');
    expect(identifyChordFromMidi([40, 47, 50, 55, 59, 66]).primaryName).toBe('Em9');
    expect(identifyChordFromMidi([50, 57, 62, 67]).primaryName).toBe('Dsus4');
    expect(identifyChordFromMidi([43, 53, 59, 64]).primaryName).toBe('G13');
  });
});
