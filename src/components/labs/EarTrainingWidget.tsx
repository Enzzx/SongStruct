import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Volume2,
  XCircle
} from 'lucide-react';
import { guitarSynth } from '../../audio/GuitarSynth';
import { getNoteInfo } from '../../audio/musicTheory';
import type { EarTrainingCompletion } from '../../hooks/useLocalProgress';
import type { EarTrainingPreset } from '../../types/curriculum';
import { generateEarTrainingRound, type EarTrainingQuestion } from '../../utils/earTraining';

interface EarTrainingWidgetProps {
  preset: EarTrainingPreset;
  savedProgress?: EarTrainingCompletion;
  onCompleteRound?: (presetId: string, score: number, totalQuestions: number) => void;
}

export function EarTrainingWidget({
  preset,
  savedProgress,
  onCompleteRound
}: EarTrainingWidgetProps) {
  const [questions, setQuestions] = useState<EarTrainingQuestion[]>(() =>
    generateEarTrainingRound(preset)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playbackMode, setPlaybackMode] = useState<'separated' | 'together'>(
    preset.defaultPlayback ?? 'separated'
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [roundFinished, setRoundFinished] = useState(false);
  const [hasListenedCurrent, setHasListenedCurrent] = useState(false);
  const [isReplayingRef, setIsReplayingRef] = useState(false);

  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      clearTimeout(id);
    }
    timersRef.current.clear();
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, [clearScheduledTimers]);

  // Reinicia se trocar de preset
  useEffect(() => {
    clearScheduledTimers();
    setQuestions(generateEarTrainingRound(preset));
    setCurrentIdx(0);
    setSelectedId(null);
    setScore(0);
    setRoundFinished(false);
    setHasListenedCurrent(false);
    setIsReplayingRef(false);
  }, [preset, clearScheduledTimers]);

  const currentQuestion = questions[currentIdx];
  const totalQuestions = questions.length;
  const supportsPlaybackToggle =
    preset.mode === 'interval' || preset.mode === 'chord-quality';

  const playNotes = useCallback(
    (midiNotes: number[], mode: 'separated' | 'together') => {
      if (midiNotes.length === 0) return;

      if (preset.mode === 'scale-mode') {
        guitarSynth.playSequence(midiNotes, 260, 1.05);
        return;
      }

      if (mode === 'together') {
        guitarSynth.playChord(midiNotes, 'strum-down', 18, 1.85);
      } else {
        guitarSynth.playSequence(midiNotes, 460, 1.3);
      }
    },
    [preset.mode]
  );

  const handlePlayChallenge = () => {
    if (!currentQuestion) return;
    setHasListenedCurrent(true);
    playNotes(currentQuestion.midiNotes, playbackMode);
  };

  const handleAnswer = (optionId: string) => {
    if (!currentQuestion || selectedId !== null) return;

    const isCorrect = optionId === currentQuestion.item.id;
    setSelectedId(optionId);

    if (isCorrect) {
      setScore((prev) => prev + 1);
    } else {
      setIsReplayingRef(true);
      const replayTimer = setTimeout(() => {
        timersRef.current.delete(replayTimer);
        playNotes(currentQuestion.midiNotes, 'separated');
        const clearLabelTimer = setTimeout(() => {
          timersRef.current.delete(clearLabelTimer);
          setIsReplayingRef(false);
        }, 1200);
        timersRef.current.add(clearLabelTimer);
      }, 380);
      timersRef.current.add(replayTimer);
    }
  };

  const handleNext = () => {
    clearScheduledTimers();
    setIsReplayingRef(false);

    if (currentIdx + 1 >= totalQuestions) {
      setRoundFinished(true);
      onCompleteRound?.(preset.id, score, totalQuestions);
      return;
    }

    setCurrentIdx((idx) => idx + 1);
    setSelectedId(null);
    setHasListenedCurrent(false);
  };

  const handleNewRound = () => {
    clearScheduledTimers();
    setQuestions(generateEarTrainingRound(preset));
    setCurrentIdx(0);
    setSelectedId(null);
    setScore(0);
    setRoundFinished(false);
    setHasListenedCurrent(false);
    setIsReplayingRef(false);
  };

  const progressRatio = roundFinished
    ? 100
    : ((currentIdx + (selectedId !== null ? 1 : 0)) / Math.max(1, totalQuestions)) * 100;

  const playedNotesLabel = currentQuestion
    ? currentQuestion.midiNotes
        .map((m) => {
          const info = getNoteInfo(m);
          return `${info.pt} (${info.fullCipher})`;
        })
        .join(' → ')
    : '';

  return (
    <section className="my-6 rounded-xl border p-5 sm:p-6 space-y-5 bg-[var(--bg-surface)] border-stone-200/80 dark:border-white/[0.08]">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Treino Auditivo
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold mt-0.5">
            {preset.title ?? 'Desafio de Percepção Auditiva'}
          </h3>
          {preset.subtitle && (
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-[60ch]">
              {preset.subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {savedProgress && savedProgress.completedRounds > 0 && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-700/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Melhor: {savedProgress.bestScore}/{savedProgress.totalQuestions}
            </span>
          )}
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-stone-200/80 dark:border-white/[0.08] text-stone-700 dark:text-stone-200">
            {score}/{totalQuestions}
          </span>
        </div>
      </div>

      {/* Barra de progresso */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono opacity-75">
          <span>
            {roundFinished
              ? `Rodada concluída (${totalQuestions}/${totalQuestions})`
              : `Desafio ${currentIdx + 1} de ${totalQuestions}`}
          </span>
          <span>{Math.round(progressRatio)}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden bg-stone-200 dark:bg-[#2A2520]">
          <div
            className="h-full bg-amber-600 dark:bg-amber-500 transition-[width] duration-300"
            style={{ width: `${progressRatio}%` }}
          />
        </div>
      </div>

      {roundFinished ? (
        <div className="p-5 rounded-xl border text-center space-y-4 bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#3A342E]">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-600/15 text-amber-700 dark:text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-2xl font-bold">
              Resultado: {score} de {totalQuestions} acertos
            </h4>
            <p className="text-sm opacity-80 mt-1">
              {score === totalQuestions
                ? 'Ouvido afiado! Você identificou todos os intervalos desta rodada sem hesitação.'
                : score >= Math.ceil(totalQuestions * 0.6)
                ? 'Bom desempenho! Faça mais uma rodada com tônicas sorteadas para consolidar a memória auditiva.'
                : 'Continue treinando com calma — ouça as notas separadas e compare a tensão de cada distância.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNewRound}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Nova Rodada
          </button>
        </div>
      ) : (
        currentQuestion && (
          <div className="space-y-4">
            {/* Controles de áudio do desafio */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border bg-[#FAF8F5] border-stone-200 dark:bg-[#24201C] dark:border-[#3A342E]">
              <button
                type="button"
                onClick={handlePlayChallenge}
                className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors shadow-xs"
              >
                <Volume2 className="w-4 h-4" />
                {hasListenedCurrent ? 'Repetir Desafio' : 'Ouvir Desafio'}
              </button>

              {supportsPlaybackToggle && (
                <div className="inline-flex rounded-lg p-0.5 border border-stone-300/60 dark:border-[#3A342E] bg-white dark:bg-[#1B1815]">
                  <button
                    type="button"
                    onClick={() => setPlaybackMode('separated')}
                    className={`text-xs px-3 py-1.5 rounded-md font-semibold transition-colors ${
                      playbackMode === 'separated'
                        ? 'bg-stone-800 text-white dark:bg-amber-600'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    Notas Separadas
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlaybackMode('together')}
                    className={`text-xs px-3 py-1.5 rounded-md font-semibold transition-colors ${
                      playbackMode === 'together'
                        ? 'bg-stone-800 text-white dark:bg-amber-600'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    Juntas
                  </button>
                </div>
              )}
            </div>

            {/* Opções de resposta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {preset.pool.map((option) => {
                const answered = selectedId !== null;
                const isSelected = selectedId === option.id;
                const isRight = option.id === currentQuestion.item.id;

                let cardStyle =
                  'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/60 dark:bg-[#26221E] dark:border-[#3A342E] dark:hover:border-amber-500/60';
                if (answered) {
                  if (isRight) {
                    cardStyle =
                      'bg-emerald-50 border-emerald-500 text-emerald-950 dark:bg-emerald-950/50 dark:border-emerald-500 dark:text-emerald-100';
                  } else if (isSelected) {
                    cardStyle =
                      'bg-red-50 border-red-500 text-red-950 dark:bg-red-950/50 dark:border-red-500 dark:text-red-100';
                  } else {
                    cardStyle =
                      'opacity-55 bg-[#FAF8F5] border-stone-200 dark:bg-[#221E1A] dark:border-[#332D27]';
                  }
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={answered}
                    onClick={() => handleAnswer(option.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${cardStyle}`}
                  >
                    <div>
                      <div className="font-semibold text-sm sm:text-base">{option.label}</div>
                      {option.shortTag && (
                        <div className="font-mono text-xs opacity-70 mt-0.5">
                          {option.shortTag}
                        </div>
                      )}
                    </div>
                    {answered && isRight && (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    )}
                    {answered && isSelected && !isRight && (
                      <XCircle className="w-5 h-5 shrink-0 text-red-700 dark:text-red-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback e explicação após resposta */}
            {selectedId !== null && (
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  selectedId === currentQuestion.item.id
                    ? 'bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/60'
                    : 'bg-amber-50/70 border-amber-200 dark:bg-amber-950/25 dark:border-amber-800/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif font-bold text-base">
                    {selectedId === currentQuestion.item.id
                      ? `Correto! Era ${currentQuestion.item.label}.`
                      : `Quase — a referência correta era ${currentQuestion.item.label}.`}
                  </span>
                  <span className="font-mono text-xs opacity-80">{playedNotesLabel}</span>
                </div>

                <p className="text-sm leading-relaxed opacity-90">
                  {currentQuestion.item.explanation}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playNotes(currentQuestion.midiNotes, 'separated')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 dark:border-[#3A342E] dark:bg-[#1E1B18] dark:hover:bg-[#2A2520]"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Reouvir referência
                    </button>
                    {isReplayingRef && (
                      <span className="text-xs font-mono opacity-75 animate-pulse">
                        Reproduzindo referência correta...
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white"
                  >
                    {currentIdx + 1 >= totalQuestions ? 'Concluir Rodada' : 'Próximo Desafio'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </section>
  );
}
