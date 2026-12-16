import type {
  ChordDiagramData,
  CrossReferenceExercise,
  ProgressionData,
  Volume
} from '../../types/curriculum';

const TETRAD_CHORDS: ChordDiagramData[] = [
  {
    id: 'dm7-shell',
    name: 'Dm7',
    fullName: 'Ré Menor com Sétima (Shell / Drop 2)',
    rootNote: 'D',
    startFret: 5,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 5, finger: '1', role: 'T', noteLabel: 'D' },
      { string: 4, fret: 7, finger: '3', role: '5J', noteLabel: 'A' },
      { string: 3, fret: 5, finger: '1', role: '♭7', noteLabel: 'C' },
      { string: 2, fret: 6, finger: '2', role: '♭3', noteLabel: 'F' },
      { string: 1, fret: 5, finger: '1', role: '5J', noteLabel: 'A' }
    ],
    barres: [{ fret: 5, fromString: 5, toString: 1, finger: '1' }],
    midiNotes: [50, 57, 60, 65],
    description:
      'Tétrade menor (D–F–A–C). Repare como o dedo 2 (F) e a pestana na casa 5 já ficam próximos ao G7.'
  },
  {
    id: 'g7-shell-6',
    name: 'G7 (Shell)',
    fullName: 'Sol Dominante enxuto (6ª, 4ª e 3ª cordas)',
    rootNote: 'G',
    startFret: 2,
    positions: [
      { string: 6, fret: 3, finger: '2', role: 'T', noteLabel: 'G' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 3, finger: '3', role: '♭7', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '4', role: '3M', noteLabel: 'B' },
      { string: 2, fret: 'x' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [43, 53, 59],
    description:
      'Shell voicing puro (T–♭7–3M): omite a 5ª justa e mantém o trítono F–B evidente com apenas 3 dedos.'
  },
  {
    id: 'cmaj7-shell',
    name: 'Cmaj7 (Shell)',
    fullName: 'Dó com Sétima Maior (5ª, 4ª e 3ª cordas)',
    rootNote: 'C',
    startFret: 2,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '2', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '1', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 4, finger: '4', role: '7M', noteLabel: 'B' },
      { string: 2, fret: 'x' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [48, 52, 59],
    description:
      'Da saída de G7 para Cmaj7, a 7ª de G7 (F) desce apenas 1 casa para E, e a 3ª de G7 (B) permanece parada virando 7M!'
  },
  {
    id: 'bm7b5-open',
    name: 'Bm7♭5',
    fullName: 'Si Meio-Diminuto (viiø de C)',
    rootNote: 'B',
    startFret: 1,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 2, finger: '1', role: 'T', noteLabel: 'B' },
      { string: 4, fret: 3, finger: '3', role: '♭5', noteLabel: 'F' },
      { string: 3, fret: 2, finger: '2', role: '♭7', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '4', role: '♭3', noteLabel: 'D' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [47, 53, 57, 62],
    description:
      'Acorde meio-diminuto (1–♭3–♭5–♭7): preparação sofisticada antes de E7 em tonalidades menores.'
  }
];

const VOICE_LEADING_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'ii-v-i-shells',
    name: 'Encadeamento Econômico ii7 – V7 – Imaj7',
    subtitle: 'Dm7 → G7 → Cmaj7 (Shell Voicings)',
    bpm: 78,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Observe a condução de vozes: a ♭3 (F) de Dm7 fica parada como ♭7 de G7 e depois desce 1 semitom para 3M (E) de Cmaj7, enquanto a ♭7 (C) de Dm7 desce 1 semitom para B (3M de G7 e 7M de Cmaj7).',
    chords: [
      {
        label: 'Dm7',
        functionLabel: 'ii7 (Subdominante)',
        description: 'Vozes guia: F (♭3) e C (♭7).',
        midiNotes: [50, 53, 60],
        beats: 4
      },
      {
        label: 'G7',
        functionLabel: 'V7 (Dominante)',
        description: 'F permanece parada; C desce meio tom para B.',
        midiNotes: [43, 53, 59],
        beats: 4
      },
      {
        label: 'Cmaj7',
        functionLabel: 'Imaj7 (Tônica)',
        description: 'F desce meio tom para E; B permanece como 7M.',
        midiNotes: [48, 52, 59],
        beats: 4
      },
      {
        label: 'A7',
        functionLabel: 'V7/ii (Retorno)',
        description: 'G puxa de volta para Dm7 reiniciando o ciclo.',
        midiNotes: [45, 55, 61],
        beats: 4
      }
    ]
  }
];

