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

export interface DossierAudioConcept {
  label: string;
  midiChords: Array<{ label: string; midiNotes: number[] }>;
  bpm: number;
}

export type DossierBlock =
  | ChapterBlock
  | {
      type: 'section-heading';
      id?: string;
      title: string;
      subtitle?: string;
      eraTag?: string;
    }
  | {
      type: 'listening-cue';
      artist: string;
      track: string;
      year: number;
      keyAndMeter?: string;
      whatToNotice: string;
      linkedChapterId?: string;
      audioConcept?: DossierAudioConcept;
    }
  | {
      type: 'contrast-callout';
      title: string;
      vsGenre: string;
      explanation: string;
      linkedChapterId?: string;
    };

export interface GenreDossier {
  id: string;
  name: string;
  tagline: string;
  era: string;
  difficultyRange: string;
  prerequisiteChapterIds: string[];
  definingTraits: string[];
  blocks: DossierBlock[];
  exercises: CrossReferenceExercise[];
}

export interface SongMeasureGuide {
  startBar: number;
  endBar: number;
  sectionLabel: string;
  chordSymbol: string;
  romanNumeral: string;
  conceptFocus: string;
  coachingNote: string;
  rightHandTip?: string;
}

export interface GuidedSong {
  id: string;
  title: string;
  composerOrOrigin: string;
  isPublicDomain: boolean;
  volumeNumber: number;
  chapterId: string;
  linkedChapterIds: string[];
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  keySignature: string;
  timeSignatureLabel: string;
  bpm: number;
  tuningLabel: string;
  durationEstimate: string;
  summary: string;
  conceptsApplied: string[];
  practiceSteps: string[];
  measureGuides: SongMeasureGuide[];
  alphaTex: string;
  externalReferences?: Array<{ label: string; note: string }>;
}

export interface RealSongStudy {
  id: string;
  title: string;
  artist: string;
  year: number;
  volumeNumber: number;
  chapterId: string;
  linkedChapterIds: string[];
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  keySignature: string;
  timeSignatureLabel: string;
  bpm: number;
  tuningLabel: string;
  localFilePrefix: string;
  localMatchKeywords?: string[];
  preferredTrackHint?: string;
  analysisStatus: 'preliminary' | 'synced';
  whyThisSong: string;
  conceptsApplied: string[];
  practiceSteps: string[];
  measureGuides: SongMeasureGuide[];
}
