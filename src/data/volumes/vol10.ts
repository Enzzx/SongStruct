import type {
  ChordDiagramData,
  CrossReferenceExercise,
  ProgressionData,
  Volume
} from '../../types/curriculum';

const EXTENDED_DROP_CHORDS: ChordDiagramData[] = [
  {
    id: 'cmaj9-drop',
    name: 'Cmaj9',
    fullName: 'Dó Maior com Sétima Maior e Nona (5ª omitida)',
    rootNote: 'C',
    startFret: 2,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '2', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '1', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 4, finger: '4', role: '7M', noteLabel: 'B' },
      { string: 2, fret: 3, finger: '3', role: '9', noteLabel: 'D' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [48, 52, 59, 62],
    description:
      'Voicing ergonômico clássico da MPB e do jazz: Tônica, 3ª, 7M e 9ª em quatro dedos, sem necessidade da 5ª justa.'
  },
  {
    id: 'g13-voicing',
    name: 'G13',
    fullName: 'Sol Dominante com Décima Terceira',
    rootNote: 'G',
    startFret: 2,
    positions: [
      { string: 6, fret: 3, finger: '1', role: 'T', noteLabel: 'G' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 3, finger: '2', role: '♭7', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '3', role: '3M', noteLabel: 'B' },
      { string: 2, fret: 5, finger: '4', role: '6', noteLabel: 'E' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [43, 53, 59, 64],
    description:
      'A 13ª (E na 2ª corda, casa 5) suaviza a tensão de G7 enquanto antecipa a 3ª maior de Cmaj9.'
  },
  {
    id: 'g7b9-b13',
    name: 'G7(♭13)',
    fullName: 'Sol Dominante Alterado (para tons menores)',
    rootNote: 'G',
    startFret: 2,
    positions: [
      { string: 6, fret: 3, finger: '1', role: 'T', noteLabel: 'G' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 3, finger: '2', role: '♭7', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '3', role: '3M', noteLabel: 'B' },
      { string: 2, fret: 4, finger: '4', role: '9', noteLabel: 'E♭' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [43, 53, 59, 63],
    description:
      'Basta recuar a 2ª corda da casa 5 (13) para a casa 4 (♭13 = E♭) para obter tensão alterada imediata.'
  },
  {
    id: 'cmaj7-drop2',
    name: 'Cmaj7 (Drop 2)',
    fullName: 'Cmaj7 em Drop 2 nas cordas 4–3–2–1',
    rootNote: 'C',
    startFret: 5,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 5, finger: '1', role: '5J', noteLabel: 'G' },
      { string: 3, fret: 5, finger: '1', role: 'T', noteLabel: 'C' },
      { string: 2, fret: 5, finger: '1', role: '3M', noteLabel: 'E' },
      { string: 1, fret: 7, finger: '3', role: '7M', noteLabel: 'B' }
    ],
    barres: [{ fret: 5, fromString: 4, toString: 2, finger: '1' }],
    midiNotes: [55, 60, 64, 71],
    description:
      'Drop 2 puro em 2ª inversão (G–C–E–B): som cristalino nas 4 primas para chord melody.'
  }
];

const NON_TERTIAL_CHORDS: ChordDiagramData[] = [
  {
    id: 'so-what-quartal',
    name: 'Em11 (Quartal)',
    fullName: 'Voicing "So What" empilhado em 4ªs justas',
    rootNote: 'E',
    startFret: 5,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 7, finger: '1', role: 'T', noteLabel: 'E' },
      { string: 4, fret: 7, finger: '1', role: '11', noteLabel: 'A' },
      { string: 3, fret: 7, finger: '1', role: '♭7', noteLabel: 'D' },
      { string: 2, fret: 8, finger: '2', role: '♭3', noteLabel: 'G' },
      { string: 1, fret: 7, finger: '1', role: '5J', noteLabel: 'B' }
    ],
    barres: [{ fret: 7, fromString: 5, toString: 1, finger: '1' }],
    midiNotes: [52, 57, 62, 67, 71],
    description:
      'Quatro quartas justas empilhadas (E–A–D–G) coroadas por uma terça maior (G–B): sonoridade modal moderna instantânea.'
  },
  {
    id: 'd-over-e-hybrid',
    name: 'D/E (Híbrido)',
    fullName: 'Tríade de D sobre baixo Mi (E9sus4)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 0, role: '♭7', noteLabel: 'D' },
      { string: 3, fret: 2, finger: '1', role: '11', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '3', role: '♭7', noteLabel: 'D' },
      { string: 1, fret: 2, finger: '2', role: '9', noteLabel: 'F♯' }
    ],
    midiNotes: [40, 50, 57, 62, 66],
    description:
      'Slash chord híbrido: basta tocar o D aberto comum deixando a 6ª corda (Mi) soar solta.'
  },
  {
    id: 'g-add9-cluster',
    name: 'Em9 (Cluster)',
    fullName: 'Cluster de semitom/tom entre 4ª casa e corda 3 solta',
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
      'F♯ (casa 4 da 4ª corda) e G (3ª corda solta) soam a apenas 1 semitom de distância criando brilho harpejado.'
  }
];

