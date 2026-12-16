import { describe, expect, it } from 'vitest';
import { parseRichText } from '../../utils/termParser';
import { DOSSIERS, getDossierExercisesForChapter } from '../dossiers';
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

describe('Curriculum & Dossiers Cross-Reference Integrity', () => {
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

  it('contains all 5 Genre Dossiers with pioneers, track breakdowns, fretboard lab, and exercises', () => {
    expect(DOSSIERS).toHaveLength(5);

    for (const dossier of DOSSIERS) {
      expect(dossier.pioneersAndInfluences.length).toBeGreaterThanOrEqual(3);
      expect(dossier.trackBreakdowns.length).toBeGreaterThanOrEqual(3);
      expect(dossier.progressions.length).toBeGreaterThanOrEqual(2);
      expect(dossier.exercises.length).toBeGreaterThanOrEqual(2);

      if (dossier.signatureFretboardLab.preset.tuningId) {
        expect(TUNINGS[dossier.signatureFretboardLab.preset.tuningId]).toBeDefined();
      }
      if (dossier.chordsToInspect) {
        for (const chord of dossier.chordsToInspect) {
          if (chord.tuningId) {
            expect(TUNINGS[chord.tuningId]).toBeDefined();
          }
        }
      }
    }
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

  it('verifies every {{term:...}} reference across all chapters and all 5 dossiers exists in glossary.ts', () => {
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

    for (const dossier of DOSSIERS) {
      checkText(`dossier:${dossier.id}:overview`, dossier.overview);
      checkText(
        `dossier:${dossier.id}:fretboard`,
        dossier.signatureFretboardLab.description
      );
      if (dossier.featuredTimeSignature) {
        checkText(
          `dossier:${dossier.id}:timeSignature`,
          dossier.featuredTimeSignature.description
        );
      }
      for (const pioneer of dossier.pioneersAndInfluences) {
        checkText(
          `dossier:${dossier.id}:pioneer:${pioneer.artist}`,
          pioneer.theoreticalImpact
        );
      }
      for (const prog of dossier.progressions) {
        checkText(`dossier:${dossier.id}:prog:${prog.id}:analysis`, prog.analysis);
        if (prog.grooveNote) {
          checkText(`dossier:${dossier.id}:prog:${prog.id}:groove`, prog.grooveNote);
        }
      }
      for (const ex of dossier.exercises) {
        checkText(`dossier:${dossier.id}:ex:${ex.id}`, ex.description);
      }
    }

    expect(missingTerms).toEqual([]);
  });

  it('verifies every relatedChapterId in glossary.ts and all chapter links in the 5 dossiers exist', () => {
    for (const term of GLOSSARY_TERMS) {
      if (term.relatedChapterId) {
        expect(CHAPTER_BY_ID[term.relatedChapterId]).toBeDefined();
      }
    }

    for (const dossier of DOSSIERS) {
      for (const prereq of dossier.prerequisiteChapterIds) {
        expect(CHAPTER_BY_ID[prereq]).toBeDefined();
      }

      for (const dna of dossier.theoreticalDNA) {
        expect(CHAPTER_BY_ID[dna.linkedChapterId]).toBeDefined();
      }

      for (const tech of dossier.idiomaticTechniques) {
        if (tech.linkedChapterId) {
          expect(CHAPTER_BY_ID[tech.linkedChapterId]).toBeDefined();
        }
      }

      for (const ex of dossier.exercises) {
        for (const linkedId of ex.linkedChapterIds) {
          expect(CHAPTER_BY_ID[linkedId]).toBeDefined();
        }
      }
    }

    expect(getDossierExercisesForChapter('vol-02-core').length).toBeGreaterThanOrEqual(2);
    expect(getDossierExercisesForChapter('vol-09-core').length).toBeGreaterThanOrEqual(2);
  });
});
