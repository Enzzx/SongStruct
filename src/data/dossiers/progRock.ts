import type { ChordDiagramData, GenreDossier } from '../../types/curriculum';

export const PROG_CHORDS: ChordDiagramData[] = [
  {
    id: 'em9-drone',
    name: 'Em9',
    fullName: 'Mi Menor com Nona (cordas 1 e 2 soltas)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '1', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 4, finger: '3', role: '9', noteLabel: 'F♯' },
      { string: 3, fret: 0, role: '♭3', noteLabel: 'G' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 54, 55, 59, 64],
    description:
      'Clássico voicing de violão prog: adiciona a 9ª (F♯ na 4ª corda, casa 4) mantendo o G solto (♭3) e as cordas 1 e 2 em pedal.'
  },
  {
    id: 'd6-9-open',
    name: 'D6/9',
    fullName: 'Ré Maior com Sexta e Nona (cordas 1 e 2 soltas)',
    rootNote: 'D',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 0, role: 'T', noteLabel: 'D' },
      { string: 3, fret: 2, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 0, role: '6', noteLabel: 'B' },
      { string: 1, fret: 0, role: '9', noteLabel: 'E' }
    ],
    midiNotes: [50, 57, 59, 64],
    description:
      'Acorde aberto luminoso sem 3ª definida no agudo, preservando exatamente as mesmas cordas soltas B3 e E4 do Em9 anterior.'
  },
  {
    id: 'cmaj7-drone',
    name: 'Cmaj7',
    fullName: 'Dó Maior com Sétima Maior (cordas 1 e 2 soltas)',
    rootNote: 'C',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '3', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '2', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 0, role: '5J', noteLabel: 'G' },
      { string: 2, fret: 0, role: '7M', noteLabel: 'B' },
      { string: 1, fret: 0, role: '3M', noteLabel: 'E' }
    ],
    midiNotes: [48, 52, 55, 59, 64],
    description:
      'Basta remover o dedo indicador da forma tradicional de C para que a 2ª corda solta (B) transforme a tríade em uma tétrade cinematográfica.'
  },
  {
    id: 'b7-open-prog',
    name: 'B7 (c/ E solto)',
    fullName: 'Si Dominante aberto com 1ª corda solta',
    rootNote: 'B',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 2, finger: '2', role: 'T', noteLabel: 'B' },
      { string: 4, fret: 1, finger: '1', role: '3M', noteLabel: 'D♯' },
      { string: 3, fret: 2, finger: '3', role: '♭7', noteLabel: 'A' },
      { string: 2, fret: 0, role: 'T', noteLabel: 'B' },
      { string: 1, fret: 0, role: '11', noteLabel: 'E' }
    ],
    midiNotes: [47, 51, 57, 59, 64],
    description:
      'Dominante da tonalidade menor harmônica (V7 de Em) mantendo a 1ª corda solta como ressonância suspensa até resolver na tônica.'
  }
];

