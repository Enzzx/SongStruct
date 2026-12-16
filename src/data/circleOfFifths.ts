export type HarmonicFunctionPT = 'Tônica' | 'Subdominante' | 'Dominante';

export interface DiatonicChordInfo {
  degree: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  roman: string;
  chordName: string;
  quality: string;
  harmonicFunction: HarmonicFunctionPT;
  midiNotes: number[];
}

export interface CircleOfFifthsKey {
  id: string;
  position: number;
  majorLabel: string;
  majorNamePT: string;
  minorLabel: string;
  minorNamePT: string;
  rootMidi: number;
  accidentalType: 'none' | 'sharp' | 'flat';
  accidentalCount: number;
  accidentals: string[];
  enharmonicNote?: string;
  majorScaleNotes: string[];
  relativeMinorScaleNotes: string[];
  diatonicChords: DiatonicChordInfo[];
}

const MAJOR_SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11] as const;

const DEGREE_TEMPLATES: Array<{
  degree: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  roman: string;
  suffix: string;
  quality: string;
  harmonicFunction: HarmonicFunctionPT;
  triadOffsets: [number, number, number];
}> = [
  {
    degree: 1,
    roman: 'I',
    suffix: '',
    quality: 'Maior',
    harmonicFunction: 'Tônica',
    triadOffsets: [0, 4, 7]
  },
  {
    degree: 2,
    roman: 'ii',
    suffix: 'm',
    quality: 'Menor',
    harmonicFunction: 'Subdominante',
    triadOffsets: [0, 3, 7]
  },
  {
    degree: 3,
    roman: 'iii',
    suffix: 'm',
    quality: 'Menor',
    harmonicFunction: 'Tônica',
    triadOffsets: [0, 3, 7]
  },
  {
    degree: 4,
    roman: 'IV',
    suffix: '',
    quality: 'Maior',
    harmonicFunction: 'Subdominante',
    triadOffsets: [0, 4, 7]
  },
  {
    degree: 5,
    roman: 'V',
    suffix: '',
    quality: 'Maior',
    harmonicFunction: 'Dominante',
    triadOffsets: [0, 4, 7]
  },
  {
    degree: 6,
    roman: 'vi',
    suffix: 'm',
    quality: 'Menor',
    harmonicFunction: 'Tônica',
    triadOffsets: [0, 3, 7]
  },
  {
    degree: 7,
    roman: 'vii°',
    suffix: '°',
    quality: 'Diminuta',
    harmonicFunction: 'Dominante',
    triadOffsets: [0, 3, 6]
  }
];

function buildDiatonicChords(rootMidi: number, scaleNotes: string[]): DiatonicChordInfo[] {
  return DEGREE_TEMPLATES.map((tpl, idx) => {
    const degreeBaseMidi = rootMidi + MAJOR_SCALE_INTERVALS[idx];
    // Voicing aberto e confortável no registro médio do violão (tônica, 5ª, oitava, 3ª)
    const [r, third, fifth] = tpl.triadOffsets;
    const midiNotes = [
      degreeBaseMidi + r,
      degreeBaseMidi + fifth,
      degreeBaseMidi + 12,
      degreeBaseMidi + 12 + third
    ];

    return {
      degree: tpl.degree,
      roman: tpl.roman,
      chordName: `${scaleNotes[idx]}${tpl.suffix}`,
      quality: tpl.quality,
      harmonicFunction: tpl.harmonicFunction,
      midiNotes
    };
  });
}

function buildRelativeMinorScale(majorScaleNotes: string[]): string[] {
  // 6º grau até 5º grau da escala maior
  return [
    majorScaleNotes[5],
    majorScaleNotes[6],
    majorScaleNotes[0],
    majorScaleNotes[1],
    majorScaleNotes[2],
    majorScaleNotes[3],
    majorScaleNotes[4]
  ];
}

interface RawKeySpec {
  id: string;
  position: number;
  majorLabel: string;
  majorNamePT: string;
  minorLabel: string;
  minorNamePT: string;
  rootMidi: number;
  accidentalType: 'none' | 'sharp' | 'flat';
  accidentalCount: number;
  accidentals: string[];
  enharmonicNote?: string;
  majorScaleNotes: string[];
}

