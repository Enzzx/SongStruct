import type { Volume, VolumeChapter, VolumePartGroup } from '../../types/curriculum';
import { VOLUME_01 } from './vol01';
import { VOLUME_02 } from './vol02';
import { VOLUME_03 } from './vol03';
import { VOLUME_04 } from './vol04';
import { VOLUME_05 } from './vol05';
import { VOLUME_06 } from './vol06';
import { VOLUME_07 } from './vol07';
import { VOLUME_08 } from './vol08';
import { VOLUME_09 } from './vol09';
import { VOLUME_10 } from './vol10';

export const VOLUMES: Volume[] = [
  VOLUME_01,
  VOLUME_02,
  VOLUME_03,
  VOLUME_04,
  VOLUME_05,
  VOLUME_06,
  VOLUME_07,
  VOLUME_08,
  VOLUME_09,
  VOLUME_10
];

export const VOLUME_BY_ID: Record<string, Volume> = Object.fromEntries(
  VOLUMES.map((vol) => [vol.id, vol])
);

export const ALL_CHAPTERS: VolumeChapter[] = VOLUMES.flatMap((vol) => vol.chapters);

export const CORE_CHAPTERS: VolumeChapter[] = ALL_CHAPTERS.filter(
  (ch) => ch.kind === 'core'
);

export const DEEP_DIVE_CHAPTERS: VolumeChapter[] = ALL_CHAPTERS.filter(
  (ch) => ch.kind === 'deep-dive'
);

export const CHAPTER_BY_ID: Record<string, VolumeChapter> = Object.fromEntries(
  ALL_CHAPTERS.map((ch) => [ch.id, ch])
);

const PART_NAMES: Record<1 | 2 | 3 | 4, { part: string; title: string }> = {
  1: { part: 'Parte I', title: 'Fundamentos e Mecânica' },
  2: { part: 'Parte II', title: 'Tonalidade e Mapa do Braço' },
  3: { part: 'Parte III', title: 'Harmonia Expandida' },
  4: { part: 'Parte IV', title: 'Arranjo e Complexidade' }
};

export const VOLUME_PARTS: VolumePartGroup[] = ([1, 2, 3, 4] as const).map((partNum) => ({
  part: PART_NAMES[partNum].part,
  partNumber: partNum,
  title: PART_NAMES[partNum].title,
  volumes: VOLUMES.filter((v) => v.part === partNum)
}));

export function getVolumeForChapter(chapterId: string): Volume | undefined {
  const ch = CHAPTER_BY_ID[chapterId];
  return ch ? VOLUME_BY_ID[ch.volumeId] : undefined;
}

export function getNextVolumeCoreChapter(currentVolumeNumber: number): VolumeChapter | undefined {
  const nextVol = VOLUMES.find((v) => v.number === currentVolumeNumber + 1);
  if (!nextVol) return undefined;
  return nextVol.chapters.find((c) => c.kind === 'core') ?? nextVol.chapters[0];
}
