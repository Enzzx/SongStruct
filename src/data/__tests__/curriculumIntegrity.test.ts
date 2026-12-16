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
    .filter(
      (token): token is { type: 'term'; termId: string; label?: string } =>
        token.type === 'term'
    )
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

  it('contains all 5 sequential narrative Genre Dossiers with acts, contrasts, cues, and inline labs', () => {
    expect(DOSSIERS).toHaveLength(5);

    for (const dossier of DOSSIERS) {
      expect(dossier.definingTraits.length).toBeGreaterThanOrEqual(3);
      expect(dossier.exercises.length).toBeGreaterThanOrEqual(2);

      const sectionHeadings = dossier.blocks.filter((b) => b.type === 'section-heading');
      const contrastCallouts = dossier.blocks.filter((b) => b.type === 'contrast-callout');
      const listeningCues = dossier.blocks.filter((b) => b.type === 'listening-cue');
      const fretboards = dossier.blocks.filter((b) => b.type === 'fretboard');
      const progressionsBlocks = dossier.blocks.filter((b) => b.type === 'progression');
      const metronomes = dossier.blocks.filter((b) => b.type === 'metronome');

      expect(sectionHeadings.length, `section-heading em ${dossier.id}`).toBeGreaterThanOrEqual(3);
      expect(contrastCallouts.length, `contrast-callout em ${dossier.id}`).toBeGreaterThanOrEqual(1);
      expect(listeningCues.length, `listening-cue em ${dossier.id}`).toBeGreaterThanOrEqual(2);
      expect(fretboards.length, `fretboard em ${dossier.id}`).toBeGreaterThanOrEqual(1);
      expect(progressionsBlocks.length, `progression em ${dossier.id}`).toBeGreaterThanOrEqual(1);
      expect(metronomes.length, `metronome em ${dossier.id}`).toBeGreaterThanOrEqual(1);

      const totalProgressions = progressionsBlocks.reduce(
        (sum, b) => sum + (b.type === 'progression' ? b.progressions.length : 0),
        0
      );
      expect(totalProgressions, `total progressions em ${dossier.id}`).toBeGreaterThanOrEqual(2);

      for (const block of dossier.blocks) {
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
      dossier.definingTraits.forEach((trait, idx) =>
        checkText(`dossier:${dossier.id}:trait:${idx}`, trait)
      );

      for (const block of dossier.blocks) {
        if (block.type === 'prose' || block.type === 'deep-dive') {
          block.paragraphs.forEach((p, idx) =>
            checkText(`dossier:${dossier.id}:${block.type}:${idx}`, p)
          );
        } else if (block.type === 'callout') {
          block.items.forEach((item, idx) =>
            checkText(`dossier:${dossier.id}:callout:${idx}`, item)
          );
        } else if (block.type === 'listening-cue') {
          checkText(
            `dossier:${dossier.id}:cue:${block.track}`,
            block.whatToNotice
          );
        } else if (block.type === 'contrast-callout') {
          checkText(
            `dossier:${dossier.id}:contrast:${block.vsGenre}`,
            block.explanation
          );
        } else if (block.type === 'progression') {
          for (const prog of block.progressions) {
            checkText(`dossier:${dossier.id}:prog:${prog.id}:analysis`, prog.analysis);
            if (prog.grooveNote) {
              checkText(`dossier:${dossier.id}:prog:${prog.id}:groove`, prog.grooveNote);
            }
          }
        } else if (block.type === 'exercise' && block.exercise) {
          checkText(
            `dossier:${dossier.id}:inline-ex:${block.exercise.id}`,
            block.exercise.description
          );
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

      for (const block of dossier.blocks) {
        if (
          (block.type === 'listening-cue' || block.type === 'contrast-callout') &&
          block.linkedChapterId
        ) {
          expect(
            CHAPTER_BY_ID[block.linkedChapterId],
            `linkedChapterId inválido em ${dossier.id}: ${block.linkedChapterId}`
          ).toBeDefined();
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