const TENSIONS_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'bossa-tensions-ii-v-i',
    name: 'Cadência ii–V–I com Tensões e Drop Voicings',
    subtitle: 'Dm9 → G13 → Cmaj9 → G7(♭13)',
    bpm: 76,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'As vozes agudas criam melodia descendente suave sobre a mudança funcional: E (9ª de Dm9 e 13ª de G13) → D (9ª de Cmaj9) → E♭ (♭13 de G7alt).',
    chords: [
      {
        label: 'Dm9',
        functionLabel: 'ii9 (Subdominante)',
        description: 'Cor aberta com 9ª (E).',
        midiNotes: [50, 53, 60, 64],
        beats: 4
      },
      {
        label: 'G13',
        functionLabel: 'V13 (Dominante)',
        description: 'Nota E mantida como 13ª doce.',
        midiNotes: [43, 53, 59, 64],
        beats: 4
      },
      {
        label: 'Cmaj9',
        functionLabel: 'Imaj9 (Tônica)',
        description: 'Pouso sofisticado com 7M + 9.',
        midiNotes: [48, 52, 59, 62],
        beats: 4
      },
      {
        label: 'G7(♭13)',
        functionLabel: 'V7alt (Retorno tenso)',
        description: 'E♭ prepara retorno ao ciclo.',
        midiNotes: [43, 53, 59, 63],
        beats: 4
      }
    ]
  }
];

const QUARTAL_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'quartal-and-hybrid',
    name: 'Paisagem Quartal e Híbrida',
    subtitle: 'Em11 (Quartal) → Dm11 (Quartal) → D/E → E9sus4',
    bpm: 80,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Sem terças dominantes fixas nos acordes híbridos e quartais, a harmonia flutua entre planos modernos sem o peso da cadência tonal tradicional.',
    chords: [
      {
        label: 'Em11',
        functionLabel: 'Quartal (Casa 7)',
        description: 'Quatro quartas empilhadas em Mi Dórico.',
        midiNotes: [52, 57, 62, 67, 71],
        beats: 4
      },
      {
        label: 'Dm11',
        functionLabel: 'Quartal (Casa 5)',
        description: 'Mesmo molde deslizado 1 tom abaixo.',
        midiNotes: [50, 55, 60, 65, 69],
        beats: 4
      },
      {
        label: 'D/E',
        functionLabel: 'Híbrido aberto',
        description: 'Tríade de Ré sobre corda 6 solta (E).',
        midiNotes: [40, 50, 57, 62, 66],
        beats: 4
      },
      {
        label: 'Em9',
        functionLabel: 'Cluster aberto',
        description: 'F♯ + G em ressonância cristalina.',
        midiNotes: [40, 47, 54, 55, 59, 64],
        beats: 4
      }
    ]
  }
];

const CHORD_MELODY_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'contrary-motion-solo',
    name: 'Contraponto em Movimento Contrário (Baixo ↓ vs. Melodia ↑)',
    subtitle: 'C → G/B → Am7 → C/G',
    bpm: 72,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Enquanto o polegar caminha para baixo nos bordões (C → B → A → G), a ponta aguda sobe passo a passo (E → F → G → A), criando independência orquestral no violão solo.',
    chords: [
      {
        label: 'C',
        functionLabel: 'Baixo C • Melodia E',
        description: 'Vozes partem equilibradas.',
        midiNotes: [48, 55, 60, 64],
        beats: 4
      },
      {
        label: 'G/B',
        functionLabel: 'Baixo B ↓ • Melodia F ↑',
        description: 'Movimento contrário claro.',
        midiNotes: [47, 55, 62, 65],
        beats: 4
      },
      {
        label: 'Am7',
        functionLabel: 'Baixo A ↓ • Melodia G ↑',
        description: 'Abertura gradual entre extremidades.',
        midiNotes: [45, 52, 60, 67],
        beats: 4
      },
      {
        label: 'F/G',
        functionLabel: 'Baixo G ↓ • Melodia A ↑',
        description: 'Clímax amplo preparando retorno.',
        midiNotes: [43, 53, 60, 69],
        beats: 4
      }
    ]
  }
];

