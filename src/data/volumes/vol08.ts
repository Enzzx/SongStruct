import type {
  ChordDiagramData,
  CrossReferenceExercise,
  ProgressionData,
  Volume
} from '../../types/curriculum';

const MODAL_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'e-dorian-vamp',
    name: 'Vamp Dórico (i7 → IV7)',
    subtitle: 'Em7 → A7 (Mi Dórico)',
    bpm: 88,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'O acorde A7 contém a nota C♯ — exatamente a 6ª maior (♮6) característica de Mi Dórico, diferenciando imediatamente o vamp da escala menor natural (que teria Am com C natural).',
    chords: [
      {
        label: 'Em7',
        functionLabel: 'i7 (Centro Dórico)',
        description: 'Base menor aberta em Mi.',
        midiNotes: [40, 47, 52, 55, 59, 62],
        beats: 4
      },
      {
        label: 'A7',
        functionLabel: 'IV7 (Nota ♮6 = C♯)',
        description: 'Traz o brilho característico do Dórico.',
        midiNotes: [45, 52, 55, 61, 64],
        beats: 4
      },
      {
        label: 'Em9',
        functionLabel: 'i9 (Suspensão)',
        description: 'Retorno aéreo com F♯ na 9ª.',
        midiNotes: [40, 47, 54, 55, 59, 64],
        beats: 4
      },
      {
        label: 'D6/9',
        functionLabel: '♭VII (Apoio modal)',
        description: 'Mantém a fluidez sem usar dominante V7 tradicional.',
        midiNotes: [50, 57, 59, 64],
        beats: 4
      }
    ]
  },
  {
    id: 'c-lydian-vamp',
    name: 'Atmosfera Lídia (Imaj7 → II)',
    subtitle: 'Cmaj7 → D/C (Dó Lídio)',
    bpm: 78,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Manter Dó no baixo enquanto uma tríade de Ré Maior soa acima injeta a nota F♯ (♯4) sobre a tônica C, gerando a luminosidade espacial típica do modo Lídio.',
    chords: [
      {
        label: 'Cmaj7',
        functionLabel: 'Imaj7 (Centro Lídio)',
        description: 'Base maior contemplativa.',
        midiNotes: [48, 52, 55, 59, 64],
        beats: 4
      },
      {
        label: 'D/C',
        functionLabel: 'II sobre pedal (♯4 = F♯)',
        description: 'Introduz F♯ (♯11) mantendo C no baixo.',
        midiNotes: [48, 54, 57, 62],
        beats: 4
      }
    ]
  }
];

const MELODIC_MINOR_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'phrygian-dominant-cadence',
    name: 'Cadência Frígio Dominante & Lídio ♭7',
    subtitle: 'E7(♭9) → Fmaj7 → G7(♯11) → E7',
    bpm: 82,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Alternar E7 com Fmaj7 em drone explora o semitom ♭2 (F) + 3M (G♯) do Frígio Dominante; já G7(♯11) exemplifica a cor suspensa do Lídio ♭7.',
    chords: [
      {
        label: 'E7',
        functionLabel: 'V (Frígio Dominante)',
        description: 'Centro flamengo com 3M (G♯).',
        midiNotes: [40, 47, 52, 56, 59, 62],
        beats: 4
      },
      {
        label: 'F/E',
        functionLabel: '♭II sobre pedal E',
        description: 'Traz ♭2 (F) e ♭6 (C) mantendo o baixo Mi.',
        midiNotes: [40, 48, 53, 57, 64],
        beats: 4
      },
      {
        label: 'D7(♯11)',
        functionLabel: 'Lídio ♭7',
        description: 'Sonoridade fusion com ♯4 (G♯) + ♭7 (C).',
        midiNotes: [50, 54, 56, 60, 64],
        beats: 4
      },
      {
        label: 'G7alt',
        functionLabel: 'Escala Alterada',
        description: 'Tensões ♭9/♯5 preparando retorno dramático.',
        midiNotes: [43, 53, 56, 59, 63],
        beats: 4
      }
    ]
  }
];

