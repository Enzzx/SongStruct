import { useCallback, useEffect, useRef, useState } from 'react';
import { MetronomeEngine, TIME_SIGNATURE_PRESETS } from '../audio/MetronomeEngine';
import type { TimeSignatureConfig } from '../types/curriculum';

export function useMetronome(initialBpm = 70, initialTimeSig?: TimeSignatureConfig) {
  const resolvedInitialSig = initialTimeSig ?? TIME_SIGNATURE_PRESETS['4/4'];

  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpmState] = useState(initialBpm);
  const [timeSig, setTimeSigState] = useState<TimeSignatureConfig>(resolvedInitialSig);
  const [currentBeat, setCurrentBeat] = useState(-1);

  const engineRef = useRef<MetronomeEngine | null>(null);
  const tapTimesRef = useRef<number[]>([]);

  if (!engineRef.current) {
    engineRef.current = new MetronomeEngine({
      bpm: initialBpm,
      timeSignature: resolvedInitialSig
    });
  }

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    engine.setOnBeat((beatIndex) => {
      setCurrentBeat(beatIndex);
    });

    return () => {
      engine.stop();
      engine.setOnBeat(undefined);
    };
  }, []);

  const setBpm = useCallback((updater: number | ((prev: number) => number)) => {
    setBpmState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const clamped = Math.min(220, Math.max(40, Math.round(next)));
      engineRef.current?.setBpm(clamped);
      return clamped;
    });
  }, []);

  const setTimeSig = useCallback((nextSig: TimeSignatureConfig) => {
    setTimeSigState(nextSig);
    setCurrentBeat(-1);
    engineRef.current?.setTimeSignature(nextSig);
  }, []);

  const start = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.setBpm(bpm);
    engine.setTimeSignature(timeSig);
    engine.start();
    setIsPlaying(true);
  }, [bpm, timeSig]);

  const stop = useCallback(() => {
    engineRef.current?.stop();
    setIsPlaying(false);
    setCurrentBeat(-1);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) stop();
    else start();
  }, [isPlaying, start, stop]);

  const tapTempo = useCallback(() => {
    const now = performance.now();
    const taps = tapTimesRef.current.filter((t) => now - t < 2200);
    taps.push(now);
    tapTimesRef.current = taps;

    if (taps.length >= 2) {
      let sum = 0;
      for (let i = 1; i < taps.length; i++) {
        sum += taps[i] - taps[i - 1];
      }
      const avgMs = sum / (taps.length - 1);
      if (avgMs > 0) {
        setBpm(60000 / avgMs);
      }
    }
  }, [setBpm]);

  return {
    isPlaying,
    bpm,
    setBpm,
    timeSig,
    setTimeSig,
    currentBeat,
    start,
    stop,
    toggle,
    tapTempo
  };
}