const DROP_VOICINGS_EXERCISE: CrossReferenceExercise = {
  id: 'vol10-ex-tensions-drop',
  title: 'Encadeamento com Tensões (Dm9 → G13 → Cmaj9)',
  description:
    'Pratique a troca ergonômica omitindo a 5ª justa para acomodar {{term:tensoes|9ª e 13ª}} nas cordas agudas sem saltar pelo braço.',
  difficulty: 'avancado',
  linkedChapterIds: ['vol-10-core'],
  bpmRange: [60, 86],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Dm9       G13       Cmaj9     G7(♭13)',
    'B|--5---------5---------3---------4-----|',
    'G|--5---------4---------4---------4-----|',
    'D|--3---------3---------2---------3-----|',
    'A|--5-------------------3---------------|',
    'E|------------3-------------------3-----|'
  ],
  practiceChecklist: [
    'Destaque a nota mais aguda de cada acorde (2ª corda) como se fosse uma linha de canto.',
    'Note como a 4ª e 3ª cordas formam o guia (3ª e 7ª) enquanto o mindinho desenha a melodia.'
  ]
};

const QUARTAL_HYBRID_EXERCISE: CrossReferenceExercise = {
  id: 'vol10-ex-quartal-clusters',
  title: 'Deslizamento Quartal + Híbridos com Cordas Soltas',
  description:
    'Combine o voicing de {{term:harmonia-quartal}} `Em11` (casa 7) e `Dm11` (casa 5) com os {{term:slash-chord|acordes híbridos}} `C/E` e `D/E` deixando o bordão Mi (6ª corda) soar continuamente.',
  difficulty: 'avancado',
  linkedChapterIds: ['vol-10-nao-tercial'],
  bpmRange: [66, 92],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Em11      Dm11      D/E       Em9(cluster)',
    'e|--7---------5---------2---------0-----------|',
    'B|--8---------6---------3---------0-----------|',
    'G|--7---------5---------2---------0-----------|',
    'D|--7---------5---------0---------4-----------|',
    'A|--7---------5-------------------2-----------|',
    'E|--0---------0---------0---------0-----------|'
  ],
  practiceChecklist: [
    'Mantenha o E2 da 6ª corda vibrante durante toda a passagem.',
    'No Em9 final, ouça com atenção o choque brilhante entre F♯ (4ª corda) e G solto (3ª corda).'
  ]
};

const HEMIOLA_POLYRHYTHM_EXERCISE: CrossReferenceExercise = {
  id: 'vol10-ex-hemiola-odd',
  title: 'Hemiola em 6/8 ↔ 3/4 e Padrão 3 Contra 2',
  description:
    'Alterne um compasso de 6/8 acentuado em **3+3** com um compasso acentuado em **2+2+2** ({{term:hemiola}}) mantendo a velocidade da colcheia perfeitamente estável.',
  difficulty: 'avancado',
  linkedChapterIds: ['vol-10-ritmo-avancado', 'vol-02-core'],
  bpmRange: [96, 138],
  timeSignature: {
    presetKey: '6/8',
    numerator: 6,
    denominator: 8,
    accents: [2, 0, 0, 1, 0, 0],
    label: '6/8 (3+3 ↔ 2+2+2)',
    groupHint: '3 + 3'
  },
  tabSnippet: [
    '    Compasso 1 (3+3)       Compasso 2 (Hemiola 2+2+2)',
    'e|------0---------0-----|------0-----0-----0-----|',
    'B|----0---0-----0---0---|----0-----0-----0-------|',
    'E|--0---------0---------|--0-----0-----0---------|',
    '    1  2  3   4  5  6      1  2  3  4  5  6'
  ],
  practiceChecklist: [
    'Garanta que todas as 6 colcheias tenham exatamente a mesma duração nos dois compassos.',
    'Acentue claramente os polegares nos tempos 1 e 4 do compasso 1, e nos tempos 1, 3 e 5 do compasso 2.'
  ]
};

