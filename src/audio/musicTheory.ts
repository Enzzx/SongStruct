export const NOTE_NAMES_SHARP = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B'
] as const;

export const NOTE_NAMES_FLAT = [
  'C',
  'Db',
  'D',
  'Eb',
  'E',
  'F',
  'Gb',
  'G',
  'Ab',
  'A',
  'Bb',
  'B'
] as const;

export const NOTE_PT_SHARP = [
  'Dó',
  'Dó♯',
  'Ré',
  'Ré♯',
  'Mi',
  'Fá',
  'Fá♯',
  'Sol',
  'Sol♯',
  'Lá',
  'Lá♯',
  'Si'
] as const;

export const NOTE_PT_FLAT = [
  'Dó',
  'Ré♭',
  'Ré',
  'Mi♭',
  'Mi',
  'Fá',
  'Sol♭',
  'Sol',
  'Lá♭',
  'Lá',
  'Si♭',
  'Si'
] as const;

export const INTERVAL_LABELS = [
  '1 (T)',
  '♭2',
  '2M',
  '♭3',
  '3M',
  '4J',
  '♯4/♭5',
  '5J',
  '♭6',
  '6M',
  '♭7',
  '7M'
] as const;

export interface NoteInfo {
  midi: number;
  pitchClass: number;
  octave: number;
  cipher: string;
  fullCipher: string;
  pt: string;
  freq: number;
  isNatural: boolean;
}

const NATURAL_PITCH_CLASSES = new Set([0, 2, 4, 5, 7, 9, 11]);

const PITCH_CLASS_LOOKUP: Record<string, number> = {
  C: 0,
  'B#': 0,
  'B♯': 0,
  'C#': 1,
  'C♯': 1,
  DB: 1,
  'D♭': 1,
  D: 2,
  'D#': 3,
  'D♯': 3,
  EB: 3,
  'E♭': 3,
  E: 4,
  FB: 4,
  'F♭': 4,
  'E#': 5,
  'E♯': 5,
  F: 5,
  'F#': 6,
  'F♯': 6,
  GB: 6,
  'G♭': 6,
  G: 7,
  'G#': 8,
  'G♯': 8,
  AB: 8,
  'A♭': 8,
  A: 9,
  'A#': 10,
  'A♯': 10,
  BB: 10,
  'B♭': 10,
  B: 11,
  CB: 11,
  'C♭': 11
};

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function freqToMidi(freq: number): number {
  if (freq <= 0) return 0;
  return Math.round(69 + 12 * Math.log2(freq / 440));
}

export function noteNameToPitchClass(name: string): number {
  const cleaned = name.trim().replace(/\d+$/, '');
  const upper = cleaned.toUpperCase();
  if (upper in PITCH_CLASS_LOOKUP) {
    return PITCH_CLASS_LOOKUP[upper];
  }
  return 0;
}

export function getNoteInfo(midi: number, useFlats = false): NoteInfo {
  const pitchClass = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const cipher = useFlats ? NOTE_NAMES_FLAT[pitchClass] : NOTE_NAMES_SHARP[pitchClass];
  const pt = useFlats ? NOTE_PT_FLAT[pitchClass] : NOTE_PT_SHARP[pitchClass];
  const freq = midiToFreq(midi);
  const isNatural = NATURAL_PITCH_CLASSES.has(pitchClass);

  return {
    midi,
    pitchClass,
    octave,
    cipher,
    fullCipher: `${cipher}${octave}`,
    pt,
    freq,
    isNatural
  };
}

export function getIntervalLabel(pitchClass: number, rootPitchClass: number): string {
  const dist = (((pitchClass - rootPitchClass) % 12) + 12) % 12;
  return INTERVAL_LABELS[dist] ?? '1 (T)';
}

export function getScalePitchClasses(rootPitchClass: number, intervals: number[]): number[] {
  return intervals.map((step) => (((rootPitchClass + step) % 12) + 12) % 12);
}

/**
 * Converte BPM e denominador da fórmula de compasso na duração de 1 pulso em segundos.
 * Ex: 4/4 -> semínima (60 / bpm); 7/8 -> colcheia (30 / bpm).
 */
export function getBeatDurationSeconds(bpm: number, denominator: number): number {
  const safeBpm = Math.max(20, bpm);
  const safeDenominator = denominator > 0 ? denominator : 4;
  return (60 / safeBpm) * (4 / safeDenominator);
}
