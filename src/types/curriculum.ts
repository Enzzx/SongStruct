export type TheoryCategory = 'acustica' | 'braco' | 'harmonia' | 'ritmo' | 'tecnica';
export type ChapterKind = 'core' | 'deep-dive';

export interface WhenToUseItem {
  context: string;
  example: string;
}

export interface AudioExample {
  type: 'note' | 'interval' | 'chord' | 'scale' | 'rhythm';
  midiNotes?: number[];
  accents?: number[];
  bpm?: number;
  denominator?: number;
  label: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  symbol?: string;
  category: TheoryCategory;
  shortDefinition: string;
  fullExplanation: string;
  guitarTip: string;
  formula?: string;
  audioExample?: AudioExample;
  relatedChapterId?: string;
}

export interface GuitarStringSpec {
  number: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  ptName: string;
  midi: number;
  gauge: number;
}

export interface GuitarTuning {
  id: string;
  name: string;
  label: string;
  description: string;
  strings: GuitarStringSpec[];
}

export interface FretboardPosition {
  string: number;
  fret: number;
  finger?: string;
  role?: string;
}

export interface FretboardQuizChallenge {
  id: string;
  prompt: string;
  targetString?: number;
  targetFret?: number;
  targetPitchClass?: number;
  hint: string;
}

export interface FretboardPreset {
  tuningId?: string;
  frets?: number;
  initialPresetKey?: string;
  customPresetLabel?: string;
  highlightNotes?: string[];
  rootNote?: string;
  showIntervals?: boolean;
  lockedPositions?: FretboardPosition[];
  quizMode?: boolean;
  quizChallenges?: FretboardQuizChallenge[];
  title?: string;
}

export type HarmonicRole =
  | 'T'
  | '3M'
  | '♭3'
  | '5J'
  | '♭5'
  | '♯5'
  | '7M'
  | '♭7'
  | '𝄫7'
  | '9'
  | '♭9'
  | '♯9'
  | '6'
  | '11'
  | '♯11'
  | '13'
  | '♭13'
  | 'sus2'
  | 'sus4';

export interface ChordStringPosition {
  string: 1 | 2 | 3 | 4 | 5 | 6;
  fret: number | 'x';
  finger?: string;
  role?: HarmonicRole;
  noteLabel?: string;
}

export interface ChordDiagramData {
  id: string;
  name: string;
  fullName: string;
  rootNote: string;
  tuningId?: string;
  startFret?: number;
  barres?: Array<{ fret: number; fromString: number; toString: number; finger?: string }>;
  positions: ChordStringPosition[];
  midiNotes: number[];
  description?: string;
}

export interface IntervalComparatorItem {
  id: string;
  label: string;
  notesLabel: string;
  detail: string;
  semitones: number;
  midiNotes: [number, number];
}

export interface TimeSignatureConfig {
  numerator: number;
  denominator: number;
  accents: number[];
  label?: string;
  groupHint?: string;
  presetKey?: string;
}

export interface ProgressionChord {
  label: string;
  functionLabel?: string;
  description?: string;
  midiNotes: number[];
  beats: number;
  chordDiagram?: ChordDiagramData;
}

export interface ProgressionData {
  id: string;
  name: string;
  subtitle?: string;
  romanNumerals?: string;
  grooveNote?: string;
  chords: ProgressionChord[];
  bpm: number;
  timeSignature: TimeSignatureConfig;
  analysis: string;
}

export type EarTrainingMode = 'interval' | 'chord-quality' | 'scale-mode' | 'open-string';

export interface EarTrainingPoolItem {
  id: string;
  label: string;
  shortTag?: string;
  semitoneOffsets?: number[];
  midiNotes?: number[];
  explanation: string;
}

export interface EarTrainingPreset {
  id: string;
  title?: string;
  subtitle?: string;
  mode: EarTrainingMode;
  pool: EarTrainingPoolItem[];
  questionsPerRound?: number;
  allowRootRandomization: boolean;
  rootMidiRange?: [number, number];
  defaultPlayback?: 'separated' | 'together';
}

