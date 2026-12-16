import type { HarmonicRole } from '../types/curriculum';
import { getNoteInfo } from './musicTheory';

interface ChordFormula {
  id: string;
  suffix: string;
  namePT: string;
  required: number[];
  optional?: number[];
  priority: number;
}

const CHORD_FORMULAS: ChordFormula[] = [
  { id: 'major', suffix: '', namePT: 'Maior', required: [0, 4, 7], priority: 10 },
  { id: 'minor', suffix: 'm', namePT: 'Menor', required: [0, 3, 7], priority: 10 },
  { id: 'power', suffix: '5', namePT: 'Power Chord (5ª)', required: [0, 7], priority: 8 },
  { id: 'dim', suffix: '°', namePT: 'Diminuto', required: [0, 3, 6], priority: 9 },
  { id: 'aug', suffix: '+', namePT: 'Aumentado', required: [0, 4, 8], priority: 8 },
  { id: 'sus4', suffix: 'sus4', namePT: 'Suspenso com 4ª', required: [0, 5, 7], priority: 8 },
  { id: 'sus2', suffix: 'sus2', namePT: 'Suspenso com 2ª', required: [0, 2, 7], priority: 8 },
  { id: 'maj7', suffix: '7M', namePT: 'Maior com Sétima Maior', required: [0, 4, 11], optional: [7], priority: 10 },
  { id: 'dom7', suffix: '7', namePT: 'Dominante (7ª)', required: [0, 4, 10], optional: [7], priority: 10 },
  { id: 'min7', suffix: 'm7', namePT: 'Menor com Sétima', required: [0, 3, 10], optional: [7], priority: 10 },
  { id: 'm7b5', suffix: 'm7♭5', namePT: 'Meio-Diminuto', required: [0, 3, 6, 10], priority: 10 },
  { id: 'dim7', suffix: '°7', namePT: 'Diminuto com Sétima', required: [0, 3, 6, 9], priority: 9 },
  { id: 'minMaj7', suffix: 'm(7M)', namePT: 'Menor com Sétima Maior', required: [0, 3, 11], optional: [7], priority: 8 },
  { id: 'six', suffix: '6', namePT: 'Maior com Sexta', required: [0, 4, 7, 9], priority: 8 },
  { id: 'min6', suffix: 'm6', namePT: 'Menor com Sexta', required: [0, 3, 7, 9], priority: 8 },
  { id: 'add9', suffix: 'add9', namePT: 'Maior com Nona Adicionada', required: [0, 2, 4, 7], priority: 9 },
  { id: 'madd9', suffix: 'm(add9)', namePT: 'Menor com Nona Adicionada', required: [0, 2, 3, 7], priority: 9 },
  { id: 'maj9', suffix: 'maj9', namePT: 'Maior com 7M e 9ª', required: [0, 2, 4, 11], optional: [7], priority: 9 },
  { id: 'dom9', suffix: '9', namePT: 'Dominante com Nona', required: [0, 2, 4, 10], optional: [7], priority: 9 },
  { id: 'min9', suffix: 'm9', namePT: 'Menor com Sétima e Nona', required: [0, 2, 3, 10], optional: [7], priority: 9 },
  { id: 'sixNine', suffix: '6/9', namePT: 'Sexta e Nona', required: [0, 2, 4, 9], optional: [7], priority: 8 },
  { id: 'min11', suffix: 'm11', namePT: 'Menor com Décima Primeira', required: [0, 3, 5, 10], optional: [7, 2], priority: 8 },
  { id: 'dom13', suffix: '13', namePT: 'Dominante com Décima Terceira', required: [0, 4, 9, 10], optional: [7, 2], priority: 9 },
  { id: 'dom7b9', suffix: '7(♭9)', namePT: 'Dominante com 9ª Bemol', required: [0, 1, 4, 10], optional: [7], priority: 8 },
  { id: 'dom7s9', suffix: '7(♯9)', namePT: 'Dominante com 9ª Aumentada', required: [0, 3, 4, 10], optional: [7], priority: 8 },
  { id: 'dom7s5', suffix: '7(♯5)', namePT: 'Dominante Aumentado', required: [0, 4, 8, 10], priority: 8 },
  { id: 'dom7sus4', suffix: '7sus4', namePT: 'Dominante Suspenso', required: [0, 5, 7, 10], priority: 8 }
];

