import type { GuidedSong, RealSongStudy } from '../../types/curriculum';
import { REAL_SONG_STUDIES } from './realSongs';
import { SONGS_VOL_1_TO_5 } from './songsVol1to5';
import { SONGS_VOL_6_TO_10 } from './songsVol6to10';

export const GUIDED_SONGS: GuidedSong[] = [...SONGS_VOL_1_TO_5, ...SONGS_VOL_6_TO_10];

export const SONG_BY_ID: Record<string, GuidedSong> = Object.fromEntries(
  GUIDED_SONGS.map((song) => [song.id, song])
);

export const REAL_SONG_BY_ID: Record<string, RealSongStudy> = Object.fromEntries(
  REAL_SONG_STUDIES.map((song) => [song.id, song])
);

export { REAL_SONG_STUDIES };

export function getSongForVolume(volumeNumber: number): GuidedSong | undefined {
  return GUIDED_SONGS.find((song) => song.volumeNumber === volumeNumber);
}

export function getRealSongForVolume(volumeNumber: number): RealSongStudy | undefined {
  return REAL_SONG_STUDIES.find((song) => song.volumeNumber === volumeNumber);
}

export function getSongsForChapter(chapterId: string): GuidedSong[] {
  return GUIDED_SONGS.filter(
    (song) => song.chapterId === chapterId || song.linkedChapterIds.includes(chapterId)
  );
}

function normalizeMatchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function matchesLocalTabFile(song: RealSongStudy, fileName: string): boolean {
  const normalizedName = normalizeMatchText(fileName);
  const compactName = normalizedName.replace(/\s+/g, '');
  const prefix = normalizeMatchText(song.localFilePrefix).replace(/\s+/g, '');

  if (prefix && compactName.startsWith(prefix)) {
    return true;
  }

  const keywords =
    song.localMatchKeywords && song.localMatchKeywords.length > 0
      ? song.localMatchKeywords
      : [song.title];

  return keywords.some((kw) => {
    const normKw = normalizeMatchText(kw);
    return normKw.length > 0 && normalizedName.includes(normKw);
  });
}