const VOICE_LEADING_EXERCISE: CrossReferenceExercise = {
  id: 'vol07-ex-shell-voice-leading',
  title: 'ii–V–I Econômico com Baixo em Linha Melódica',
  description:
    'Encadeie Dm7 → G7 → Cmaj7 → C/E → Fmaj7 sem deslocar a mão mais que 1 casa na região da casa 2–5, usando {{term:shell-voicing|shell voicings}} e {{term:inversao|inversões}}.',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-07-core'],
  bpmRange: [64, 92],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Dm7       G7        Cmaj7     A7',
    'e|--------------------------------------|',
    'B|--------------------------------------|',
    'G|--5---------4---------4---------6-----|',
    'D|--3---------3---------2---------5-----|',
    'A|--5-----------------------------0-----|',
    'E|------------3---------3---------------|'
  ],
  practiceChecklist: [
    'Repare que a 4ª e a 3ª cordas sempre movem no máximo 1 casa entre Dm7, G7 e Cmaj7.',
    'Abafe as cordas não tocadas suavemente com a ponta dos dedos da mão esquerda.',
    'Experimente cantar a linha da 3ª corda (C → B → B → C♯) enquanto toca os acordes.'
  ]
};

export const VOLUME_07: Volume = {
  id: 'vol-07',
  number: 7,
  part: 3,
  partTitle: 'Parte III • Harmonia Expandida',
  title: 'Tétrades e Condução de Vozes',
  subtitle:
    'Abandone acordes pesados que saltam pelo braço inteiro: aprenda tétrades, inversões com baixo melódico e shell voicings elegantes.',
  chapters: [
    {
      id: 'vol-07-core',
      volumeId: 'vol-07',
      code: '7.1',
      kind: 'core',
      title: 'Tétrades e Condução de Vozes',
      subtitle:
        'A sétima acrescenta profundidade emocional e direção harmônica — e a condução de vozes faz acordes complexos deslizarem quase sem esforço.',
      estimatedStudyDays: '6 a 8 dias',
      categories: ['harmonia', 'braco', 'tecnica'],
      whyItMatters:
        'Quando um violonista começa a tocar MPB, jazz ou pop sofisticado, o primeiro instinto é montar pestanas gigantes para cada acorde com 7ª, gerando saltos bruscos e pausas entre trocas. Aprender tétrades enxutas (shell voicings) e inversões elimina saltos desnecessários e transforma o baixo em uma melodia contínua.',
      whenToUse: [
        {
          context: 'Acompanhar Bossa Nova, MPB e Jazz com clareza',
          example:
            'Trocar tríades secas por 7M, m7 e 7(13) em shell voicings evita graves embolados e deixa espaço para voz ou solo.'
        },
        {
          context: 'Criar linhas de baixo caminhantes entre acordes',
          example:
            'Inversões como C → G/B → Am → Am/G conectam o baixo passo a passo sem saltos.'
        },
        {
          context: 'Sustentar tensão de expectativa sem mudar a mão inteira',
          example:
            'Manter um baixo pedal (ex: nota A na 5ª corda solta) enquanto tétrades mudam nas cordas agudas gera unidade orquestral.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '7.1 Os quatro sabores fundamentais das tétrades',
          paragraphs: [
            'Quando adicionamos mais uma terça acima da quinta de qualquer tríade, nascem as {{term:tetrade|tétrades}} (`1–3–5–7`), e o violão imediatamente ganha profundidade de cinema, Bossa Nova e Jazz. Cada combinação de terça e sétima pinta uma atmosfera precisa: **Maj7 (`1–3–5–7M`)** soa ampla e contemplativa; **m7 (`1–♭3–5–♭7`)** traz calor aveludado; **7 Dominante (`1–3–5–♭7`)** aprisiona um {{term:tritono}} instável entre a 3ª maior e a 7ª menor pedindo resolução; e **m7♭5 (`1–♭3–♭5–♭7`)** atua como ponte tensa antes de dominantes em tons menores.',
            'O erro mais comum no violão ao enfrentar tétrades é tentar tocar todas as 6 cordas com pestanas pesadas: o excesso de notas repetidas embola os médios-graves e trava os dedos. A técnica profissional é enxugar pelo {{term:shell-voicing}}: manter apenas **Tônica, Terça e Sétima** (omitindo a 5ª justa, que não muda a cor funcional do acorde). Com apenas três dedos você ganha clareza de estúdio e espaço livre para adicionar extensões no **Volume 10**.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Tétrades Essenciais & Shell Voicings',
          chords: TETRAD_CHORDS
        },
        {
          type: 'prose',
          heading: '7.2 Condução de vozes, inversões e baixo pedal',
          paragraphs: [
            'Por que um acorde parece deslizar naturalmente para o próximo nas mãos de João Gilberto ou Tom Jobim enquanto parece dar saltos bruscos na mão de quem lê cifras cruas? A resposta é a {{term:conducao-de-vozes}}: tratar cada corda do violão como uma pequena linha melódica que busca o menor caminho possível. Notas compartilhadas permanecem paradas no mesmo traste, enquanto a 3ª e a 7ª caminham apenas 1 ou 2 semitons (`F → E` e `C → B` entre `Dm7 → G7 → Cmaj7`).',
            'Somando {{term:inversao|inversões}} (`C/E`, `G/B`) para desenhar baixos cantantes e o recurso do **baixo pedal** (sustentar uma mesma nota grave solta sob diferentes acordes agudos), você conecta progressões inteiras na mesma região do braço com suavidade absoluta — exatamente a base da linguagem que exploramos no **Dossiê de Bossa Nova & MPB**.'
          ]
        },
        {
          type: 'progression',
          title: 'Laboratório Harmônico • Condução Econômica em ii7–V7–Imaj7',
          progressions: VOICE_LEADING_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: VOICE_LEADING_EXERCISE.id,
          exercise: VOICE_LEADING_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-07-ear-training',
            title: 'Treino Auditivo: As 4 Qualidades de Tétrade',
            subtitle:
              'Diferencie pelo ouvido os quatro pilares da harmonia com sétima: Maj7, m7, Dominante (7) e Meio-Diminuto (m7♭5).',
            mode: 'chord-quality',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [45, 52],
            defaultPlayback: 'together',
            pool: [
              {
                id: 'tetrad-maj7',
                label: 'Maior com 7ª Maior (Maj7)',
                shortTag: '1 – 3M – 5J – 7M',
                semitoneOffsets: [0, 4, 7, 11],
                explanation:
                  'A 7ª maior (11 semitons) cria um brilho doce e cinematográfico típico de repouso sofisticado.'
              },
              {
                id: 'tetrad-m7',
                label: 'Menor com 7ª Menor (m7)',
                shortTag: '1 – ♭3 – 5J – ♭7',
                semitoneOffsets: [0, 3, 7, 10],
                explanation:
                  'A combinação de ♭3 e ♭7 produz sonoridade aveludada, sem atrito agudo.'
              },
              {
                id: 'tetrad-dom7',
                label: 'Dominante (7)',
                shortTag: '1 – 3M – 5J – ♭7',
                semitoneOffsets: [0, 4, 7, 10],
                explanation:
                  'O trítono interno entre a 3M (4) e a ♭7 (10) injeta tensão elétrica buscando resolução.'
              },
              {
                id: 'tetrad-m7b5',
                label: 'Meio-Diminuto (m7♭5)',
                shortTag: '1 – ♭3 – ♭5 – ♭7',
                semitoneOffsets: [0, 3, 6, 10],
                explanation:
                  'A quinta diminuta (♭5) somada à ♭3 e ♭7 dá caráter sombrio e suspenso muito usado em iiø de tons menores.'
              }
            ]
          }
        }
      ]
    }
  ]
};
