import { describe, expect, it } from 'vitest';
import { parseRichText } from '../../utils/termParser';
import { PROG_ROCK_DOSSIER } from '../dossiers/progRock';
import { GLOSSARY_BY_ID, GLOSSARY_TERMS } from '../glossary';
import { TUNINGS } from '../tunings';
import {
  ALL_CHAPTERS,
  CHAPTER_BY_ID,
  CORE_CHAPTERS,
  DEEP_DIVE_CHAPTERS,
  VOLUMES
} from '../volumes';

function extractTermIds(text: string): string[] {
  return parseRichText(text)
    .filter((token): token is { type: 'term'; termId: string; label?: string } => token.type === 'term')
    .map((token) => token.termId);
}

describe('Curriculum & Cross-Reference Integrity', () => {
  it('organizes 10 Volumes with 1 core chapter each and 9 deep-dive chapters (19 total)', () => {
    expect(VOLUMES).toHaveLength(10);
    expect(CORE_CHAPTERS).toHaveLength(10);
    expect(DEEP_DIVE_CHAPTERS).toHaveLength(9);
    expect(ALL_CHAPTERS).toHaveLength(19);

    VOLUMES.forEach((vol, idx) => {
      expect(vol.number).toBe(idx + 1);
      expect(vol.chapters.length).toBeGreaterThanOrEqual(1);
      expect(vol.chapters[0].kind).toBe('core');
    });
  });

  it('requires editorial 3-part framing (whyItMatters + whenToUse) and valid blocks in all 19 chapters', () => {
    for (const ch of ALL_CHAPTERS) {
      expect(ch.whyItMatters.trim().length).toBeGreaterThan(40);
      expect(ch.whenToUse.length).toBeGreaterThanOrEqual(2);

      if (ch.kind === 'core') {
        const hasEarTraining = ch.blocks.some((b) => b.type === 'ear-training');
        expect(hasEarTraining).toBe(true);
      }

      for (const block of ch.blocks) {
        if (block.type === 'fretboard' && block.preset.tuningId) {
          expect(TUNINGS[block.preset.tuningId]).toBeDefined();
        }
        if (block.type === 'chord-xray') {
          for (const chord of block.chords) {
            if (chord.tuningId) {
              expect(TUNINGS[chord.tuningId]).toBeDefined();
            }
          }
        }
      }
    }
  });

  it('verifies every {{term:...}} reference across all chapters and dossier exercises exists in glossary.ts', () => {
    const missingTerms: string[] = [];

    const checkText = (source: string, text: string) => {
      for (const termId of extractTermIds(text)) {
        if (!GLOSSARY_BY_ID[termId]) {
          missingTerms.push(`${source} -> {{term:${termId}}}`);
        }
      }
    };

    for (const ch of ALL_CHAPTERS) {
      for (const block of ch.blocks) {
        if (block.type === 'prose' || block.type === 'deep-dive') {
          block.paragraphs.forEach((p, idx) => checkText(`${ch.id} (${block.type} #${idx})`, p));
        } else if (block.type === 'callout') {
          block.items.forEach((item, idx) => checkText(`${ch.id} (callout #${idx})`, item));
        } else if (block.type === 'exercise' && block.exercise) {
          checkText(`${ch.id} (exercise ${block.exercise.id})`, block.exercise.description);
        }
      }
    }

    for (const ex of PROG_ROCK_DOSSIER.exercises) {
      checkText(`dossier:${PROG_ROCK_DOSSIER.id}:${ex.id}`, ex.description);
    }

    expect(missingTerms).toEqual([]);
  });

  it('verifies every relatedChapterId in glossary.ts and linked chapters in Prog Rock dossier exist', () => {
    for (const term of GLOSSARY_TERMS) {
      if (term.relatedChapterId) {
        expect(CHAPTER_BY_ID[term.relatedChapterId]).toBeDefined();
      }
    }

    for (const prereq of PROG_ROCK_DOSSIER.prerequisiteChapterIds) {
      expect(CHAPTER_BY_ID[prereq]).toBeDefined();
    }

    for (const dna of PROG_ROCK_DOSSIER.theoreticalDNA) {
      expect(CHAPTER_BY_ID[dna.linkedChapterId]).toBeDefined();
    }

    for (const ex of PROG_ROCK_DOSSIER.exercises) {
      for (const linkedId of ex.linkedChapterIds) {
        expect(CHAPTER_BY_ID[linkedId]).toBeDefined();
      }
    }
  });
});
