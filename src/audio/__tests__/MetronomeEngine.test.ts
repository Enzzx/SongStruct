import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  MetronomeEngine,
  TIME_SIGNATURE_PRESETS,
  type MetronomeContextProvider
} from '../MetronomeEngine';

function createMockAudioProvider() {
  let currentTime = 0;
  const provider: MetronomeContextProvider = {
    ensureContext: () => ({
      get currentTime() {
        return currentTime;
      },
      createOscillator: () => ({} as OscillatorNode),
      createGain: () => ({} as GainNode)
    }),
    getMasterGain: () => ({} as GainNode)
  };
  return {
    provider,
    advanceTime: (sec: number) => {
      currentTime += sec;
    }
  };
}

describe('MetronomeEngine (Lookahead Scheduler)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('schedules 4/4 beats using Web Audio lookahead without setInterval jitter', () => {
    const mock = createMockAudioProvider();
    const clicks: Array<{ level: number; time: number }> = [];
    const uiBeats: number[] = [];

    const engine = new MetronomeEngine({
      bpm: 120, // 0.5s per quarter note
      timeSignature: TIME_SIGNATURE_PRESETS['4/4'],
      audioProvider: mock.provider,
      clickFn: (level, time) => clicks.push({ level, time }),
      onBeat: (beatIndex) => uiBeats.push(beatIndex)
    });

    engine.start();

    // Immediately schedules beat 0 at currentTime + 0.04 = 0.04s
    expect(clicks).toHaveLength(1);
    expect(clicks[0].level).toBe(2);
    expect(clicks[0].time).toBeCloseTo(0.04, 4);

    // Advance 0.5s in 25ms steps to simulate real playback
    for (let i = 0; i < 20; i++) {
      mock.advanceTime(0.025);
      vi.advanceTimersByTime(25);
    }

    // Beat 1 should be scheduled at 0.54s (inside 0.5 + 0.1 lookahead)
    expect(clicks.length).toBeGreaterThanOrEqual(2);
    expect(clicks[1].level).toBe(0);
    expect(clicks[1].time).toBeCloseTo(0.54, 4);
    expect(uiBeats).toContain(0);

    engine.stop();
  });

  it('cycles accents accurately for odd time signature 7/8 (2+2+3)', () => {
    const mock = createMockAudioProvider();
    const clicks: Array<{ level: number; time: number }> = [];

    const engine = new MetronomeEngine({
      bpm: 120, // quarter = 0.5s -> eighth note = 0.25s
      timeSignature: TIME_SIGNATURE_PRESETS['7/8'],
      audioProvider: mock.provider,
      clickFn: (level, time) => clicks.push({ level, time })
    });

    engine.start();

    // Advance 1.75 seconds (7 eighth notes) + small margin
    for (let i = 0; i < 72; i++) {
      mock.advanceTime(0.025);
      vi.advanceTimersByTime(25);
    }

    const firstMeasureLevels = clicks.slice(0, 7).map((c) => c.level);
    expect(firstMeasureLevels).toEqual([2, 0, 1, 0, 1, 0, 0]);

    // Check exact eighth-note spacing (0.25s apart)
    expect(clicks[1].time - clicks[0].time).toBeCloseTo(0.25, 4);
    expect(clicks[6].time - clicks[5].time).toBeCloseTo(0.25, 4);

    // Next beat wraps around to strong accent (2)
    expect(clicks[7].level).toBe(2);

    engine.stop();
  });

  it('clears pending UI beat timeouts cleanly when stopped', () => {
    const mock = createMockAudioProvider();
    const uiBeats: number[] = [];

    const engine = new MetronomeEngine({
      bpm: 120,
      timeSignature: TIME_SIGNATURE_PRESETS['5/4'],
      audioProvider: mock.provider,
      clickFn: () => {},
      onBeat: (beatIndex) => uiBeats.push(beatIndex)
    });

    engine.start();
    // Beat 0 is scheduled 40ms in the future; stop immediately before 40ms
    engine.stop();
    vi.advanceTimersByTime(200);

    expect(uiBeats).toHaveLength(0);
    expect(engine.getState().isPlaying).toBe(false);
  });
});