const INTERVAL_NAMES_PT: Record<number, string> = {
  1: 'Segunda Menor (♭2)',
  2: 'Segunda Maior (2M)',
  3: 'Terça Menor (♭3)',
  4: 'Terça Maior (3M)',
  5: 'Quarta Justa (4J)',
  6: 'Trítono (♯4/♭5)',
  7: 'Quinta Justa (5J)',
  8: 'Sexta Menor (♭6)',
  9: 'Sexta Maior (6M)',
  10: 'Sétima Menor (♭7)',
  11: 'Sétima Maior (7M)'
};

export interface IdentifiedChordResult {
  primaryName: string;
  fullName: string;
  rootPitchClass: number | null;
  bassPitchClass: number | null;
  isInversion: boolean;
  alternatives: string[];
  roleForPitchClass: (pitchClass: number) => HarmonicRole;
}

function formatCipher(pc: number): string {
  return getNoteInfo(60 + pc, false).cipher.replace('#', '♯');
}

function formatPtName(pc: number): string {
  return getNoteInfo(60 + pc, false).pt;
}

export function getHarmonicRoleFromDistance(
  semitoneDiff: number,
  presentOffsets?: Set<number>
): HarmonicRole {
  const s = ((semitoneDiff % 12) + 12) % 12;
  switch (s) {
    case 0:
      return 'T';
    case 1:
      return '♭9';
    case 2:
      return presentOffsets && !presentOffsets.has(3) && !presentOffsets.has(4) ? 'sus2' : '9';
    case 3:
      return '♭3';
    case 4:
      return '3M';
    case 5:
      return presentOffsets && !presentOffsets.has(3) && !presentOffsets.has(4) ? 'sus4' : '11';
    case 6:
      return presentOffsets && presentOffsets.has(4) ? '♯11' : '♭5';
    case 7:
      return '5J';
    case 8:
      return presentOffsets && !presentOffsets.has(7) ? '♯5' : '♭13';
    case 9:
      return presentOffsets && presentOffsets.has(10) ? '13' : presentOffsets?.has(6) ? '𝄫7' : '6';
    case 10:
      return '♭7';
    case 11:
      return '7M';
    default:
      return 'T';
  }
}