const RAW_KEYS: RawKeySpec[] = [
  {
    id: 'C',
    position: 0,
    majorLabel: 'C',
    majorNamePT: 'Dó Maior',
    minorLabel: 'Am',
    minorNamePT: 'Lá Menor',
    rootMidi: 48, // C3
    accidentalType: 'none',
    accidentalCount: 0,
    accidentals: [],
    majorScaleNotes: ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  },
  {
    id: 'G',
    position: 1,
    majorLabel: 'G',
    majorNamePT: 'Sol Maior',
    minorLabel: 'Em',
    minorNamePT: 'Mi Menor',
    rootMidi: 43, // G2
    accidentalType: 'sharp',
    accidentalCount: 1,
    accidentals: ['F♯'],
    majorScaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F♯']
  },
  {
    id: 'D',
    position: 2,
    majorLabel: 'D',
    majorNamePT: 'Ré Maior',
    minorLabel: 'Bm',
    minorNamePT: 'Si Menor',
    rootMidi: 50, // D3
    accidentalType: 'sharp',
    accidentalCount: 2,
    accidentals: ['F♯', 'C♯'],
    majorScaleNotes: ['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯']
  },
  {
    id: 'A',
    position: 3,
    majorLabel: 'A',
    majorNamePT: 'Lá Maior',
    minorLabel: 'F♯m',
    minorNamePT: 'Fá♯ Menor',
    rootMidi: 45, // A2
    accidentalType: 'sharp',
    accidentalCount: 3,
    accidentals: ['F♯', 'C♯', 'G♯'],
    majorScaleNotes: ['A', 'B', 'C♯', 'D', 'E', 'F♯', 'G♯']
  },
  {
    id: 'E',
    position: 4,
    majorLabel: 'E',
    majorNamePT: 'Mi Maior',
    minorLabel: 'C♯m',
    minorNamePT: 'Dó♯ Menor',
    rootMidi: 40, // E2
    accidentalType: 'sharp',
    accidentalCount: 4,
    accidentals: ['F♯', 'C♯', 'G♯', 'D♯'],
    majorScaleNotes: ['E', 'F♯', 'G♯', 'A', 'B', 'C♯', 'D♯']
  },
  {
    id: 'B',
    position: 5,
    majorLabel: 'B',
    majorNamePT: 'Si Maior',
    minorLabel: 'G♯m',
    minorNamePT: 'Sol♯ Menor',
    rootMidi: 47, // B2
    accidentalType: 'sharp',
    accidentalCount: 5,
    accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯'],
    enharmonicNote: 'Enarmônica de C♭ Maior (7 bemóis).',
    majorScaleNotes: ['B', 'C♯', 'D♯', 'E', 'F♯', 'G♯', 'A♯']
  },
  {
    id: 'F#-Gb',
    position: 6,
    majorLabel: 'F♯ / G♭',
    majorNamePT: 'Fá♯ / Sol♭ Maior',
    minorLabel: 'D♯m / E♭m',
    minorNamePT: 'Ré♯m / Mi♭ Menor',
    rootMidi: 42, // F#2
    accidentalType: 'sharp',
    accidentalCount: 6,
    accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯'],
    enharmonicNote: 'Equivale exatamente a G♭ Maior (6 bemóis: B♭, E♭, A♭, D♭, G♭, C♭).',
    majorScaleNotes: ['F♯', 'G♯', 'A♯', 'B', 'C♯', 'D♯', 'E♯']
  },
  {
    id: 'Db',
    position: 7,
    majorLabel: 'D♭',
    majorNamePT: 'Ré♭ Maior',
    minorLabel: 'B♭m',
    minorNamePT: 'Si♭ Menor',
    rootMidi: 49, // Db3
    accidentalType: 'flat',
    accidentalCount: 5,
    accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭'],
    enharmonicNote: 'Enarmônica de C♯ Maior (7 sustenidos).',
    majorScaleNotes: ['D♭', 'E♭', 'F', 'G♭', 'A♭', 'B♭', 'C']
  },
  {
    id: 'Ab',
    position: 8,
    majorLabel: 'A♭',
    majorNamePT: 'Lá♭ Maior',
    minorLabel: 'Fm',
    minorNamePT: 'Fá Menor',
    rootMidi: 44, // Ab2
    accidentalType: 'flat',
    accidentalCount: 4,
    accidentals: ['B♭', 'E♭', 'A♭', 'D♭'],
    majorScaleNotes: ['A♭', 'B♭', 'C', 'D♭', 'E♭', 'F', 'G']
  },
  {
    id: 'Eb',
    position: 9,
    majorLabel: 'E♭',
    majorNamePT: 'Mi♭ Maior',
    minorLabel: 'Cm',
    minorNamePT: 'Dó Menor',
    rootMidi: 51, // Eb3
    accidentalType: 'flat',
    accidentalCount: 3,
    accidentals: ['B♭', 'E♭', 'A♭'],
    majorScaleNotes: ['E♭', 'F', 'G', 'A♭', 'B♭', 'C', 'D']
  },
  {
    id: 'Bb',
    position: 10,
    majorLabel: 'B♭',
    majorNamePT: 'Si♭ Maior',
    minorLabel: 'Gm',
    minorNamePT: 'Sol Menor',
    rootMidi: 46, // Bb2
    accidentalType: 'flat',
    accidentalCount: 2,
    accidentals: ['B♭', 'E♭'],
    majorScaleNotes: ['B♭', 'C', 'D', 'E♭', 'F', 'G', 'A']
  },
  {
    id: 'F',
    position: 11,
    majorLabel: 'F',
    majorNamePT: 'Fá Maior',
    minorLabel: 'Dm',
    minorNamePT: 'Ré Menor',
    rootMidi: 41, // F2
    accidentalType: 'flat',
    accidentalCount: 1,
    accidentals: ['B♭'],
    majorScaleNotes: ['F', 'G', 'A', 'B♭', 'C', 'D', 'E']
  }
];

export const CIRCLE_OF_FIFTHS_KEYS: CircleOfFifthsKey[] = RAW_KEYS.map((spec) => ({
  ...spec,
  relativeMinorScaleNotes: buildRelativeMinorScale(spec.majorScaleNotes),
  diatonicChords: buildDiatonicChords(spec.rootMidi, spec.majorScaleNotes)
}));

export function getCircleNeighbors(position: number): { ivIndex: number; vIndex: number } {
  const safe = ((position % 12) + 12) % 12;
  return {
    ivIndex: (safe + 11) % 12,
    vIndex: (safe + 1) % 12
  };
}

/**
 * Posições verticais (em px relativos ao topo da pauta de 5 linhas com espaçamento de 10px:
 * linhas em y = 20, 30, 40, 50, 60) na Clave de Sol para sustenidos e bemóis.
 */
export const TREBLE_SHARP_Y = [20, 35, 15, 30, 45, 25] as const; // F5, C5, G5, D5, A4, E5
export const TREBLE_FLAT_Y = [40, 25, 45, 30, 50, 35] as const; // B4, E5, A4, D5, G4, C5
