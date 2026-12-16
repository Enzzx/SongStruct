import type { GuitarTuning } from '../types/curriculum';

export const TUNINGS: Record<string, GuitarTuning> = {
  standard: {
    id: 'standard',
    name: 'Afinação Padrão',
    label: 'Standard (E–A–D–G–B–E)',
    description:
      'Afinação universal do violão: intervalos de 4ª justa entre quase todas as cordas, com uma 3ª maior entre Sol (3ª) e Si (2ª).',
    strings: [
      { number: 1, name: 'E4', ptName: 'Mi (agudo)', midi: 64, gauge: 1.2 },
      { number: 2, name: 'B3', ptName: 'Si', midi: 59, gauge: 1.5 },
      { number: 3, name: 'G3', ptName: 'Sol', midi: 55, gauge: 1.9 },
      { number: 4, name: 'D3', ptName: 'Ré', midi: 50, gauge: 2.3 },
      { number: 5, name: 'A2', ptName: 'Lá', midi: 45, gauge: 2.8 },
      { number: 6, name: 'E2', ptName: 'Mi (grave)', midi: 40, gauge: 3.3 }
    ]
  },
  'drop-d': {
    id: 'drop-d',
    name: 'Drop D',
    label: 'Drop D (D–A–D–G–B–E)',
    description:
      'A 6ª corda desce um tom inteiro (de Mi para Ré), expandindo o registro grave e permitindo power chords com um único dedo.',
    strings: [
      { number: 1, name: 'E4', ptName: 'Mi (agudo)', midi: 64, gauge: 1.2 },
      { number: 2, name: 'B3', ptName: 'Si', midi: 59, gauge: 1.5 },
      { number: 3, name: 'G3', ptName: 'Sol', midi: 55, gauge: 1.9 },
      { number: 4, name: 'D3', ptName: 'Ré', midi: 50, gauge: 2.3 },
      { number: 5, name: 'A2', ptName: 'Lá', midi: 45, gauge: 2.8 },
      { number: 6, name: 'D2', ptName: 'Ré (grave)', midi: 38, gauge: 3.5 }
    ]
  },
  dadgad: {
    id: 'dadgad',
    name: 'DADGAD',
    label: 'DADGAD (D–A–D–G–A–D)',
    description:
      'Afinação modal clássica (Dsus4 solto) amplamente usada no folk celta e no rock progressivo acústico para criar drones ressonantes.',
    strings: [
      { number: 1, name: 'D4', ptName: 'Ré (agudo)', midi: 62, gauge: 1.3 },
      { number: 2, name: 'A3', ptName: 'Lá', midi: 57, gauge: 1.6 },
      { number: 3, name: 'G3', ptName: 'Sol', midi: 55, gauge: 1.9 },
      { number: 4, name: 'D3', ptName: 'Ré', midi: 50, gauge: 2.3 },
      { number: 5, name: 'A2', ptName: 'Lá', midi: 45, gauge: 2.8 },
      { number: 6, name: 'D2', ptName: 'Ré (grave)', midi: 38, gauge: 3.5 }
    ]
  },
  'open-d': {
    id: 'open-d',
    name: 'Open D',
    label: 'Open D (D–A–D–F♯–A–D)',
    description:
      'Afinação aberta em tríade de Ré Maior: ao tocar todas as cordas soltas já soa um acorde de D cheio, ideal para fingerstyle e slide.',
    strings: [
      { number: 1, name: 'D4', ptName: 'Ré (agudo)', midi: 62, gauge: 1.3 },
      { number: 2, name: 'A3', ptName: 'Lá', midi: 57, gauge: 1.6 },
      { number: 3, name: 'F#3', ptName: 'Fá♯', midi: 54, gauge: 2.0 },
      { number: 4, name: 'D3', ptName: 'Ré', midi: 50, gauge: 2.3 },
      { number: 5, name: 'A2', ptName: 'Lá', midi: 45, gauge: 2.8 },
      { number: 6, name: 'D2', ptName: 'Ré (grave)', midi: 38, gauge: 3.5 }
    ]
  },
  'open-g': {
    id: 'open-g',
    name: 'Open G',
    label: 'Open G (D–G–D–G–B–D)',
    description:
      'Afinação aberta em Sol Maior (com 5ª no baixo), clássica do blues acústico, folk e riffs com pestanas retas pelo braço.',
    strings: [
      { number: 1, name: 'D4', ptName: 'Ré (agudo)', midi: 62, gauge: 1.3 },
      { number: 2, name: 'B3', ptName: 'Si', midi: 59, gauge: 1.5 },
      { number: 3, name: 'G3', ptName: 'Sol', midi: 55, gauge: 1.9 },
      { number: 4, name: 'D3', ptName: 'Ré', midi: 50, gauge: 2.3 },
      { number: 5, name: 'G2', ptName: 'Sol (grave)', midi: 43, gauge: 2.9 },
      { number: 6, name: 'D2', ptName: 'Ré (grave)', midi: 38, gauge: 3.5 }
    ]
  }
};

export const TUNING_LIST = Object.values(TUNINGS);
