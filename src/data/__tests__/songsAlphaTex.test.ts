import { describe, expect, it } from 'vitest';
import * as alphaTab from '@coderline/alphatab';
import { GLOSSARY_BY_ID } from '../glossary';
import { GUIDED_SONGS, REAL_SONG_STUDIES } from '../songs';
import { CHAPTER_BY_ID } from '../volumes';
import { parseRichText } from '../../utils/termParser';
import { listStoredSongTabIds, loadSongTab } from '../../utils/tabStorage';

describe('Integridade e Parsing alphaTex das Músicas Guiadas e Músicas Reais', () => {
  it('possui exatamente 1 estudo integrado e 1 música real para cada um dos 10 Volumes', () => {
    expect(GUIDED_SONGS).toHaveLength(10);
    expect(REAL_SONG_STUDIES).toHaveLength(10);

    const guidedVols = GUIDED_SONGS.map((s) => s.volumeNumber).sort((a, b) => a - b);
    const realVols = REAL_SONG_STUDIES.map((s) => s.volumeNumber).sort((a, b) => a - b);
    expect(guidedVols).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(realVols).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('todas as partituras alphaTex são válidas no AlphaTexImporter sem erros', () => {
    for (const song of GUIDED_SONGS) {
      const importer = new alphaTab.importer.AlphaTexImporter();
      const bytes = new TextEncoder().encode(song.alphaTex);
      importer.init(alphaTab.io.ByteBuffer.fromBuffer(bytes), new alphaTab.Settings());
      let score: alphaTab.model.Score;
      try {
        score = importer.readScore();
      } catch (err) {
        const diags = [
          ...importer.lexerDiagnostics,
          ...importer.parserDiagnostics,
          ...importer.semanticDiagnostics
        ].map((d) => `L${d.start?.line}:${d.start?.col} ${d.message}`);
        throw new Error(`Falha ao parsear ${song.id}: ${diags.join(' | ')} (${String(err)})`);
      }

      const parserErrors = [...importer.parserDiagnostics].filter((d) => d.severity === 2);
      const semanticErrors = [...importer.semanticDiagnostics].filter((d) => d.severity === 2);
      expect(parserErrors, `Parser errors em ${song.id}`).toEqual([]);
      expect(semanticErrors, `Semantic errors em ${song.id}`).toEqual([]);
      expect(score.tracks.length, `Tracks em ${song.id}`).toBeGreaterThanOrEqual(1);
      expect(score.masterBars.length, `Compassos em ${song.id}`).toBeGreaterThanOrEqual(12);

      for (const guide of song.measureGuides) {
        expect(guide.startBar).toBeGreaterThanOrEqual(1);
        expect(guide.endBar).toBeGreaterThanOrEqual(guide.startBar);
        expect(guide.endBar, `endBar fora do limite em ${song.id}`).toBeLessThanOrEqual(
          score.masterBars.length
        );
      }
    }
  });

  it('todos os links de capítulos e termos {{term:...}} das músicas integradas e reais existem', () => {
    const checkTerms = (source: string, text: string) => {
      const tokens = parseRichText(text);
      for (const token of tokens) {
        if (token.type === 'term') {
          expect(
            GLOSSARY_BY_ID[token.termId],
            `Termo inválido {{term:${token.termId}}} em ${source}`
          ).toBeDefined();
        }
      }
    };

    for (const song of GUIDED_SONGS) {
      expect(CHAPTER_BY_ID[song.chapterId], `chapterId inválido em ${song.id}`).toBeDefined();
      for (const linkedId of song.linkedChapterIds) {
        expect(
          CHAPTER_BY_ID[linkedId],
          `linkedChapterId inválido em ${song.id}: ${linkedId}`
        ).toBeDefined();
      }
      for (const guide of song.measureGuides) {
        checkTerms(song.id, guide.coachingNote);
      }
    }

    for (const realSong of REAL_SONG_STUDIES) {
      expect(CHAPTER_BY_ID[realSong.chapterId], `chapterId inválido em ${realSong.id}`).toBeDefined();
      for (const linkedId of realSong.linkedChapterIds) {
        expect(
          CHAPTER_BY_ID[linkedId],
          `linkedChapterId inválido em ${realSong.id}: ${linkedId}`
        ).toBeDefined();
      }
      checkTerms(`${realSong.id}:why`, realSong.whyThisSong);
      for (const guide of realSong.measureGuides) {
        checkTerms(`${realSong.id}:guide`, guide.coachingNote);
      }
    }
  });

  it('tabStorage faz fallback seguro fora do navegador (sem IndexedDB)', async () => {
    await expect(listStoredSongTabIds()).resolves.toEqual([]);
    await expect(loadSongTab('real-vol-01-nothing-else-matters')).resolves.toBeNull();
  });
});