const SYMMETRIC_CHORDS: ChordDiagramData[] = [
  {
    id: 'c-dim7-sym',
    name: 'C°7 (Simétrico)',
    fullName: 'Dó Diminuto (repete a cada 3 casas)',
    rootNote: 'C',
    startFret: 1,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '2', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 4, finger: '3', role: '♭3', noteLabel: 'E♭' },
      { string: 3, fret: 2, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 4, finger: '4', role: '♭5', noteLabel: 'G♭' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [48, 54, 57, 63],
    description:
      'Se você deslizar exatamente esse mesmo desenho 3 casas acima (casa 6, 9, 12), obtém exatamente as mesmas 4 notas invertidas!'
  },
  {
    id: 'g7-sharp5-wt',
    name: 'G7(♯5)',
    fullName: 'Sol Dominante Aumentado (Tons Inteiros)',
    rootNote: 'G',
    startFret: 2,
    positions: [
      { string: 6, fret: 3, finger: '1', role: 'T', noteLabel: 'G' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 3, finger: '2', role: '♭7', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '3', role: '3M', noteLabel: 'B' },
      { string: 2, fret: 4, finger: '4', role: '9', noteLabel: 'D♯' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [43, 53, 59, 63],
    description:
      'Todas as vozes deste acorde pertencem à escala de Tons Inteiros de Sol (G–A–B–C♯–D♯–F).'
  }
];

const MODAL_DRONE_EXERCISE: CrossReferenceExercise = {
  id: 'vol08-ex-modal-dorian',
  title: 'Improvisação Modal em Mi Dórico sobre Corda 6 em Drone',
  description:
    'Deixe a 6ª corda solta (E2) soar como {{term:drone}} e toque a escala de {{term:modo-dorico|Mi Dórico}} na 1ª e 2ª cordas enfatizando a nota característica C♯ (casa 2 da 2ª corda / casa 9 da 1ª).',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-08-core'],
  bpmRange: [68, 96],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Mi Dórico sobre E2 solto (destaque para C♯ = ♮6)',
    'e|------------------0-2-3-5-7-9-10-12-|',
    'B|----------0-2-3-5-------------------|',
    'G|------0-2---------------------------|',
    'D|--2-4-------------------------------|',
    'A|------------------------------------|',
    'E|--0---------------------------------|'
  ],
  practiceChecklist: [
    'Compare tocar B–C♯–D (Dórico) contra B–C–D (Eólio) sobre o mesmo E2 grave.',
    'Sustente a nota C♯ por 2 tempos para treinar seu ouvido a sentir o sabor dórico.',
    'Crie frases curtas de 4 notas deixando espaço para o bordão respirar.'
  ]
};

const SYMMETRIC_SLIDE_EXERCISE: CrossReferenceExercise = {
  id: 'vol08-ex-dim-slide',
  title: 'Translação Simétrica de C°7 de 3 em 3 Casas',
  description:
    'Toque o acorde C°7 na casa 3 e deslize o mesmo formato de 3 em 3 casas (3 → 6 → 9 → 12) observando como a {{term:escala-diminuta}} acompanha perfeitamente o movimento.',
  difficulty: 'avancado',
  linkedChapterIds: ['vol-08-simetricas'],
  bpmRange: [64, 92],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    C°7 (casa 3)   E♭°7 (casa 6)   G♭°7 (casa 9)   A°7 (casa 12)',
    'B|--4--------------7---------------10--------------13-----------|',
    'G|--2--------------5---------------8---------------11-----------|',
    'D|--4--------------7---------------10--------------13-----------|',
    'A|--3--------------6---------------9---------------12-----------|'
  ],
  practiceChecklist: [
    'Mantenha os quatro dedos moldados no formato ao deslizar entre as casas 3, 6, 9 e 12.',
    'Toque uma frase de 4 notas na casa 3 da escala diminuta e repita exatamente a mesma digitação na casa 6.'
  ]
};

