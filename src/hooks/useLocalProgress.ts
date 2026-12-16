import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'paper' | 'studio';

export interface EarTrainingCompletion {
  bestScore: number;
  totalQuestions: number;
  completedRounds: number;
  lastCompletedAt: string;
}

interface StoredProgress {
  theme: ThemeMode;
  completedChecklist: Record<string, boolean>;
  completedChapters: string[];
  completedEarTraining: Record<string, EarTrainingCompletion>;
}

const STORAGE_KEY = 'cordas-e-teoria:v1';

const DEFAULT_PROGRESS: StoredProgress = {
  theme: 'paper',
  completedChecklist: {},
  completedChapters: [],
  completedEarTraining: {}
};

function readInitialProgress(): StoredProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      theme: parsed.theme === 'studio' ? 'studio' : 'paper',
      completedChecklist:
        parsed.completedChecklist && typeof parsed.completedChecklist === 'object'
          ? parsed.completedChecklist
          : {},
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      completedEarTraining:
        parsed.completedEarTraining && typeof parsed.completedEarTraining === 'object'
          ? parsed.completedEarTraining
          : {}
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

  const totalChecklistDone = Object.values(progress.completedChecklist).filter(Boolean).length;

  return {
    theme: progress.theme,
    dark: progress.theme === 'studio',
    toggleTheme,
    toggleChecklistItem,
    isChecklistDone,
    getExerciseCompletion,
    toggleChapterCompleted,
    isChapterCompleted,
    recordEarTrainingResult,
    getEarTrainingProgress,
    isEarTrainingCompleted,
    completedChapters: progress.completedChapters,
    totalChecklistDone
  };
}