const CONTRAPUNTO_EXERCISE: CrossReferenceExercise = {
  id: 'vol10-ex-chord-melody',
  title: 'Mini-Estudo de Chord Melody com Movimento Contrário',
  description:
    'Execute a frase abaixo em `4/4` articulando o polegar (P) descendo nos bordões enquanto o anelar/médio (A/M) destacam a melodia subindo na 1ª corda ({{term:contraponto}}).',
  difficulty: 'avancado',
  linkedChapterIds: ['vol-10-contraponto-chord-melody', 'vol-07-core'],
  bpmRange: [58, 82],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    C         G/B       Am7       F/G',
    'e|--0---------1---------3---------5-----|  <- Melodia sobe (E-F-G-A)',
    'B|--1---------0---------1---------1-----|',
    'G|--0---------0---------0---------2-----|',
    'D|--2---------0---------2---------3-----|',
    'A|--3---------2---------0---------------|  <- Baixo desce (C-B-A-G)',
    'E|--------------------------------3-----|'
  ],
  practiceChecklist: [
    'Toque primeiro apenas a linha do baixo junto com a linha da 1ª corda (sem o recheio do meio).',
    'Adicione as notas internas com toque mais suave para que a melodia da 1ª corda permaneça em primeiro plano.'
  ]
};