export const VOLUME_08: Volume = {
  id: 'vol-08',
  number: 8,
  part: 3,
  partTitle: 'Parte III • Harmonia Expandida',
  title: 'Modos Gregos e Escalas Expandidas',
  subtitle:
    'Descubra como pequenas alterações de 1 nota transformam uma escala simples em paisagens cinematográficas, flamencas, jazzísticas e simétricas.',
  chapters: [
    {
      id: 'vol-08-core',
      volumeId: 'vol-08',
      code: '8.1',
      kind: 'core',
      title: 'Modos Gregos na Prática',
      subtitle:
        'Esqueça o mito de que modos são "começar a escala de Dó por outra nota": cada modo é uma cor emocional própria definida por uma única nota característica.',
      estimatedStudyDays: '6 a 9 dias',
      categories: ['harmonia', 'braco'],
      whyItMatters:
        'Aprender modos decorando sete nomes gregos ligados a Dó Maior não ajuda a compor nem a improvisar, porque na prática o seu ouvido julga as notas em relação à tônica que está soando no baixo. Pensar cada modo por sua nota característica (como o ♯4 do Lídio ou o ♮6 do Dórico) permite invocar exatamente a atmosfera sonora que a música pede.',
      whenToUse: [
        {
          context: 'Improvisar e criar riffs sobre vamps de 1 ou 2 acordes',
          example:
            'Em um groove longo de Em7 → A7 (como Pink Floyd ou Santana), o Modo Dórico encaixa exatamente na cor da harmonia.'
        },
        {
          context: 'Dar cor espacial, nordestina ou espanhola a composições',
          example:
            'Use Lídio (♯4) para paisagens etéreas, Mixolídio (♭7) para baião/rock clássico e Frígio (♭2) para tensão flamenca.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '8.1 O segredo da nota característica',
          paragraphs: [
            'Se você tocar as notas de Dó Maior sobre um acorde parado de C, ouvirá o modo **Jônio** (luminoso e estável). Se tocar exatamente as mesmas teclas brancas sobre um baixo contínuo em Ré, porém, o ponto de gravidade muda e o ouvido passa a julgar cada intervalo em relação ao Ré: nasce o {{term:modo-grego|modo}} **Dórico**. Em vez de perder tempo calculando "qual é o relativo de quem" durante uma música, o método intuitivo é comparar todos os {{term:modo-grego|Modos Gregos}} contra a escala Maior ou Menor da mesma tônica — como trocar o filtro de iluminação sobre o mesmo acorde.',
            'Seis modos governam a prática violonística (enquanto o sétimo, **Lócrio**, traz `♭2` e `♭5` atuando sobre acordes meio-diminutos): nos modos com terça maior, o **Jônio** é o padrão neutro, o {{term:modo-lidio|Lídio}} eleva a 4ª (`♯4`, criando flutuação espacial) e o {{term:modo-mixolidio|Mixolídio}} rebaixa a 7ª (`♭7`, entregando o balanço do rock clássico e do baião). Nos modos menores, o **Eólio** é a menor natural, o {{term:modo-dorico|Dórico}} eleva a 6ª (`♮6`, som sofisticado de Pink Floyd e Santana) e o {{term:modo-frigio|Frígio}} rebaixa a 2ª (`♭2`, tensão espanhola e metal). Ouça o mapa de Mi Dórico abaixo mantendo a 6ª corda solta como referência.'
          ]
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            rootNote: 'E',
            customPresetLabel: 'Mi Dórico (E–F♯–G–A–B–C♯–D)',
            highlightNotes: ['E', 'F#', 'G', 'A', 'B', 'C#', 'D'],
            showIntervals: true,
            title: 'Braço Interativo • Mi Dórico (Destaque para a 6M = C♯)'
          }
        },
        {
          type: 'progression',
          title: 'Laboratório Modal • Vamps Dórico e Lídio',
          progressions: MODAL_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: MODAL_DRONE_EXERCISE.id,
          exercise: MODAL_DRONE_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-08-ear-training',
            title: 'Treino Auditivo: A Cor dos Modos Gregos',
            subtitle:
              'Ouça a escala a partir da mesma tônica e identifique o modo pela sua nota característica: Lídio (♯4), Mixolídio (♭7), Dórico (♮6) ou Frígio (♭2).',
            mode: 'scale-mode',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [40, 48],
            pool: [
              {
                id: 'lydian',
                label: 'Modo Lídio (♯4)',
                shortTag: 'Maior com 4ª aumentada',
                semitoneOffsets: [0, 2, 4, 6, 7, 9, 11, 12],
                explanation:
                  'A quarta elevada (♯4) tira o peso gravitacional e cria brilho espacial e luminoso.'
              },
              {
                id: 'mixolydian',
                label: 'Modo Mixolídio (♭7)',
                shortTag: 'Maior com 7ª menor',
                semitoneOffsets: [0, 2, 4, 5, 7, 9, 10, 12],
                explanation:
                  'A presença da 3ª maior com a ♭7 dá o som clássico de rock, funk e baião.'
              },
              {
                id: 'dorian',
                label: 'Modo Dórico (♮6)',
                shortTag: 'Menor com 6ª maior',
                semitoneOffsets: [0, 2, 3, 5, 7, 9, 10, 12],
                explanation:
                  'Começa menor (♭3), mas a 6ª maior limpa a melancolia pesada deixando o som moderno e fluido.'
              },
              {
                id: 'phrygian',
                label: 'Modo Frígio (♭2)',
                shortTag: 'Menor com 2ª menor',
                semitoneOffsets: [0, 1, 3, 5, 7, 8, 10, 12],
                explanation:
                  'O semitom logo na segunda nota (♭2) imprime imediatamente tensão espanhola e dramática.'
              }
            ]
          }
        }
      ]
    },

    // =========================================================================
    // 8.2 — DEEP-DIVE: MODOS DA MENOR HARMÔNICA E MELÓDICA
    // =========================================================================
    {
      id: 'vol-08-modos-menores',
      volumeId: 'vol-08',
      code: '8.2',
      kind: 'deep-dive',
      title: 'Modos da Menor Harmônica e Menor Melódica',
      subtitle:
        'As três escalas derivadas mais usadas na música moderna para soar flamenco, fusion ou jazz alterado sobre acordes dominantes.',
      estimatedStudyDays: '5 a 7 dias',
      categories: ['harmonia', 'braco'],
      whyItMatters:
        'Quando um acorde dominante aparece fora de casa — como um V7 indo para tom menor, um SubV7 ou um acorde alterado 7(♯9, ♭13) —, a escala maior comum e os modos gregos tradicionais chocam contra a harmonia. Os modos da Menor Harmônica e da Menor Melódica resolvem exatamente esses cenários com tensão precisa.',
      whenToUse: [
        {
          context: 'Solar sobre V7 que resolve em acorde menor (ex: E7 → Am)',
          example:
            'Use o Frígio Dominante (V da menor harmônica): une a 3ª maior de E7 com a ♭9 (F) e ♭13 (C) que pertencem a Lá menor.'
        },
        {
          context: 'Acordes dominantes sem função de resolução (IV7, ♭VII7, SubV7)',
          example:
            'O Lídio ♭7 evita o choque entre 4ª justa e 3ª maior, dando leveza fusion e sofisticada.'
        },
        {
          context: 'Dominantes fortemente alterados em jazz e MPB (G7alt → Cmaj7)',
          example:
            'A Escala Alterada (Superlócrio) coloca todas as tensões (♭9, ♯9, ♯11, ♭13) exatamente a 1 semitom das notas de chegada.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '8.2.1 Frígio Dominante, Lídio ♭7 e Escala Alterada',
          paragraphs: [
            'Partindo da {{term:menor-harmonica}}, seu 5º modo resolve um dilema clássico do violão: quando você está em Lá menor e aparece o acorde dominante `E7`, a escala menor natural falha porque tem `G` natural em vez de `G♯`. Ao começar Lá menor harmônica a partir de Mi (`E–F–G♯–A–B–C–D`), nasce o {{term:frigio-dominante}} (`1–♭2–3–4–5–♭6–♭7`), unindo a dramaticidade flamenca da `♭2` (`F`) com a força de resolução da 3ª maior (`G♯`).',
            'Já da {{term:menor-melodica}} nascem duas cores indispensáveis no jazz, na MPB e no fusion. No 4º grau surge o {{term:lidio-b7|Lídio ♭7}} (`1–2–3–♯4–5–6–♭7`), perfeito para acordes dominantes que não querem resolver (`7♯11`, `SubV7` ou `IV7`), porque substitui a 4ª justa chocante pela `♯4` luminosa. E no 7º grau aparece a {{term:escala-alterada|Escala Alterada (Superlócrio)}} (`1–♭9–♯9–3–♭5–♯5–♭7`), que você acha instantaneamente tocando a menor melódica **1 semitom acima da tônica do dominante** (ex: `A♭` menor melódica sobre `G7alt`), cercando a 3ª e a ♭7 de tensões a 1 casa das notas de chegada.'
          ]
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            rootNote: 'E',
            customPresetLabel: 'Mi Frígio Dominante (E–F–G♯–A–B–C–D)',
            highlightNotes: ['E', 'F', 'G#', 'A', 'B', 'C', 'D'],
            showIntervals: true,
            title: 'Braço Interativo • Mi Frígio Dominante (V da Menor Harmônica)'
          }
        },
        {
          type: 'progression',
          title: 'Laboratório • Contextos Reais de Frígio Dominante, Lídio ♭7 e Alterada',
          progressions: MELODIC_MINOR_PROGRESSIONS
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-08-modos-menores-ear',
            title: 'Treino Auditivo: Modos Derivados sobre Dominantes',
            subtitle:
              'Identifique pelo ouvido a cor do Frígio Dominante, Lídio ♭7 e Escala Alterada.',
            mode: 'scale-mode',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [40, 47],
            pool: [
              {
                id: 'phrygian-dom',
                label: 'Frígio Dominante',
                shortTag: '1–♭2–3–4–5–♭6–♭7',
                semitoneOffsets: [0, 1, 4, 5, 7, 8, 10, 12],
                explanation:
                  'O salto dramático de 3 semitons entre ♭2 e 3M marca o caráter espanhol/oriental.'
              },
              {
                id: 'lydian-b7',
                label: 'Lídio ♭7',
                shortTag: '1–2–3–♯4–5–6–♭7',
                semitoneOffsets: [0, 2, 4, 6, 7, 9, 10, 12],
                explanation:
                  'Luminosa na metade inicial (como o Lídio) e descontraída no topo pela presença da ♭7.'
              },
              {
                id: 'altered',
                label: 'Escala Alterada (Superlócrio)',
                shortTag: '1–♭9–♯9–3–♭5–♯5–♭7',
                semitoneOffsets: [0, 1, 3, 4, 6, 8, 10, 12],
                explanation:
                  'Concentra semitons em sequência na base e tons inteiros acima, criando tensão máxima.'
              }
            ]
          }
        }
      ]
    },

    // =========================================================================
    // 8.3 — DEEP-DIVE: ESCALAS SIMÉTRICAS
    // =========================================================================
    {
      id: 'vol-08-simetricas',
      volumeId: 'vol-08',
      code: '8.3',
      kind: 'deep-dive',
      title: 'Escalas Simétricas: Diminuta e Tons Inteiros',
      subtitle:
        'Explore padrões geométricos que dividem a oitava em partes idênticas e deslizam sem mudar de desenho pelo braço inteiro.',
      estimatedStudyDays: '3 a 5 dias',
      categories: ['harmonia', 'braco'],
      whyItMatters:
        'Ao contrário das escalas diatônicas, cujo desenho muda completamente a cada região do braço, escalas simétricas repetem exatamente a mesma geometria a cada 2 ou 3 casas. Isso oferece padrões velozes e elegantes para atravessar acordes diminutos de passagem e dominantes tensos.',
      whenToUse: [
        {
          context: 'Acordes diminutos de passagem (ex: C → C♯°7 → Dm7)',
          example:
            'A Escala Diminuta Tom–Semitom preenche perfeitamente todas as notas e tensões do acorde diminuto.'
        },
        {
          context: 'Dominantes com ♭9/13 ou ♯5 em jazz e rock progressivo',
          example:
            'A Diminuta Semitom–Tom brilha sobre X7(♭9, 13), enquanto Tons Inteiros gera flutuação onírica sobre X7(♯5).'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '8.3.1 Por que existem apenas 3 diminutas e 2 tons inteiros',
          paragraphs: [
            'Diferente das escalas de sete notas, cujo formato no braço muda completamente entre uma região e outra, a {{term:escala-diminuta}} constrói uma engrenagem geométrica simétrica: alterna estritamente **Tom e Semitom** (ou Semitom–Tom) gerando 8 notas que dividem as 12 casas em quatro fatias idênticas de 3 semitons. Na prática do violão, qualquer frase ou arpejo que você montar na casa 2 pode ser copiado identicamente nas casas 5, 8 e 11 sem alterar uma única abertura de dedo — tornando passagens rápidas sobre acordes diminutos (`C°7 → Dm7`) e dominantes `7(♭9, 13)` surpreendentemente fáceis de mapear.',
            'No outro extremo simétrico está a {{term:tons-inteiros|Escala de Tons Inteiros}}: seis notas separadas apenas por passos de 2 casas (`T–T–T–T–T–T`). Como não há nenhum semitom nem 5ª justa para puxar o ouvido rumo a uma tônica óbvia, ela cria uma sensação de suspensão onírica e futurista sobre acordes dominantes aumentados (`G7♯5`) — e todo desenho se repete idêntico apenas deslizando 2 casas para frente ou para trás.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Acordes Simétricos (C°7 e G7♯5)',
          chords: SYMMETRIC_CHORDS
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            rootNote: 'C',
            customPresetLabel: 'Diminuta T–S em Dó (3 em 3 casas)',
            highlightNotes: ['C', 'D', 'D#', 'F', 'F#', 'G#', 'A', 'B'],
            showIntervals: false,
            title: 'Braço Interativo • Simetria da Escala Diminuta (Casas 3, 6, 9, 12)'
          }
        },
        {
          type: 'exercise',
          exerciseId: SYMMETRIC_SLIDE_EXERCISE.id,
          exercise: SYMMETRIC_SLIDE_EXERCISE
        }
      ]
    }
  ]
};
