import { TUNINGS } from '../data/tunings';
import type {
  ChordDiagramData,
  ChordStringPosition,
  HarmonicRole
} from '../types/curriculum';
import { getNoteInfo } from './musicTheory';

export interface ChordRootOption {
  pitchClass: number;
  label: string;
  ptName: string;
  useFlats: boolean;
}

export const CHORD_ROOTS: ChordRootOption[] = [
  { pitchClass: 0, label: 'C', ptName: 'Dó', useFlats: false },
  { pitchClass: 1, label: 'C♯ / D♭', ptName: 'Dó♯ / Ré♭', useFlats: true },
  { pitchClass: 2, label: 'D', ptName: 'Ré', useFlats: false },
  { pitchClass: 3, label: 'E♭', ptName: 'Mi♭', useFlats: true },
  { pitchClass: 4, label: 'E', ptName: 'Mi', useFlats: false },
  { pitchClass: 5, label: 'F', ptName: 'Fá', useFlats: true },
  { pitchClass: 6, label: 'F♯ / G♭', ptName: 'Fá♯ / Sol♭', useFlats: false },
  { pitchClass: 7, label: 'G', ptName: 'Sol', useFlats: false },
  { pitchClass: 8, label: 'A♭', ptName: 'Lá♭', useFlats: true },
  { pitchClass: 9, label: 'A', ptName: 'Lá', useFlats: false },
  { pitchClass: 10, label: 'B♭', ptName: 'Si♭', useFlats: true },
  { pitchClass: 11, label: 'B', ptName: 'Si', useFlats: false }
];

export type ChordQualityId =
  | 'major'
  | 'minor'
  | 'dim'
  | 'aug'
  | 'sus2'
  | 'sus4'
  | 'power'
  | 'maj7'
  | 'dom7'
  | 'min7'
  | 'm7b5'
  | 'dim7'
  | 'six'
  | 'add9'
  | 'maj9'
  | 'dom9'
  | 'min9'
  | 'dom13';

export interface ChordQualitySpec {
  id: ChordQualityId;
  group: 'Tríades & Suspensos' | 'Tétrades' | 'Extensões';
  suffix: string;
  namePT: string;
  formulaText: string;
  intervals: number[];
}