export const VOLUME_10: Volume = {
  id: 'vol-10',
  number: 10,
  part: 4,
  partTitle: 'Parte IV • Arranjo e Complexidade',
  title: 'Arranjo e Complexidade',
  subtitle:
    'Reúna extensões, harmonia moderna, métricas assimétricas, contraponto e chord melody para soar como um arranjador completo no violão.',
  chapters: [
    // =========================================================================
    // 10.1 (CORE) — TENSÕES, ACORDES ALTERADOS E DROP VOICINGS
    // =========================================================================
    {
      id: 'vol-10-core',
      volumeId: 'vol-10',
      code: '10.1',
      kind: 'core',
      title: 'Tensões (9, 11, 13), Acordes Alterados e Drop Voicings',
      subtitle:
        'Adicione cor sofisticada aos acordes sem quebrar os dedos: aprenda a escolher extensões e reorganizá-las com ergonomia no braço.',
      estimatedStudyDays: '6 a 8 dias',
      categories: ['harmonia', 'braco', 'tecnica'],
      whyItMatters:
        'Muitos violonistas desistem de tocar cifras como G13 ou Cmaj9 porque tentam empilhar 5 ou 6 notas ao mesmo tempo em posições contorcionistas. Saber quais notas omitir (como a 5ª justa) e como espaçar vozes usando Drop Voicings torna acordes avançados tão confortáveis quanto tríades.',
      whenToUse: [
        {
          context: 'Sofisticar acompanhamentos de MPB, Bossa Nova, Neo-Soul e Jazz',
          example:
            'Substituir Cmaj7 por Cmaj9 e G7 por G13 cria condução melódica natural no agudo sem mudar a função harmônica.'
        },
        {
          context: 'Aumentar dramaticamente a força de um V7 antes de acorde menor',
          example:
            'Usar tensões alteradas como ♭9, ♯9 ou ♭13 no dominante prepara perfeitamente a resolução em m7.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '10.1 Empilhando acima da 7ª e abrindo com Drop Voicings',
          paragraphs: [
            'Continuando o empilhamento de terças depois da sétima, a 2ª, a 4ª e a 6ª reaparecem uma oitava acima como {{term:tensoes|tensões}} (**9ª, 11ª e 13ª**). Em acordes de repouso e preparação suave, essas notas adicionam brilho atmosférico sem apagar a função básica (`Cmaj9`, `Dm9`, `G13`); já em acordes dominantes resolvendo em tom menor, alterá-las (`♭9`, `♯9`, `♯11`, `♭13`) intensifica o atrito cromático até o pouso.',
            'Como a anatomia humana oferece apenas quatro dedos para pressionar o braço, a regra prática da harmonia avançada no violão é **cortar o supérfluo para dar ar ao voicing**: omita a 5ª justa (e, se houver contrabaixo, até a própria Tônica) para acomodar 3ª, 7ª e extensão. E quando o empilhamento fechado parecer impossível de digitar, aplique o princípio dos {{term:drop-voicing|Drop Voicings}} (`Drop 2` ou `Drop 3`): rebaixar uma oitava a segunda ou terceira voz de cima distribui as quatro notas de maneira ergonômica em cordas adjacentes, deixando a tensão cantar limpa no agudo.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Tensões Ergonômicas e Drop 2',
          chords: EXTENDED_DROP_CHORDS
        },
        {
          type: 'progression',
          title: 'Laboratório Harmônico • Cadência com 9ª, 13ª e ♭13',
          progressions: TENSIONS_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: DROP_VOICINGS_EXERCISE.id,
          exercise: DROP_VOICINGS_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-10-ear-training',
            title: 'Treino Auditivo: Tensões Limpas vs. Alteradas',
            subtitle:
              'Diferencie pelo ouvido um acorde com 9ª maior (Maj9), Dominante doce (13), Dominante Alterado (7♭13) e Menor com 11ª (m11).',
            mode: 'chord-quality',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [43, 50],
            defaultPlayback: 'together',
            pool: [
              {
                id: 'maj9',
                label: 'Maior com 7M e 9ª (Maj9)',
                shortTag: '1 – 3M – 7M – 9',
                semitoneOffsets: [0, 4, 11, 14],
                explanation:
                  'A nona maior somada à 7ª maior gera um halo sonoro aberto e luminoso.'
              },
              {
                id: 'dom13',
                label: 'Dominante com 13ª (13)',
                shortTag: '1 – 3M – ♭7 – 13',
                semitoneOffsets: [0, 4, 10, 21],
                explanation:
                  'A sexta/décima terceira no agudo suaviza o trítono com doçura melódica.'
              },
              {
                id: 'dom-b13',
                label: 'Dominante Alterado (7♭13)',
                shortTag: '1 – 3M – ♭7 – ♭13',
                semitoneOffsets: [0, 4, 10, 20],
                explanation:
                  'A ♭13 no topo cria tensão aguda que pede resolução direta em acorde menor.'
              },
              {
                id: 'min11',
                label: 'Menor com 11ª (m11)',
                shortTag: '1 – ♭3 – ♭7 – 11',
                semitoneOffsets: [0, 3, 10, 17],
                explanation:
                  'A 4ª/11ª suspensa sobre o acorde menor produz textura aberta e moderna.'
              }
            ]
          }
        }
      ]
    },

    // =========================================================================
    // 10.2 (DEEP-DIVE) — HARMONIA NÃO-TERCIAL
    // =========================================================================
    {
      id: 'vol-10-nao-tercial',
      volumeId: 'vol-10',
      code: '10.2',
      kind: 'deep-dive',
      title: 'Harmonia Não-Tercial: Acordes Quartais, Híbridos e Clusters',
      subtitle:
        'Abandone o empilhamento tradicional de terças para criar texturas abertas, etéreas e orquestrais com cordas soltas.',
      estimatedStudyDays: '4 a 5 dias',
      categories: ['harmonia', 'braco'],
      whyItMatters:
        'Todo acorde construído em terças carrega um rótulo claro de "maior" ou "menor" que às vezes soa rígido demais para texturas modais, ambient, rock progressivo ou trilhas sonoras. Acordes quartais, híbridos (slash chords) e clusters aproveitam a própria afinação em quartas do violão para criar paisagens modernas.',
      whenToUse: [
        {
          context: 'Acompanhar improvisos modais sem "amarrar" o solista',
          example:
            'Voicings quartais (como Em11 na casa 7) evitam expor terças óbvias e deixam espaço para linhas melódicas livres.'
        },
        {
          context: 'Criar introduções cinematográficas com cordas soltas',
          example:
            'Slash chords como D/E e clusters com cordas adjacentes produzem efeito de harpa acústica.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '10.2.1 Quartas, tríades sobre baixos externos e clusters',
          paragraphs: [
            'Por que todo acorde em terças às vezes parece previsível demais para música modal ou contemporânea? Porque a terça já define logo no primeiro instante se o acorde é "alegre" ou "triste". A {{term:harmonia-quartal}} resolve isso empilhando intervalos de **4ª justa** (`E–A–D–G`), uma geometria que cai como luva no braço porque o violão já nasce afinado em quartas. O resultado é uma sonoridade aberta, espaçosa e ambígua — imortalizada por Bill Evans e McCoy Tyner no jazz modal e amplamente explorada no fusion.',
            'Outras duas ferramentas ampliam essa paleta não-tercial no violão: os {{term:slash-chord|acordes híbridos (slash chords)}} como `D/E` ou `F/G` — que sobrepõem uma tríade simples nas agudas a um baixo independente, criando uma síntese instantânea de {{term:acorde-suspenso|acordes suspensos}} e extensões sem poluir a cifra — e o {{term:cluster}}, que aproxima propositalmente duas notas a apenas 1 semitom ou 1 tom de distância entre uma corda presa e uma corda solta vizinha (como `F♯` na 4ª corda contra `G` solto na 3ª), produzindo um efeito cintilante de harpa.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Acordes Quartais, Híbridos e Clusters',
          chords: NON_TERTIAL_CHORDS
        },
        {
          type: 'progression',
          title: 'Laboratório • Textura Moderna com Quartas e Cordas Soltas',
          progressions: QUARTAL_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: QUARTAL_HYBRID_EXERCISE.id,
          exercise: QUARTAL_HYBRID_EXERCISE
        }
      ]
    },

    // =========================================================================
    // 10.3 (DEEP-DIVE) — RITMO AVANÇADO
    // =========================================================================
    {
      id: 'vol-10-ritmo-avancado',
      volumeId: 'vol-10',
      code: '10.3',
      kind: 'deep-dive',
      title: 'Ritmo Avançado: Compassos Compostos, Ímpares e Polirritmia',
      subtitle:
        'Domine métricas de 6/8, 12/8, 5/4 e 7/8, desbloqueie a hemiola e treine independência rítmica no metrônomo de estúdio.',
      estimatedStudyDays: '5 a 7 dias',
      categories: ['ritmo', 'tecnica'],
      whyItMatters:
        'Quem só pratica em 4/4 trava instantaneamente quando ouve uma balada blues em 12/8, um tema folclórico em 6/8 ou um riff progressivo em 7/8. Entender que toda métrica assimétrica nasce apenas da soma de grupos simples de 2 e 3 colcheias transforma ritmos intimidadores em padrões físicos confortáveis.',
      whenToUse: [
        {
          context: 'Blues lento, gospel e baladas de violão acústico',
          example:
            'Compassos compostos 6/8 e 12/8 dividem cada pulso principal em 3 colcheias (3+3 ou 3+3+3+3).'
        },
        {
          context: 'Rock progressivo, música balcânica e composições autorais',
          example:
            'Métricas ímpares como 5/4 (3+2) e 7/8 (2+2+3) criam balanço assimétrico hipnótico.'
        },
        {
          context: 'Viradas e ilusões métricas sem mudar o andamento',
          example:
            'A hemiola agrupa 6 colcheias como 2+2+2 dentro de um compasso 6/8.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '10.3.1 Aritmética de 2 e 3: Compostos, Ímpares e Polirritmia',
          paragraphs: [
            'Ao ouvir um blues lento em **12/8**, um tema folclórico em **6/8** ou um riff de rock progressivo em **7/8**, o erro mais comum é tentar contar mentalmente números altos muito depressa. Na verdade, toda métrica complexa se reduz à combinação de apenas duas células orgânicas: passos binários (2 colcheias) e passos ternários (3 colcheias). Em compassos compostos como `6/8` (`3+3`) e `12/8` (`3+3+3+3`), cada pulso amplo balança em ondas de três; já no {{term:compasso-impar}}, somamos blocos assimétricos — como **5/4 (`3+2`)** ou **7/8 (`2+2+3`)** —, onde a alternância de passos curtos e longos cria impulso contínuo.',
            'Dentro dessas grades nascem dois recursos de alto impacto no violão solo: a {{term:hemiola}}, que mantém as seis colcheias constantes enquanto troca a acentuação interna de `3+3` para `2+2+2` (criando uma ilusão momentânea de 3/4 dentro do 6/8 muito usada no flamenco e no barroco), e a {{term:polirritmia}}, onde o polegar nos bordões sustenta uma divisão binária regular enquanto os dedos agudos articulam tercinas (`3 contra 2`). Experimente alternar essas fórmulas no metrônomo abaixo para sentir a mudança física de gravidade entre elas.'
          ]
        },
        {
          type: 'metronome',
          title: 'Laboratório • Metrônomo Avançado (12/8, 5/4 e 7/8)',
          defaultBpm: 112,
          timeSignature: {
            presetKey: '7/8',
            numerator: 7,
            denominator: 8,
            accents: [2, 0, 1, 0, 1, 0, 0],
            label: '7/8 (Prog)',
            groupHint: '2 + 2 + 3'
          }
        },
        {
          type: 'exercise',
          exerciseId: HEMIOLA_POLYRHYTHM_EXERCISE.id,
          exercise: HEMIOLA_POLYRHYTHM_EXERCISE
        },
        {
          type: 'linked-dossier-challenge',
          dossierId: 'rock-progressivo',
          title: 'Aplique 7/8 em um Riff Real de Rock Progressivo',
          description:
            'No Dossiê de Rock Progressivo há um exercício dedicado de arpejo assimétrico em 7/8 (2+2+3) sobre Em9.',
          ctaLabel: 'Praticar no Dossiê Prog'
        }
      ]
    },

    // =========================================================================
    // 10.4 (DEEP-DIVE) — CONTRAPONTO, FORMA E CHORD MELODY
    // =========================================================================
    {
      id: 'vol-10-contraponto-chord-melody',
      volumeId: 'vol-10',
      code: '10.4',
      kind: 'deep-dive',
      title: 'Contraponto, Forma Musical e Fundamentos de Chord Melody',
      subtitle:
        'Una linha de baixo, melodia cantada no agudo, leitura básica em pauta e arquitetura formal para arranjar peças inteiras em violão solo.',
      estimatedStudyDays: '6 a 8 dias',
      categories: ['harmonia', 'tecnica', 'braco'],
      whyItMatters:
        'Tocar violão solo vai muito além de dedilhar cifras enquanto alguém canta: significa fazer o instrumento sustentar a melodia, o baixo e a harmonia simultaneamente, com senso de forma e direção. Sem noções de contraponto e forma musical, um arranjo solo rapidamente soa como uma colagem desconexa de acordes.',
      whenToUse: [
        {
          context: 'Arranjar uma música completa para violão solo (Chord Melody)',
          example:
            'Posicione a melodia sempre na nota mais aguda do acorde e construa o baixo em movimento contrário.'
        },
        {
          context: 'Ler partituras em Clave de Sol combinadas com tablatura',
          example:
            'Na leitura violonística, a pauta revela ritmo exato e condução das duas vozes (hastes para cima = melodia; hastes para baixo = polegar).'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '10.4.1 Movimento das vozes, Forma AABA e leitura em duas camadas',
          paragraphs: [
            'Tocar violão solo vai muito além de acompanhar uma melodia cantada: é assumir simultaneamente o papel do baixista, do pianista e do cantor com dez dedos. No {{term:contraponto}} violonístico, a independência nasce da direção relativa entre os bordões (polegar) e a voz aguda (dedos `I-M-A`). Quando ambas caminham na mesma direção (**movimento paralelo**), o bloco ganha força; quando o baixo ou o agudo permanece parado como pedal enquanto a outra voz se move (**movimento oblíquo**), nasce expectativa; e quando o baixo desce enquanto a melodia sobe (**movimento contrário**), as duas vozes se separam com clareza cristalina.',
            'Para transformar qualquer canção em um arranjo completo de {{term:chord-melody}}, comece sempre identificando a arquitetura macroscópica da peça — como a clássica {{term:forma-aaba|Forma AABA}} (exposição do tema, repetição, ponte contrastante em B e retorno a A) — e aprenda a ler a **Clave de Sol** em paralelo à tablatura observando duas camadas no mesmo pentagrama: notas com **hastes para cima** pertencem à melodia cantada nos dedos agudos, enquanto notas com **hastes para baixo** desenham o caminho autônomo do polegar.'
          ]
        },
        {
          type: 'progression',
          title: 'Laboratório • Contraponto em Movimento Contrário no Violão',
          progressions: CHORD_MELODY_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: CONTRAPUNTO_EXERCISE.id,
          exercise: CONTRAPUNTO_EXERCISE
        }
      ]
    }
  ]
};
