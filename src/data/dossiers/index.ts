import type { CrossReferenceExercise, GenreDossier } from '../../types/curriculum';
import { BLUES_ACOUSTICO_DOSSIER } from './bluesAcoustico';
import { BOSSA_NOVA_MPB_DOSSIER } from './bossaNovaMpb';
import { FOLK_POP_DOSSIER } from './folkPop';
import { PROG_ROCK_DOSSIER } from './progRock';
import { ROCK_CLASSICO_ALT_DOSSIER } from './rockClassicoAlt';

export const DOSSIERS: GenreDossier[] = [
  FOLK_POP_DOSSIER,
  BLUES_ACOUSTICO_DOSSIER,
  ROCK_CLASSICO_ALT_DOSSIER,
  BOSSA_NOVA_MPB_DOSSIER,
  PROG_ROCK_DOSSIER
];

export const DOSSIER_BY_ID: Record<string, GenreDossier> = Object.fromEntries(
  DOSSIERS.map((dossier) => [dossier.id, dossier])
);

export interface LinkedDossierExercise {
  dossierId: string;
  dossierName: string;
  exercise: CrossReferenceExercise;
}

export function getDossierExercisesForChapter(
  chapterId: string
): LinkedDossierExercise[] {
  const results: LinkedDossierExercise[] = [];
  for (const dossier of DOSSIERS) {
    for (const exercise of dossier.exercises) {
      if (exercise.linkedChapterIds.includes(chapterId)) {
        results.push({
          dossierId: dossier.id,
          dossierName: dossier.name,
          exercise
        });
      }
    }
  }
  return results;
}