export const PROG_ROCK_DOSSIER: GenreDossier = {
  id: 'rock-progressivo',
  name: 'Rock Progressivo no Violão',
  tagline:
    'Compassos ímpares, empréstimo modal épico e cordas soltas em pedal para construir paisagens acústicas sinfônicas.',
  prerequisiteChapterIds: [
    'vol-01-core',
    'vol-02-core',
    'vol-05-core',
    'vol-08-core',
    'vol-09-core',
    'vol-10-ritmo-avancado'
  ],
  theoreticalDNA: [
    {
      title: 'Compassos Ímpares (7/8 e 5/4)',
      summary:
        'Em vez de repousar na simetria do 4/4, o gênero combina células de 2 e 3 colcheias (ex: 7/8 = 2+2+3 ou 5/4 = 3+2), gerando riffs que parecem respirar fora do eixo previsível.',
      linkedChapterId: 'vol-10-ritmo-avancado'
    },
    {
      title: 'Empréstimo Modal (♭VI, ♭VII, iv)',
      summary:
        'Importa acordes do modo menor paralelo (como C e D dentro da tonalidade de Mi Maior) para criar tensão cinematográfica sem perder o centro gravitacional da tônica.',
      linkedChapterId: 'vol-09-core'
    },
    {
      title: 'Cordas Soltas em Pedal (Drone)',
      summary:
        'Mantém as cordas 1 (E) e 2 (B) soando soltas enquanto desenhos móveis caminham pelo braço, transformando tríades simples em acordes add9, sus2 e maj7.',
      linkedChapterId: 'vol-08-core'
    },
    {
      title: 'Condução Econômica & Modulação',
      summary:
        'Usa notas comuns entre acordes distantes e substituições inesperadas para conectar seções acústicas calmas a explosões elétricas.',
      linkedChapterId: 'vol-05-core'
    }
  ],
  idiomaticTechniques: [
    {
      name: 'Arpejos Assimétricos em P-I-M-A',
      description:
        'Padrões de 5 ou 7 notas distribuídos entre polegar no baixo e dedos nas primas, permitindo acentuar subdivisões de 2+2+3 com fluidez.'
    },
    {
      name: 'Harmônicos Naturais (Trastes 12, 7 e 5)',
      description:
        'Pontuações cristalinas nos nós harmônicos ao final de frases ou sobre acordes suspensos em drone.'
    },
    {
      name: 'Contraste Extremo de Dinâmica',
      description:
        'Passagem controlada do dedilhado quase sussurrado próximo à escala (dolce) para rasgueios abertos e articulados junto ao cavalete.'
    },
    {
      name: 'Afinações Alternativas (Drop D e DADGAD)',
      description:
        'Expandem o grave para Ré2 e liberam múltiplas cordas soltas para pedais modais e intervalos abertos de 5ª e 4ª.'
    }
  ],
  featuredTimeSignature: {
    title: 'Laboratório Prog: Métrica 7/8 (2 + 2 + 3)',
    description:
      'Ouça o pulso assimétrico abaixo. Em vez de contar até sete rapidamente, sinta os três agrupamentos: **UM-dois, UM-dois, UM-dois-três**.',
    defaultBpm: 116,
    timeSignature: {
      presetKey: '7/8',
      numerator: 7,
      denominator: 8,
      accents: [2, 0, 1, 0, 1, 0, 0],
      label: '7/8 (Prog)',
      groupHint: '2 + 2 + 3'
    }
  },
  progressions: [
    {
      id: 'modal-drone',
      name: 'Atmosfera Modal com Cordas Soltas (Drone)',
      subtitle: 'Em9 → D6/9 → Cmaj7 → B7',
      bpm: 84,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'Observe como as cordas 1 (E4) e 2 (B3) permanecem soltas durante quase toda a cadência, criando um fio condutor aéreo enquanto o baixo desce cromaticamente/diatonicamente de E → D → C → B.',
      chords: [
        {
          label: 'Em9',
          functionLabel: 'i9 (Tônica menor)',
          description: 'Cordas 1 e 2 soltas criando brilho aéreo com a 9ª (F♯).',
          midiNotes: [40, 47, 54, 55, 59, 64],
          beats: 4,
          chordDiagram: PROG_CHORDS[0]
        },
        {
          label: 'D6/9',
          functionLabel: '♭VII (Modal)',
          description: 'Abertura dórica/eólia sem perder a ressonância das primas.',
          midiNotes: [50, 57, 59, 64],
          beats: 4,
          chordDiagram: PROG_CHORDS[1]
        },
        {
          label: 'Cmaj7',
          functionLabel: '♭VI (Épico)',
          description: 'Sétima maior trazendo nostalgia cinematográfica.',
          midiNotes: [48, 52, 55, 59, 64],
          beats: 4,
          chordDiagram: PROG_CHORDS[2]
        },
        {
          label: 'B7',
          functionLabel: 'V7 (Dominante)',
          description: 'Tensão da menor harmônica (D♯) puxando de volta a Em.',
          midiNotes: [47, 51, 57, 59, 64],
          beats: 4,
          chordDiagram: PROG_CHORDS[3]
        }
      ]
    },
    {
      id: 'borrowed-epic',
      name: 'Cadência de Empréstimo Modal (Épico)',
      subtitle: 'E → D → C → B7',
      bpm: 88,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'Mesmo partindo de um acorde maior luminoso (E), a cadência importa os graus ♭VII (D) e ♭VI (C) do modo paralelo de Mi menor antes de resolver no V7 (B7).',
      chords: [
        {
          label: 'E',
          functionLabel: 'I (Tônica Maior)',
          description: 'Base luminosa em Mi Maior com todas as 6 cordas.',
          midiNotes: [40, 47, 52, 56, 59, 64],
          beats: 4
        },
        {
          label: 'D',
          functionLabel: '♭VII (Empréstimo)',
          description: 'Importado de Mi menor; quebra a previsibilidade diatônica.',
          midiNotes: [50, 57, 62, 66],
          beats: 4
        },
        {
          label: 'C',
          functionLabel: '♭VI (Empréstimo)',
          description: 'Contraste dramático clássico do progressivo setentista.',
          midiNotes: [48, 52, 55, 60, 64],
          beats: 4
        },
        {
          label: 'B7',
          functionLabel: 'V7 (Resolução)',
          description: 'Fecha o ciclo devolvendo energia direta para o I.',
          midiNotes: [47, 51, 57, 59, 66],
          beats: 4
        }
      ]
    }
  ],
  chordsToInspect: PROG_CHORDS,
  listeningReferences: [
    {
      artist: 'Pink Floyd',
      track: 'Breathe / Shine On You Crazy Diamond',
      focus:
        'Economia modal (oscilação Em9 ↔ A7 Dórico) e valorização do espaço entre acordes para destacar o timbre e a ressonância.'
    },
    {
      artist: 'Yes (Steve Howe)',
      track: 'Mood for a Day / Roundabout',
      focus:
        'Arpejos acústicos de inspiração clássica, harmônicos naturais na 12ª casa e trocas rápidas entre métricas simétricas e quebradas.'
    },
    {
      artist: 'Rush (Alex Lifeson)',
      track: 'Closer to the Heart / Xanadu',
      focus:
        'Uso magistral de cordas 1 e 2 soltas em pedal (drone) combinadas com acordes suspensos, add9 e harmonia modal em 7/8.'
    },
    {
      artist: 'King Crimson',
      track: 'Frame by Frame / Epitaph',
      focus:
        'Polirritmia assimétrica (7/8 sobre 4/4) em arpejos limpos e uso dramático de empréstimo modal com baixos descendentes.'
    }
  ],
  exercises: [
    {
      id: 'prog-ex-7-8-arpeggio',
      title: 'Riff Arpejado em 7/8 (2 + 2 + 3)',
      description:
        'Mantenha a forma de {{term:drone|Em9}} na mão esquerda e toque sete colcheias contínuas com a mão direita, acentuando os grupos 1-2, 1-2, 1-2-3.',
      difficulty: 'avancado',
      linkedChapterIds: ['vol-02-core', 'vol-10-ritmo-avancado'],
      sourceDossierId: 'rock-progressivo',
      bpmRange: [96, 132],
      timeSignature: {
        presetKey: '7/8',
        numerator: 7,
        denominator: 8,
        accents: [2, 0, 1, 0, 1, 0, 0],
        label: '7/8 (2+2+3)',
        groupHint: '2 + 2 + 3'
      },
      tabSnippet: [
        'e|-------0-------0---------0---|',
        'B|-----0-------0---------0---0-|',
        'G|---0-------0---------0-------|',
        'D|-4-------4---------4---------|',
        'A|-----------------------------|',
        'E|-0---------------------------|',
        '   1  2    1  2      1  2  3'
      ],
      practiceChecklist: [
        'Conte "UM-dois, UM-dois, UM-dois-três" em voz alta antes de pegar no violão.',
        'Garanta que a 4ª corda (casa 4, nota F♯) não abafe a 3ª corda solta (Sol).',
        'Toque 4 compassos seguidos a 96 BPM (colcheia) sem pausar na virada para o tempo 1.'
      ]
    },
    {
      id: 'prog-ex-modal-drone',
      title: 'Troca Modal com Cordas Soltas em Drone',
      description:
        'Conecte Em9 → D6/9 → Cmaj7 → B7 em 4/4 preservando as cordas 1 e 2 soltas vibrantes durante toda a mudança de graves.',
      difficulty: 'intermediario',
      linkedChapterIds: ['vol-01-core', 'vol-09-core'],
      sourceDossierId: 'rock-progressivo',
      bpmRange: [68, 92],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      tabSnippet: [
        '    Em9       D6/9      Cmaj7     B7',
        'e|--0---------0---------0---------0---|',
        'B|--0---------0---------0---------0---|',
        'G|--0---------2---------0---------2---|',
        'D|--4---------0---------2---------1---|',
        'A|--2-------------------3---------2---|',
        'E|--0---------------------------------|'
      ],
      practiceChecklist: [
        'Verifique corda por corda se B3 e E4 estão soando limpas em todos os 4 acordes.',
        'Antecipe o deslocamento do dedo médio/anelar para evitar silêncio entre Cmaj7 e B7.',
        'Experimente alternar rasgueio suave no tempo 1 com dedilhado livre nos tempos 2, 3 e 4.'
      ]
    }
  ]
};
