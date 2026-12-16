import type { EarTrainingPoolItem, EarTrainingPreset } from '../types/curriculum';

export interface EarTrainingQuestion {
  index: number;
  item: EarTrainingPoolItem;
  rootMidi: number;
  midiNotes: number[];
}

export function resolveQuestionMidiNotes(
  item: EarTrainingPoolItem,
  rootMidi: number,
  allowRootRandomization: boolean
): number[] {
  if (item.semitoneOffsets && item.semitoneOffsets.length > 0) {
    return item.semitoneOffsets.map((offset) => rootMidi + offset);
  }

  const baseNotes = item.midiNotes ?? [];
  if (baseNotes.length === 0) return [];

  if (!allowRootRandomization) {
    return [...baseNotes];
  }

  const baseRoot = baseNotes[0];
  return baseNotes.map((note) => rootMidi + (note - baseRoot));
}

export function generateEarTrainingRound(
  preset: EarTrainingPreset,
  rng: () => number = Math.random
): EarTrainingQuestion[] {
  const pool = preset.pool;
  if (pool.length === 0) return [];

  const total = Math.max(1, preset.questionsPerRound ?? 5);
  const [minRoot, maxRoot] = preset.rootMidiRange ?? [40, 55];
  const safeMin = Math.min(minRoot, maxRoot);
  const safeMax = Math.max(minRoot, maxRoot);
  const span = safeMax - safeMin + 1;

  const questions: EarTrainingQuestion[] = [];
  let prevItemId: string | null = null;

  for (let i = 0; i < total; i++) {
    const candidates: EarTrainingPoolItem[] =
      pool.length > 1 && prevItemId
        ? pool.filter((entry) => entry.id !== prevItemId)
        : pool;

    const chosenIdx = Math.min(
      candidates.length - 1,
      Math.floor(rng() * candidates.length)
    );
    const item: EarTrainingPoolItem = candidates[chosenIdx];
    prevItemId = item.id;

    const rootMidi = preset.allowRootRandomization
      ? safeMin + Math.min(span - 1, Math.floor(rng() * span))
      : item.midiNotes?.[0] ?? safeMin;

    const midiNotes = resolveQuestionMidiNotes(
      item,
      rootMidi,
      preset.allowRootRandomization
    );

    questions.push({
      index: i,
      item,
      rootMidi,
      midiNotes
    });
  }

  return questions;
}
