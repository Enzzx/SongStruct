import { describe, expect, it } from 'vitest';
import {
  CHORD_QUALITIES,
  CHORD_ROOTS,
  getChordVoicings,
  QUALITY_BY_ID
} from '../chordVoicings';

describe('chordVoicings universal generator', () => {
  it('generates at least one physically valid voicing for all 12 roots × 18 qualities', () => {
    for (const root of CHORD_ROOTS) {
      for (const quality of CHORD_QUALITIES) {
        const voicings = getChordVoicings(root.pitchClass, quality.id);
        expect(voicings.length).toBeGreaterThanOrEqual(1);

        for (const v of voicings) {
          expect(v.midiNotes.length).toBeGreaterThanOrEqual(2);

          const pressedFrets = v.positions
            .map((p) => p.fret)
            .filter((f): f is number => typeof f === 'number');

          // Nenhum traste negativo e abertura confortável
          for (const f of pressedFrets) {
            expect(f).toBeGreaterThanOrEqual(0);
            expect(f).toBeLessThanOrEqual(20);
          }

          const nonZeroFrets = pressedFrets.filter((f) => f > 0);
          if (nonZeroFrets.length >= 2) {
            const span = Math.max(...nonZeroFrets) - Math.min(...nonZeroFrets);
            expect(span).toBeLessThanOrEqual(4);
          }

          // Todas as notas tocadas devem pertencer à fórmula do acorde
          const allowedPcs = new Set(
            QUALITY_BY_ID[quality.id].intervals.map(
              (step) => (root.pitchClass + step) % 12
            )
          );
          for (const midi of v.midiNotes) {
            expect(allowedPcs.has(midi % 12)).toBe(true);
          }
        }
      }
    }
  });
});