export const CHORD_QUALITIES: ChordQualitySpec[] = [
  {
    id: 'major',
    group: 'Tríades & Suspensos',
    suffix: '',
    namePT: 'Maior',
    formulaText: '1 – 3M – 5J',
    intervals: [0, 4, 7]
  },
  {
    id: 'minor',
    group: 'Tríades & Suspensos',
    suffix: 'm',
    namePT: 'Menor',
    formulaText: '1 – ♭3 – 5J',
    intervals: [0, 3, 7]
  },
  {
    id: 'dim',
    group: 'Tríades & Suspensos',
    suffix: '°',
    namePT: 'Diminuto',
    formulaText: '1 – ♭3 – ♭5',
    intervals: [0, 3, 6]
  },
  {
    id: 'aug',
    group: 'Tríades & Suspensos',
    suffix: '+',
    namePT: 'Aumentado',
    formulaText: '1 – 3M – ♯5',
    intervals: [0, 4, 8]
  },
  {
    id: 'sus2',
    group: 'Tríades & Suspensos',
    suffix: 'sus2',
    namePT: 'Suspenso com 2ª',
    formulaText: '1 – 2M – 5J',
    intervals: [0, 2, 7]
  },
  {
    id: 'sus4',
    group: 'Tríades & Suspensos',
    suffix: 'sus4',
    namePT: 'Suspenso com 4ª',
    formulaText: '1 – 4J – 5J',
    intervals: [0, 5, 7]
  },
  {
    id: 'power',
    group: 'Tríades & Suspensos',
    suffix: '5',
    namePT: 'Power Chord (Quinta)',
    formulaText: '1 – 5J',
    intervals: [0, 7]
  },
  {
    id: 'maj7',
    group: 'Tétrades',
    suffix: '7M',
    namePT: 'Maior com Sétima Maior',
    formulaText: '1 – 3M – 5J – 7M',
    intervals: [0, 4, 7, 11]
  },
  {
    id: 'dom7',
    group: 'Tétrades',
    suffix: '7',
    namePT: 'Dominante (Sétima Menor)',
    formulaText: '1 – 3M – 5J – ♭7',
    intervals: [0, 4, 7, 10]
  },
  {
    id: 'min7',
    group: 'Tétrades',
    suffix: 'm7',
    namePT: 'Menor com Sétima',
    formulaText: '1 – ♭3 – 5J – ♭7',
    intervals: [0, 3, 7, 10]
  },
  {
    id: 'm7b5',
    group: 'Tétrades',
    suffix: 'm7♭5',
    namePT: 'Meio-Diminuto',
    formulaText: '1 – ♭3 – ♭5 – ♭7',
    intervals: [0, 3, 6, 10]
  },
  {
    id: 'dim7',
    group: 'Tétrades',
    suffix: '°7',
    namePT: 'Diminuto com Sétima',
    formulaText: '1 – ♭3 – ♭5 – 𝄫7 (6)',
    intervals: [0, 3, 6, 9]
  },
  {
    id: 'six',
    group: 'Tétrades',
    suffix: '6',
    namePT: 'Maior com Sexta',
    formulaText: '1 – 3M – 5J – 6M',
    intervals: [0, 4, 7, 9]
  },
  {
    id: 'add9',
    group: 'Extensões',
    suffix: 'add9',
    namePT: 'Maior com Nona Adicionada',
    formulaText: '1 – 3M – 5J – 9M',
    intervals: [0, 4, 7, 2]
  },
  {
    id: 'maj9',
    group: 'Extensões',
    suffix: 'maj9',
    namePT: 'Maior com Sétima Maior e Nona',
    formulaText: '1 – 3M – 7M – 9M',
    intervals: [0, 4, 7, 11, 2]
  },
  {
    id: 'dom9',
    group: 'Extensões',
    suffix: '9',
    namePT: 'Dominante com Nona',
    formulaText: '1 – 3M – ♭7 – 9M',
    intervals: [0, 4, 7, 10, 2]
  },
  {
    id: 'min9',
    group: 'Extensões',
    suffix: 'm9',
    namePT: 'Menor com Sétima e Nona',
    formulaText: '1 – ♭3 – ♭7 – 9M',
    intervals: [0, 3, 7, 10, 2]
  },
  {
    id: 'dom13',
    group: 'Extensões',
    suffix: '13',
    namePT: 'Dominante com Décima Terceira',
    formulaText: '1 – 3M – ♭7 – 13M',
    intervals: [0, 4, 7, 10, 9]
  }
];

export const QUALITY_BY_ID: Record<ChordQualityId, ChordQualitySpec> = Object.fromEntries(
  CHORD_QUALITIES.map((q) => [q.id, q])
) as Record<ChordQualityId, ChordQualitySpec>;

const STANDARD_STRING_OPEN_MIDI: Record<1 | 2 | 3 | 4 | 5 | 6, number> = {
  1: 64,
  2: 59,
  3: 55,
  4: 50,
  5: 45,
  6: 40
};

function roleFromSemitone(semitone: number, qualityId: ChordQualityId): HarmonicRole {
  const s = ((semitone % 12) + 12) % 12;
  switch (s) {
    case 0:
      return 'T';
    case 1:
      return '♭9';
    case 2:
      return qualityId === 'sus2' ? 'sus2' : '9';
    case 3:
      return '♭3';
    case 4:
      return '3M';
    case 5:
      return qualityId === 'sus4' ? 'sus4' : '11';
    case 6:
      return qualityId === 'dim' || qualityId === 'm7b5' || qualityId === 'dim7' ? '♭5' : '♯11';
    case 7:
      return '5J';
    case 8:
      return qualityId === 'aug' ? '♯5' : '♭13';
    case 9:
      return qualityId === 'dim7' ? '𝄫7' : qualityId === 'dom13' ? '13' : '6';
    case 10:
      return '♭7';
    case 11:
      return '7M';
    default:
      return 'T';
  }
}

