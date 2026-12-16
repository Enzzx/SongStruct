import { useCallback, useEffect, useState } from 'react';
import { CORE_CHAPTERS, DEEP_DIVE_CHAPTERS } from '../data/volumes';

export type ThemeMode = 'paper' | 'studio';
export type SidebarTrackMode = 'essential' | 'complete';

export interface EarTrainingCompletion {
  bestScore: number;
  totalQuestions: number;
  completedRounds: number;
  lastCompletedAt: string;
}

interface StoredProgress {
  theme: ThemeMode;
  sidebarTrackMode: SidebarTrackMode;
  completedChecklist: Record<string, boolean>;
  completedChapters: string[];
  completedSongs: string[];
  completedEarTraining: Record<string, EarTrainingCompletion>;
}

const STORAGE_KEY = 'cordas-e-teoria:v1';

const DEFAULT_PROGRESS: StoredProgress = {
  theme: 'paper',
  sidebarTrackMode: 'complete',
  completedChecklist: {},
  completedChapters: [],
  completedSongs: [],
  completedEarTraining: {}
};

function migrateLegacyChapterId(id: string): string {
  const match = /^cap-(\d{2})$/.exec(id);
  return match ? `vol-${match[1]}-core` : id;
}

function readInitialProgress(): StoredProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;

    const rawChapters = Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [];
    const migratedChapters = Array.from(new Set(rawChapters.map(migrateLegacyChapterId)));
    const completedSongs = Array.isArray(parsed.completedSongs) ? parsed.completedSongs : [];

    const rawEar =
      parsed.completedEarTraining && typeof parsed.completedEarTraining === 'object'
        ? parsed.completedEarTraining
        : {};
    const migratedEar: Record<string, EarTrainingCompletion> = { ...rawEar };
    if (migratedEar['cap-01-ear-training'] && !migratedEar['vol-01-ear-training']) {
      migratedEar['vol-01-ear-training'] = migratedEar['cap-01-ear-training'];
      delete migratedEar['cap-01-ear-training'];
    }

    return {
      theme: parsed.theme === 'studio' ? 'studio' : 'paper',
      sidebarTrackMode: parsed.sidebarTrackMode === 'essential' ? 'essential' : 'complete',
      completedChecklist:
        parsed.completedChecklist && typeof parsed.completedChecklist === 'object'
          ? parsed.completedChecklist
          : {},
      completedChapters: migratedChapters,
      completedSongs,
      completedEarTraining: migratedEar
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useLocalProgress() {
  const [progress, setProgress] = useState<StoredProgress>(readInitialProgress);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', progress.theme === 'studio');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignora erro de quota/modo privado
    }
  }, [progress]);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'paper' ? 'studio' : 'paper'
    }));
  }, []);

  const setSidebarTrackMode = useCallback((mode: SidebarTrackMode) => {
    setProgress((prev) => ({
      ...prev,
      sidebarTrackMode: mode
    }));
  }, []);

  const toggleChecklistItem = useCallback((exerciseId: string, itemIndex: number) => {
    const key = `${exerciseId}:${itemIndex}`;
    setProgress((prev) => ({
      ...prev,
      completedChecklist: {
        ...prev.completedChecklist,
        [key]: !prev.completedChecklist[key]
      }
    }));
  }, []);

  const isChecklistDone = useCallback(
    (exerciseId: string, itemIndex: number): boolean => {
      return Boolean(progress.completedChecklist[`${exerciseId}:${itemIndex}`]);
    },
    [progress.completedChecklist]
  );

  const getExerciseCompletion = useCallback(
    (exerciseId: string, totalItems: number) => {
      let done = 0;
      for (let i = 0; i < totalItems; i++) {
        if (progress.completedChecklist[`${exerciseId}:${i}`]) done++;
      }
      return {
        done,
        total: totalItems,
        isComplete: totalItems > 0 && done === totalItems
      };
    },
    [progress.completedChecklist]
  );

  const toggleChapterCompleted = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId]
      };
    });
  }, []);

  const isChapterCompleted = useCallback(
    (chapterId: string) => progress.completedChapters.includes(chapterId),
    [progress.completedChapters]
  );

  const toggleSongCompleted = useCallback((songId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSongs.includes(songId);
      return {
        ...prev,
        completedSongs: exists
          ? prev.completedSongs.filter((id) => id !== songId)
          : [...prev.completedSongs, songId]
      };
    });
  }, []);

  const isSongCompleted = useCallback(
    (songId: string) => progress.completedSongs.includes(songId),
    [progress.completedSongs]
  );

  const recordEarTrainingResult = useCallback(
    (presetId: string, score: number, totalQuestions: number) => {
      setProgress((prev) => {
        const existing = prev.completedEarTraining[presetId];
        const nextBest = existing ? Math.max(existing.bestScore, score) : score;
        return {
          ...prev,
          completedEarTraining: {
            ...prev.completedEarTraining,
            [presetId]: {
              bestScore: nextBest,
              totalQuestions,
              completedRounds: (existing?.completedRounds ?? 0) + 1,
              lastCompletedAt: new Date().toISOString()
            }
          }
        };
      });
    },
    []
  );

  const getEarTrainingProgress = useCallback(
    (presetId: string): EarTrainingCompletion | undefined => {
      return progress.completedEarTraining[presetId];
    },
    [progress.completedEarTraining]
  );

  const isEarTrainingCompleted = useCallback(
    (presetId: string): boolean => {
      return (progress.completedEarTraining[presetId]?.completedRounds ?? 0) > 0;
    },
    [progress.completedEarTraining]
  );

  const completedCoreCount = CORE_CHAPTERS.filter((ch) =>
    progress.completedChapters.includes(ch.id)
  ).length;
  const totalCoreCount = CORE_CHAPTERS.length;

  const completedCoreEarCount = CORE_CHAPTERS.filter((ch) => {
    const earBlock = ch.blocks.find((b) => b.type === 'ear-training');
    if (!earBlock || earBlock.type !== 'ear-training') return false;
    return (progress.completedEarTraining[earBlock.preset.id]?.completedRounds ?? 0) > 0;
  }).length;

  const completedDeepDiveCount = DEEP_DIVE_CHAPTERS.filter((ch) =>
    progress.completedChapters.includes(ch.id)
  ).length;
  const totalDeepDiveCount = DEEP_DIVE_CHAPTERS.length;

  const totalChecklistDone = Object.values(progress.completedChecklist).filter(Boolean).length;

  return {
    theme: progress.theme,
    dark: progress.theme === 'studio',
    toggleTheme,
    sidebarTrackMode: progress.sidebarTrackMode,
    setSidebarTrackMode,
    toggleChecklistItem,
    isChecklistDone,
    getExerciseCompletion,
    toggleChapterCompleted,
    isChapterCompleted,
    toggleSongCompleted,
    isSongCompleted,
    completedSongs: progress.completedSongs,
    completedSongsCount: progress.completedSongs.length,
    recordEarTrainingResult,
    getEarTrainingProgress,
    isEarTrainingCompleted,
    completedChapters: progress.completedChapters,
    completedCoreCount,
    totalCoreCount,
    completedCoreEarCount,
    completedDeepDiveCount,
    totalDeepDiveCount,
    totalChecklistDone
  };
}