export function identifyChordFromMidi(
  midiNotes: number[],
  preferredRootPc?: number
): IdentifiedChordResult {
  if (midiNotes.length === 0) {
    return {
      primaryName: '—',
      fullName: 'Selecione notas nas cordas para identificar o acorde',
      rootPitchClass: null,
      bassPitchClass: null,
      isInversion: false,
      alternatives: [],
      roleForPitchClass: () => 'T'
    };
  }

  const sorted = [...midiNotes].sort((a, b) => a - b);
  const bassPc = ((sorted[0] % 12) + 12) % 12;
  const uniquePcs = Array.from(new Set(sorted.map((m) => ((m % 12) + 12) % 12)));

  if (uniquePcs.length === 1) {
    const pc = uniquePcs[0];
    return {
      primaryName: formatCipher(pc),
      fullName: `Nota isolada / Uníssono (${formatPtName(pc)})`,
      rootPitchClass: pc,
      bassPitchClass: bassPc,
      isInversion: false,
      alternatives: [],
      roleForPitchClass: () => 'T'
    };
  }

  if (uniquePcs.length === 2) {
    const rootPc = preferredRootPc !== undefined && uniquePcs.includes(preferredRootPc)
      ? preferredRootPc
      : bassPc;
    const otherPc = uniquePcs.find((p) => p !== rootPc) ?? bassPc;
    const dist = (otherPc - rootPc + 12) % 12;
    const isFifth = dist === 7;
    const offsets = new Set([0, dist]);

    return {
      primaryName: isFifth
        ? `${formatCipher(rootPc)}5`
        : `${formatCipher(rootPc)} + ${formatCipher(otherPc)}`,
      fullName: isFifth
        ? `${formatPtName(rootPc)} Power Chord (1–5J)`
        : `Díade: ${INTERVAL_NAMES_PT[dist] ?? 'Intervalo'}`,
      rootPitchClass: rootPc,
      bassPitchClass: bassPc,
      isInversion: rootPc !== bassPc,
      alternatives: [],
      roleForPitchClass: (pc) => getHarmonicRoleFromDistance(pc - rootPc, offsets)
    };
  }

  interface MatchCandidate {
    rootPc: number;
    formula: ChordFormula;
    score: number;
    label: string;
    offsets: Set<number>;
  }

  const matches: MatchCandidate[] = [];

  for (const candidateRoot of uniquePcs) {
    const offsets = new Set(uniquePcs.map((pc) => (pc - candidateRoot + 12) % 12));

    for (const formula of CHORD_FORMULAS) {
      const hasAllRequired = formula.required.every((req) => offsets.has(req));
      if (!hasAllRequired) continue;

      const allowed = new Set([...formula.required, ...(formula.optional ?? [])]);
      const extraNotes = Array.from(offsets).filter((o) => !allowed.has(o));
      if (extraNotes.length > 0) continue;

      let score = formula.priority * 10 + formula.required.length * 4;
      if (candidateRoot === bassPc) score += 25;
      if (preferredRootPc !== undefined && candidateRoot === preferredRootPc) score += 35;

      const rootCipher = formatCipher(candidateRoot);
      const bassCipher = formatCipher(bassPc);
      const label =
        candidateRoot === bassPc
          ? `${rootCipher}${formula.suffix}`
          : `${rootCipher}${formula.suffix}/${bassCipher}`;

      matches.push({
        rootPc: candidateRoot,
        formula,
        score,
        label,
        offsets
      });
    }
  }

  if (matches.length === 0) {
    const activeRoot =
      preferredRootPc !== undefined && uniquePcs.includes(preferredRootPc)
        ? preferredRootPc
        : bassPc;
    const offsets = new Set(uniquePcs.map((pc) => (pc - activeRoot + 12) % 12));
    const noteNames = uniquePcs.map(formatCipher).join('–');

    return {
      primaryName: `Acorde (${noteNames})`,
      fullName: `Combinação personalizada sobre baixo ${formatPtName(bassPc)}`,
      rootPitchClass: activeRoot,
      bassPitchClass: bassPc,
      isInversion: activeRoot !== bassPc,
      alternatives: [],
      roleForPitchClass: (pc) => getHarmonicRoleFromDistance(pc - activeRoot, offsets)
    };
  }

  matches.sort((a, b) => b.score - a.score);
  const best = matches[0];
  const alternatives = Array.from(
    new Set(matches.slice(1).map((m) => m.label))
  ).filter((lbl) => lbl !== best.label).slice(0, 3);

  const isInversion = best.rootPc !== bassPc;
  const fullName = isInversion
    ? `${formatPtName(best.rootPc)} ${best.formula.namePT} (baixo em ${formatPtName(bassPc)})`
    : `${formatPtName(best.rootPc)} ${best.formula.namePT}`;

  return {
    primaryName: best.label,
    fullName,
    rootPitchClass: best.rootPc,
    bassPitchClass: bassPc,
    isInversion,
    alternatives,
    roleForPitchClass: (pc) => getHarmonicRoleFromDistance(pc - best.rootPc, best.offsets)
  };
}