interface RelativeShapeTemplate {
  shapeLabel: string;
  anchorString: 6 | 5 | 4;
  minRootFret?: number;
  offsets: Record<1 | 2 | 3 | 4 | 5 | 6, number | 'x'>;
  fingers?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6, string>>;
  barre?: { offset: number; fromString: number; toString: number; finger: string };
}

/**
 * Moldes móveis ergonômicos ancorados na tônica (offset 0 = casa da tônica na corda âncora).
 */
const MOVABLE_SHAPES: Record<ChordQualityId, RelativeShapeTemplate[]> = {
  major: [
    {
      shapeLabel: 'Molde E (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 2, 3: 1, 2: 0, 1: 0 },
      fingers: { 6: '1', 5: '3', 4: '4', 3: '2', 2: '1', 1: '1' },
      barre: { offset: 0, fromString: 6, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde A (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 2, 1: 0 },
      fingers: { 5: '1', 4: '2', 3: '3', 2: '4', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    }
  ],
  minor: [
    {
      shapeLabel: 'Molde Em (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 2, 3: 0, 2: 0, 1: 0 },
      fingers: { 6: '1', 5: '3', 4: '4', 3: '1', 2: '1', 1: '1' },
      barre: { offset: 0, fromString: 6, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde Am (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 1, 1: 0 },
      fingers: { 5: '1', 4: '3', 3: '4', 2: '2', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    }
  ],
  dim: [
    {
      shapeLabel: 'Tríade Diminuta (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 1, 3: 2, 2: 1, 1: 'x' },
      fingers: { 5: '1', 4: '2', 3: '4', 2: '3' }
    },
    {
      shapeLabel: 'Tríade Diminuta (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 'x', 4: 2, 3: 0, 2: -1, 1: 'x' },
      minRootFret: 1,
      fingers: { 6: '2', 4: '4', 3: '3', 2: '1' }
    }
  ],
  aug: [
    {
      shapeLabel: 'Tríade Aumentada (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: -1, 3: -2, 2: -2, 1: 'x' },
      minRootFret: 2,
      fingers: { 5: '4', 4: '3', 3: '1', 2: '2' }
    },
    {
      shapeLabel: 'Tríade Aumentada (4ª corda)',
      anchorString: 4,
      offsets: { 6: 'x', 5: 'x', 4: 0, 3: -1, 2: -1, 1: -2 },
      minRootFret: 2,
      fingers: { 4: '4', 3: '2', 2: '3', 1: '1' }
    }
  ],
  sus2: [
    {
      shapeLabel: 'Molde Asus2 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 0, 1: 0 },
      fingers: { 5: '1', 4: '3', 3: '4', 2: '1', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde Dsus2 (4ª corda)',
      anchorString: 4,
      offsets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 3, 1: 0 },
      fingers: { 4: '1', 3: '2', 2: '4', 1: '1' }
    }
  ],
  sus4: [
    {
      shapeLabel: 'Molde Esus4 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 2, 3: 2, 2: 0, 1: 0 },
      fingers: { 6: '1', 5: '2', 4: '3', 3: '4', 2: '1', 1: '1' },
      barre: { offset: 0, fromString: 6, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde Asus4 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 3, 1: 0 },
      fingers: { 5: '1', 4: '2', 3: '3', 2: '4', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    }
  ],
  power: [
    {
      shapeLabel: 'Power Chord (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 2, 3: 'x', 2: 'x', 1: 'x' },
      fingers: { 6: '1', 5: '3', 4: '4' }
    },
    {
      shapeLabel: 'Power Chord (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 'x', 1: 'x' },
      fingers: { 5: '1', 4: '3', 3: '4' }
    }
  ],
  maj7: [
    {
      shapeLabel: 'Molde 7M (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 1, 2: 2, 1: 0 },
      fingers: { 5: '1', 4: '3', 3: '2', 2: '4', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde 7M Enxuto (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 'x', 4: 1, 3: 1, 2: 0, 1: 'x' },
      fingers: { 6: '1', 4: '3', 3: '4', 2: '2' }
    }
  ],
  dom7: [
    {
      shapeLabel: 'Molde E7 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 0, 3: 1, 2: 0, 1: 0 },
      fingers: { 6: '1', 5: '3', 4: '1', 3: '2', 2: '1', 1: '1' },
      barre: { offset: 0, fromString: 6, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde A7 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 0, 2: 2, 1: 0 },
      fingers: { 5: '1', 4: '3', 3: '1', 2: '4', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    }
  ],
  min7: [
    {
      shapeLabel: 'Molde Em7 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 0, 3: 0, 2: 0, 1: 0 },
      fingers: { 6: '1', 5: '3', 4: '1', 3: '1', 2: '1', 1: '1' },
      barre: { offset: 0, fromString: 6, toString: 1, finger: '1' }
    },
    {
      shapeLabel: 'Molde Am7 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: 0, 2: 1, 1: 0 },
      fingers: { 5: '1', 4: '3', 3: '1', 2: '2', 1: '1' },
      barre: { offset: 0, fromString: 5, toString: 1, finger: '1' }
    }
  ],
  m7b5: [
    {
      shapeLabel: 'Meio-Diminuto (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 1, 3: 0, 2: 1, 1: 'x' },
      fingers: { 5: '1', 4: '3', 3: '2', 2: '4' }
    },
    {
      shapeLabel: 'Meio-Diminuto (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 'x', 4: 0, 3: 0, 2: -1, 1: 'x' },
      minRootFret: 1,
      fingers: { 6: '2', 4: '3', 3: '4', 2: '1' }
    }
  ],
  dim7: [
    {
      shapeLabel: 'Diminuto 7 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 1, 3: -1, 2: 1, 1: 'x' },
      minRootFret: 1,
      fingers: { 5: '2', 4: '3', 3: '1', 2: '4' }
    },
    {
      shapeLabel: 'Diminuto 7 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 'x', 4: -1, 3: 0, 2: -1, 1: 'x' },
      minRootFret: 1,
      fingers: { 6: '3', 4: '1', 3: '4', 2: '2' }
    }
  ],
  six: [
    {
      shapeLabel: 'Acorde 6 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 'x', 4: -1, 3: 1, 2: 0, 1: 'x' },
      minRootFret: 1,
      fingers: { 6: '2', 4: '1', 3: '4', 2: '3' }
    },
    {
      shapeLabel: 'Acorde 6 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: 2, 3: -1, 2: 2, 1: 0 },
      minRootFret: 1,
      fingers: { 5: '2', 4: '3', 3: '1', 2: '4', 1: '2' }
    }
  ],
  add9: [
    {
      shapeLabel: 'Molde add9 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: -1, 3: -3, 2: 0, 1: 'x' },
      minRootFret: 3,
      fingers: { 5: '3', 4: '2', 3: '1', 2: '4' }
    },
    {
      shapeLabel: 'Molde add9 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 2, 4: 4, 3: 1, 2: 'x', 1: 'x' },
      fingers: { 6: '1', 5: '2', 4: '4', 3: '1' }
    }
  ],
  maj9: [
    {
      shapeLabel: 'Molde Maj9 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: -1, 3: 1, 2: 0, 1: 'x' },
      minRootFret: 1,
      fingers: { 5: '2', 4: '1', 3: '4', 2: '3' }
    }
  ],
  dom9: [
    {
      shapeLabel: 'Molde 9 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: -1, 3: 0, 2: 0, 1: 0 },
      minRootFret: 1,
      fingers: { 5: '2', 4: '1', 3: '3', 2: '3', 1: '3' },
      barre: { offset: 0, fromString: 3, toString: 1, finger: '3' }
    }
  ],
  min9: [
    {
      shapeLabel: 'Molde m9 (5ª corda)',
      anchorString: 5,
      offsets: { 6: 'x', 5: 0, 4: -2, 3: 0, 2: 0, 1: 'x' },
      minRootFret: 2,
      fingers: { 5: '2', 4: '1', 3: '3', 2: '4' }
    }
  ],
  dom13: [
    {
      shapeLabel: 'Molde 13 (6ª corda)',
      anchorString: 6,
      offsets: { 6: 0, 5: 'x', 4: 0, 3: 1, 2: 2, 1: 'x' },
      fingers: { 6: '1', 4: '2', 3: '3', 2: '4' }
    }
  ]
};

interface OpenVoicingEntry {
  rootPc: number;
  qualityId: ChordQualityId;
  name: string;
  description: string;
  frets: Record<1 | 2 | 3 | 4 | 5 | 6, number | 'x'>;
  fingers?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6, string>>;
}

const CURATED_OPEN_VOICINGS: OpenVoicingEntry[] = [
  {
    rootPc: 0,
    qualityId: 'major',
    name: 'C (Aberto)',
    description: 'Forma aberta fundamental de Dó Maior com 3ª (E) na 4ª corda e 1ª solta.',
    frets: { 6: 'x', 5: 3, 4: 2, 3: 0, 2: 1, 1: 0 },
    fingers: { 5: '3', 4: '2', 2: '1' }
  },
  {
    rootPc: 0,
    qualityId: 'maj7',
    name: 'Cmaj7 (Aberto)',
    description: 'Levante o indicador de C para liberar a 2ª corda solta (B = 7M).',
    frets: { 6: 'x', 5: 3, 4: 2, 3: 0, 2: 0, 1: 0 },
    fingers: { 5: '3', 4: '2' }
  },
  {
    rootPc: 0,
    qualityId: 'add9',
    name: 'Cadd9 (Aberto)',
    description: 'Clássico folk/pop mantendo D (9ª) e G (5ª) presas na 3ª casa.',
    frets: { 6: 'x', 5: 3, 4: 2, 3: 0, 2: 3, 1: 3 },
    fingers: { 5: '2', 4: '1', 2: '3', 1: '4' }
  },
  {
    rootPc: 2,
    qualityId: 'major',
    name: 'D (Aberto)',
    description: 'Forma aberta de Ré Maior com a 4ª corda solta como fundamental.',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 3, 1: 2 },
    fingers: { 3: '1', 2: '3', 1: '2' }
  },
  {
    rootPc: 2,
    qualityId: 'minor',
    name: 'Dm (Aberto)',
    description: 'Recua a 1ª corda de F♯ para F (♭3) na casa 1.',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 3, 1: 1 },
    fingers: { 3: '2', 2: '3', 1: '1' }
  },
  {
    rootPc: 2,
    qualityId: 'dom7',
    name: 'D7 (Aberto)',
    description: 'Sétima menor (C) na 2ª corda casa 1 entre F♯ e A.',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 1, 1: 2 },
    fingers: { 3: '2', 2: '1', 1: '3' }
  },
  {
    rootPc: 2,
    qualityId: 'maj7',
    name: 'Dmaj7 (Aberto)',
    description: 'Pestana simples de um dedo na 2ª casa das três cordas agudas.',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 2, 1: 2 },
    fingers: { 3: '1', 2: '1', 1: '1' }
  },
  {
    rootPc: 2,
    qualityId: 'min7',
    name: 'Dm7 (Aberto)',
    description: 'Mini-pestana do indicador nas casas 1 das cordas 1 e 2.',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 1, 1: 1 },
    fingers: { 3: '2', 2: '1', 1: '1' }
  },
  {
    rootPc: 2,
    qualityId: 'sus2',
    name: 'Dsus2 (Aberto)',
    description: 'Levante o dedo médio de D para liberar E4 solto (2ª maior).',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 3, 1: 0 },
    fingers: { 3: '1', 2: '3' }
  },
  {
    rootPc: 2,
    qualityId: 'sus4',
    name: 'Dsus4 (Aberto)',
    description: 'Mindinho na casa 3 da 1ª corda substitui F♯ por G (4ª justa).',
    frets: { 6: 'x', 5: 'x', 4: 0, 3: 2, 2: 3, 1: 3 },
    fingers: { 3: '1', 2: '3', 1: '4' }
  },
  {
    rootPc: 4,
    qualityId: 'major',
    name: 'E (Aberto)',
    description: 'Acorde cheio de 6 cordas aproveitando E2, B3 e E4 soltos.',
    frets: { 6: 0, 5: 2, 4: 2, 3: 1, 2: 0, 1: 0 },
    fingers: { 5: '2', 4: '3', 3: '1' }
  },
  {
    rootPc: 4,
    qualityId: 'minor',
    name: 'Em (Aberto)',
    description: 'Apenas dois dedos na mão esquerda com todas as 6 cordas soando.',
    frets: { 6: 0, 5: 2, 4: 2, 3: 0, 2: 0, 1: 0 },
    fingers: { 5: '2', 4: '3' }
  },
  {
    rootPc: 4,
    qualityId: 'dom7',
    name: 'E7 (Aberto)',
    description: '4ª corda solta entrega a sétima menor (D) limpa.',
    frets: { 6: 0, 5: 2, 4: 0, 3: 1, 2: 0, 1: 0 },
    fingers: { 5: '2', 3: '1' }
  },
  {
    rootPc: 4,
    qualityId: 'min7',
    name: 'Em7 (Aberto)',
    description: 'Um único dedo (casa 2 da 5ª corda) ou com D na casa 3 da 2ª.',
    frets: { 6: 0, 5: 2, 4: 0, 3: 0, 2: 0, 1: 0 },
    fingers: { 5: '2' }
  },
  {
    rootPc: 4,
    qualityId: 'min9',
    name: 'Em9 (Aberto)',
    description: 'Combina a 4ª corda solta (D = ♭7) com F♯ na 1ª corda casa 2 (9ª).',
    frets: { 6: 0, 5: 2, 4: 0, 3: 0, 2: 0, 1: 2 },
    fingers: { 5: '1', 1: '2' }
  },
  {
    rootPc: 7,
    qualityId: 'major',
    name: 'G (Aberto)',
    description: 'Acorde aberto ressonante em Sol Maior.',
    frets: { 6: 3, 5: 2, 4: 0, 3: 0, 2: 0, 1: 3 },
    fingers: { 6: '2', 5: '1', 1: '3' }
  },
  {
    rootPc: 7,
    qualityId: 'dom7',
    name: 'G7 (Aberto)',
    description: 'Sétima menor (F) na 1ª corda casa 1 preparando Dó Maior.',
    frets: { 6: 3, 5: 2, 4: 0, 3: 0, 2: 0, 1: 1 },
    fingers: { 6: '3', 5: '2', 1: '1' }
  },
  {
    rootPc: 7,
    qualityId: 'maj7',
    name: 'Gmaj7 (Aberto)',
    description: 'F♯ na 1ª corda casa 2 cria cor lírica aberta.',
    frets: { 6: 3, 5: 2, 4: 0, 3: 0, 2: 0, 1: 2 },
    fingers: { 6: '3', 5: '2', 1: '1' }
  },
  {
    rootPc: 9,
    qualityId: 'major',
    name: 'A (Aberto)',
    description: 'Três dedos alinhados na 2ª casa com a 5ª e 1ª cordas soltas.',
    frets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 2, 1: 0 },
    fingers: { 4: '1', 3: '2', 2: '3' }
  },
  {
    rootPc: 9,
    qualityId: 'minor',
    name: 'Am (Aberto)',
    description: 'Terça menor (C) na 2ª corda casa 1.',
    frets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 1, 1: 0 },
    fingers: { 4: '2', 3: '3', 2: '1' }
  },
  {
    rootPc: 9,
    qualityId: 'dom7',
    name: 'A7 (Aberto)',
    description: '3ª corda solta libera a sétima menor (G).',
    frets: { 6: 'x', 5: 0, 4: 2, 3: 0, 2: 2, 1: 0 },
    fingers: { 4: '1', 2: '2' }
  },
  {
    rootPc: 9,
    qualityId: 'min7',
    name: 'Am7 (Aberto)',
    description: 'Suavidade clássica com apenas dois dedos na mão esquerda.',
    frets: { 6: 'x', 5: 0, 4: 2, 3: 0, 2: 1, 1: 0 },
    fingers: { 4: '2', 2: '1' }
  },
  {
    rootPc: 9,
    qualityId: 'maj7',
    name: 'Amaj7 (Aberto)',
    description: 'Sétima maior (G♯) na casa 1 da 3ª corda.',
    frets: { 6: 'x', 5: 0, 4: 2, 3: 1, 2: 2, 1: 0 },
    fingers: { 4: '2', 3: '1', 2: '3' }
  },
  {
    rootPc: 9,
    qualityId: 'sus2',
    name: 'Asus2 (Aberto)',
    description: '2ª corda solta (B) substitui a terça gerando abertura modal.',
    frets: { 6: 'x', 5: 0, 4: 2, 3: 2, 2: 0, 1: 0 },
    fingers: { 4: '1', 3: '2' }
  },
  {
    rootPc: 11,
    qualityId: 'dom7',
    name: 'B7 (Aberto)',
    description: 'Dominante aberto clássico de Mi Maior/Menor.',
    frets: { 6: 'x', 5: 2, 4: 1, 3: 2, 2: 0, 1: 2 },
    fingers: { 5: '2', 4: '1', 3: '3', 1: '4' }
  }
];