export interface CircleOfFifthsPreset {
  title?: string;
  initialKeyId?: string;
  showMinorRing?: boolean;
  showHarmonicField?: boolean;
}

export interface CrossReferenceExercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  linkedChapterIds: string[];
  sourceDossierId?: string;
  bpmRange: [number, number];
  timeSignature: TimeSignatureConfig;
  tabSnippet?: string[];
  practiceChecklist: string[];
}

export type ChapterBlock =
  | {
      type: 'prose';
      heading?: string;
      paragraphs: string[];
    }
  | {
      type: 'callout';
      label?: string;
      title: string;
      items: string[];
    }
  | {
      type: 'practical-context';
      label?: string;
      title: string;
      items: WhenToUseItem[];
    }
  | {
      type: 'deep-dive';
      title: string;
      paragraphs: string[];
      formula?: string;
    }
  | {
      type: 'interval-comparator';
      title?: string;
      items: IntervalComparatorItem[];
    }
  | {
      type: 'fretboard';
      preset: FretboardPreset;
    }
  | {
      type: 'chord-xray';
      title?: string;
      chords: ChordDiagramData[];
    }
  | {
      type: 'metronome';
      title?: string;
      defaultBpm: number;
      timeSignature: TimeSignatureConfig;
      compact?: boolean;
    }
  | {
      type: 'progression';
      title?: string;
      progressions: ProgressionData[];
    }
  | {
      type: 'ear-training';
      preset: EarTrainingPreset;
    }
  | {
      type: 'circle-of-fifths';
      preset?: CircleOfFifthsPreset;
    }
  | {
      type: 'exercise';
      exerciseId: string;
      exercise?: CrossReferenceExercise;
    }
  | {
      type: 'linked-dossier-challenge';
      dossierId: string;
      title: string;
      description: string;
      ctaLabel: string;
    };

export interface VolumeChapter {
  id: string;
  volumeId: string;
  code: string;
  kind: ChapterKind;
  title: string;
  subtitle: string;
  estimatedStudyDays: string;
  categories: TheoryCategory[];
  whyItMatters: string;
  whenToUse: WhenToUseItem[];
  blocks: ChapterBlock[];
}

export interface Volume {
  id: string;
  number: number;
  part: 1 | 2 | 3 | 4;
  partTitle: string;
  title: string;
  subtitle: string;
  chapters: VolumeChapter[];
}

export interface VolumePartGroup {
  part: string;
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  volumes: Volume[];
}

export interface DossierKeyTrack {
  title: string;
  year: number;
  whatToListenFor: string;
}

export interface DossierPioneer {
  artist: string;
  period: string;
  roleInGenre: string;
  theoreticalImpact: string;
  keyTracks: DossierKeyTrack[];
}

export interface DossierInteractiveConcept {
  label: string;
  midiChords: Array<{ label: string; midiNotes: number[] }>;
  bpm: number;
}

export interface DossierTrackBreakdown {
  artist: string;
  track: string;
  year: number;
  keyAndMeter: string;
  whyItMatters: string;
  musicalAnatomy: string[];
  interactiveConcept?: DossierInteractiveConcept;
}

export interface GenreDossier {
  id: string;
  name: string;
  tagline: string;
  era: string;
  difficultyRange: string;
  overview: string;
  prerequisiteChapterIds: string[];
  theoreticalDNA: Array<{ title: string; summary: string; linkedChapterId: string }>;
  pioneersAndInfluences: DossierPioneer[];
  signatureFretboardLab: {
    title: string;
    description: string;
    preset: FretboardPreset;
  };
  progressions: ProgressionData[];
  chordsToInspect?: ChordDiagramData[];
  featuredTimeSignature?: {
    title: string;
    description: string;
    defaultBpm: number;
    timeSignature: TimeSignatureConfig;
  };
  trackBreakdowns: DossierTrackBreakdown[];
  idiomaticTechniques: Array<{ name: string; description: string; linkedChapterId?: string }>;
  exercises: CrossReferenceExercise[];
}