function buildDiagramFromFrets(
  id: string,
  name: string,
  fullName: string,
  rootOption: ChordRootOption,
  qualityId: ChordQualityId,
  frets: Record<1 | 2 | 3 | 4 | 5 | 6, number | 'x'>,
  description: string,
  fingers?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6, string>>,
  barre?: { fret: number; fromString: number; toString: number; finger: string }
): ChordDiagramData {
  const pressedFrets = ([6, 5, 4, 3, 2, 1] as const)
    .map((s) => frets[s])
    .filter((f): f is number => typeof f === 'number' && f > 0);

  const minPressed = pressedFrets.length > 0 ? Math.min(...pressedFrets) : 1;
  const maxPressed = pressedFrets.length > 0 ? Math.max(...pressedFrets) : 1;
  const startFret = maxPressed <= 5 ? 1 : minPressed;

  const positions: ChordStringPosition[] = ([6, 5, 4, 3, 2, 1] as const).map((s) => {
    const fret = frets[s];
    if (fret === 'x') {
      return { string: s, fret: 'x' };
    }
    const midi = STANDARD_STRING_OPEN_MIDI[s] + fret;
    const info = getNoteInfo(midi, rootOption.useFlats);
    const role = roleFromSemitone(info.pitchClass - rootOption.pitchClass, qualityId);
    return {
      string: s,
      fret,
      finger: fingers?.[s],
      role,
      noteLabel: info.cipher.replace('#', '♯').replace('b', '♭')
    };
  });

  const midiNotes = ([6, 5, 4, 3, 2, 1] as const)
    .map((s) => {
      const f = frets[s];
      return typeof f === 'number' ? STANDARD_STRING_OPEN_MIDI[s] + f : 0;
    })
    .filter((m) => m > 0);

  return {
    id,
    name,
    fullName,
    rootNote: rootOption.label,
    tuningId: 'standard',
    startFret,
    barres: barre ? [barre] : undefined,
    positions,
    midiNotes,
    description
  };
}

function resolveAnchorFret(
  anchorString: 6 | 5 | 4,
  rootPc: number,
  minFret = 0
): number {
  const openPc = STANDARD_STRING_OPEN_MIDI[anchorString] % 12;
  let fret = (rootPc - openPc + 12) % 12;
  while (fret < minFret) {
    fret += 12;
  }
  return fret;
}

export function getChordVoicings(
  rootPitchClass: number,
  qualityId: ChordQualityId
): ChordDiagramData[] {
  const rootPc = ((rootPitchClass % 12) + 12) % 12;
  const rootOption = CHORD_ROOTS[rootPc] ?? CHORD_ROOTS[0];
  const qualitySpec = QUALITY_BY_ID[qualityId];
  const baseShortName = `${rootOption.label.split(' / ')[0]}${qualitySpec.suffix}`;
  const fullName = `${rootOption.ptName} ${qualitySpec.namePT} (${qualitySpec.formulaText})`;

  const results: ChordDiagramData[] = [];

  // 1. Voicings abertos curados
  CURATED_OPEN_VOICINGS.filter(
    (entry) => entry.rootPc === rootPc && entry.qualityId === qualityId
  ).forEach((entry, idx) => {
    results.push(
      buildDiagramFromFrets(
        `open-${rootPc}-${qualityId}-${idx}`,
        entry.name,
        fullName,
        rootOption,
        qualityId,
        entry.frets,
        entry.description,
        entry.fingers
      )
    );
  });

  // 2. Moldes móveis (6ª, 5ª e/ou 4ª cordas)
  const templates = MOVABLE_SHAPES[qualityId] ?? [];
  templates.forEach((tpl, idx) => {
    const anchorFret = resolveAnchorFret(
      tpl.anchorString,
      rootPc,
      tpl.minRootFret ?? (results.length > 0 ? 1 : 0)
    );

    const frets: Record<1 | 2 | 3 | 4 | 5 | 6, number | 'x'> = {
      1: 'x',
      2: 'x',
      3: 'x',
      4: 'x',
      5: 'x',
      6: 'x'
    };

    for (const s of [6, 5, 4, 3, 2, 1] as const) {
      const offset = tpl.offsets[s];
      frets[s] = offset === 'x' ? 'x' : anchorFret + offset;
    }

    const barre =
      tpl.barre && anchorFret + tpl.barre.offset > 0
        ? {
            fret: anchorFret + tpl.barre.offset,
            fromString: tpl.barre.fromString,
            toString: tpl.barre.toString,
            finger: tpl.barre.finger
          }
        : undefined;

    results.push(
      buildDiagramFromFrets(
        `movable-${rootPc}-${qualityId}-${idx}`,
        `${baseShortName} • ${tpl.shapeLabel}`,
        fullName,
        rootOption,
        qualityId,
        frets,
        `${tpl.shapeLabel} com tônica na casa ${anchorFret}.`,
        tpl.fingers,
        barre
      )
    );
  });

  // Fallback de segurança para qualquer acorde
  if (results.length === 0) {
    const rootFret = resolveAnchorFret(6, rootPc, 1);
    const defaultFrets: Record<1 | 2 | 3 | 4 | 5 | 6, number | 'x'> = {
      6: rootFret,
      5: rootFret + 2,
      4: rootFret + 2,
      3: 'x',
      2: 'x',
      1: 'x'
    };
    results.push(
      buildDiagramFromFrets(
        `fallback-${rootPc}-${qualityId}`,
        baseShortName,
        fullName,
        rootOption,
        qualityId,
        defaultFrets,
        'Base na 6ª corda.'
      )
    );
  }

  return results;
}

export function getChordFormulaSummary(qualityId: ChordQualityId): string {
  const spec = QUALITY_BY_ID[qualityId];
  return `${spec.namePT} • Fórmula ${spec.formulaText}`;
}

export function getStandardTuningOpenMidi(stringNum: 1 | 2 | 3 | 4 | 5 | 6): number {
  return STANDARD_STRING_OPEN_MIDI[stringNum];
}

export function getTuningOpenMidi(
  tuningId: string,
  stringNum: 1 | 2 | 3 | 4 | 5 | 6
): number {
  const tuning = TUNINGS[tuningId] ?? TUNINGS.standard;
  return tuning.strings.find((s) => s.number === stringNum)?.midi ?? STANDARD_STRING_OPEN_MIDI[stringNum];
}
