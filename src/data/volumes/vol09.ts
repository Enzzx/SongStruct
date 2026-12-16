import type {
  ChordDiagramData,
  CrossReferenceExercise,
  ProgressionData,
  Volume
} from '../../types/curriculum';

const CHROMATIC_CHORDS: ChordDiagramData[] = [
  {
    id: 'e7-sec-dom',
    name: 'E7 (V/vi)',
    fullName: 'Dominante Secundário preparando Am em Dó Maior',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '2', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 0, role: '♭7', noteLabel: 'D' },
      { string: 3, fret: 1, finger: '1', role: '3M', noteLabel: 'G♯' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 50, 56, 59, 64],
    description:
      'A nota G♯ (3ª corda, casa 1) é cromática em Dó Maior e puxa magneticamente para a tônica Lá (Am).'
  },
  {
    id: 'db7-subv7',
    name: 'D♭7 (SubV7)',
    fullName: 'Substituto Trítono de G7 resolvendo em Cmaj7',
    rootNote: 'D♭',
    startFret: 3,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 4, finger: '2', role: 'T', noteLabel: 'D♭' },
      { string: 4, fret: 3, finger: '1', role: '3M', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '3', role: '♭7', noteLabel: 'B' },
      { string: 2, fret: 'x' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [49, 53, 59],
    description:
      'Compartilha exatamente o mesmo trítono (F e B) de G7, criando baixo cromático descendente D → D♭ → C.'
  },
  {
    id: 'c-borrowed-e',
    name: 'C (♭VI)',
    fullName: 'Empréstimo Modal em Mi Maior (importado de Em)',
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
      'Em Mi Maior, Cmaj7 entrega peso épico imediato ao lado de D e E.'
  }
];

const CHROMATIC_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'sec-dom-and-subv7',
    name: 'Dominante Secundário + Substituto Trítono',
    subtitle: 'Cmaj7 → E7 (V/vi) → Am7 → Dm7 → D♭7 (SubV7) → Cmaj7',
    bpm: 78,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'E7 cria tensão extra antes de Am7 (V/vi); no retorno, D♭7 substitui G7 produzindo uma descida cromática sedosa nos graves (Dm7 → D♭7 → Cmaj7).',
    chords: [
      {
        label: 'Cmaj7',
        functionLabel: 'Imaj7 (Tônica)',
        description: 'Casa inicial em Dó Maior.',
        midiNotes: [48, 52, 55, 59, 64],
        beats: 4
      },
      {
        label: 'E7',
        functionLabel: 'V7/vi (Dom. Secundário)',
        description: 'G♯ puxa para Am7.',
        midiNotes: [40, 47, 50, 56, 59, 64],
        beats: 4
      },
      {
        label: 'Am7',
        functionLabel: 'vi7 (Alvo)',
        description: 'Resolução emotiva da tonicização.',
        midiNotes: [45, 52, 55, 60, 64],
        beats: 4
      },
      {
        label: 'D♭7',
        functionLabel: 'SubV7 (♭II7)',
        description: 'Baixo a 1 semitom acima de Cmaj7.',
        midiNotes: [49, 53, 59],
        beats: 4
      }
    ]
  },
  {
    id: 'modal-borrowing-epic',
    name: 'Empréstimo Modal Épico (I → ♭VII → ♭VI → V7)',
    subtitle: 'E → D → C → B7',
    bpm: 84,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Quando uma sequência maior comum soa previsível demais, importar ♭VII (D) e ♭VI (C) do modo menor paralelo dá peso dramático e grandioso sem abandonar a tônica Mi.',
    chords: [
      {
        label: 'E',
        functionLabel: 'I (Tônica Maior)',
        description: 'Base luminosa.',
        midiNotes: [40, 47, 52, 56, 59, 64],
        beats: 4
      },
      {
        label: 'D',
        functionLabel: '♭VII (Empréstimo)',
        description: 'Importado de Mi menor.',
        midiNotes: [50, 57, 62, 66],
        beats: 4
      },
      {
        label: 'C',
        functionLabel: '♭VI (Empréstimo)',
        description: 'Peso dramático cinematográfico.',
        midiNotes: [48, 52, 55, 60, 64],
        beats: 4
      },
      {
        label: 'B7',
        functionLabel: 'V7 (Retorno)',
        description: 'Devolve tensão para o I.',
        midiNotes: [47, 51, 57, 59, 66],
        beats: 4
      }
    ]
  }
];

const CHROMATIC_REHARMONIZATION_EXERCISE: CrossReferenceExercise = {
  id: 'vol09-ex-reharm-chromatic',
  title: 'Rearmonização Cromática: Baixo Descendente com SubV7 e iv',
  description:
    'Compare tocar `C → G7 → C` comum contra `Cmaj7 → E7 → Am7 → Fm6 → Dm7 → D♭7 → Cmaj7`, usando {{term:dominante-secundario}}, {{term:emprestimo-modal}} (`iv`) e {{term:subv7}}.',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-09-core'],
  bpmRange: [64, 88],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Cmaj7     E7        Am7       Fm6       Dm7       D♭7       Cmaj7',
    'G|--4---------1---------5---------1---------5---------4---------4----|',
    'D|--2---------0---------5---------3---------3---------3---------2----|',
    'A|--3---------2---------0-------------------5---------4---------3----|',
    'E|------------0-------------------1----------------------------------|'
  ],
  practiceChecklist: [
    'Observe a nota Fá (4ª corda, casa 3) que aparece em Fm6, Dm7 e D♭7 servindo como fio condutor.',
    'Ouça a descida cromática final no baixo da 5ª corda: D (casa 5) → D♭ (casa 4) → C (casa 3).',
    'Identifique em qual momento entra o acorde emprestado do modo menor paralelo (Fm6).'
  ]
};

export const VOLUME_09: Volume = {
  id: 'vol-09',
  number: 9,
  part: 3,
  partTitle: 'Parte III • Harmonia Expandida',
  title: 'Harmonia Cromática e Modulação',
  subtitle:
    'Vá além das 7 notas da tonalidade usando dominantes secundários, empréstimo modal, substituto trítono e modulações elegantes.',
  chapters: [
    {
      id: 'vol-09-core',
      volumeId: 'vol-09',
      code: '9.1',
      kind: 'core',
      title: 'Harmonia Cromática e Modulação',
      subtitle:
        'Sair do campo harmônico não é quebrar regras — é importar tensão direcionada de outras famílias quando os sete acordes diatônicos não bastam.',
      estimatedStudyDays: '7 a 9 dias',
      categories: ['harmonia', 'braco'],
      whyItMatters:
        'Ficar preso apenas aos 7 acordes do campo harmônico torna muitas composições e rearmonizações previsíveis depois de alguns compassos. Dominantes secundários, empréstimo modal e SubV7 permitem injetar surpresa, dramaticidade ou sofisticação cromática mantendo o ouvido completamente guiado.',
      whenToUse: [
        {
          context: 'Dar peso épico ou melancólico a uma música em tom maior',
          example:
            'O empréstimo modal traz acordes do modo menor paralelo (como ♭VI, ♭VII e iv menor) criando contraste imediato em refrões e pontes.'
        },
        {
          context: 'Valorizar a chegada em um acorde secundário (como vi ou ii)',
          example:
            'Inserir um dominante secundário (ex: E7 antes de Am ou A7 antes de Dm) cria expectativa magnética na transição.'
        },
        {
          context: 'Criar baixos cromáticos suaves no final de frases',
          example:
            'Trocar G7 por D♭7 (SubV7) transforma o salto de 5ª no baixo em um escorregão de apenas 1 casa até Cmaj7.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '9.1 Dominantes Secundários, Empréstimo Modal e SubV7',
          paragraphs: [
            'Se uma progressão vai direto de `C` para `Am`, ela soa limpa e correta, mas previsível. Ao inserir no meio o {{term:dominante-secundario}} `E7` (`V/vi`), você introduz a sensível cromática `G♯` (apenas 1 semitom abaixo de `A`), criando um ímã harmônico que valoriza a chegada em `Am` — exatamente a mesma lógica que pode preparar `Dm` via `A7` (`V/ii`) ou `G` via `D7` (`V/V`). E quando quiser uma condução de baixo ainda mais sedosa que o salto de 5ª do dominante, o {{term:subv7|Substituto Trítono (SubV7)}} troca `G7` por `D♭7` (6 semitons distante): ambos compartilham exatamente o mesmo trítono (`F` e `B`), mas `D♭7` escorrega apenas 1 casa no baixo (`Dm7 → D♭7 → Cmaj7`).',
            'Já o {{term:emprestimo-modal}} funciona como abrir a porta de um quarto vizinho para importar sombra ou drama sem mudar de casa: mantendo a mesma tônica (`E` ou `C`), trazemos acordes da tonalidade menor paralela — como `♭VI` (`C`), `♭VII` (`D`) e `iv` (`Am` ou `Fm`). É esse contraste entre o brilho maior e os graus emprestados que produz o peso épico dos Beatles, do Pink Floyd e do Rock Progressivo. Por fim, quando a peça precisa mudar definitivamente de região tonal, a {{term:modulacao|modulação}} por acorde pivô reinterpreta um acorde comum aos dois tons (ex: `Em` que é `iii` de C vira `ii` de D antes de `A7 → D`) para cruzar a fronteira sem sobressaltos.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Acordes Cromáticos Essenciais',
          chords: CHROMATIC_CHORDS
        },
        {
          type: 'progression',
          title: 'Laboratório Harmônico • Do Cromatismo Jazz ao Empréstimo Épico',
          progressions: CHROMATIC_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: CHROMATIC_REHARMONIZATION_EXERCISE.id,
          exercise: CHROMATIC_REHARMONIZATION_EXERCISE
        },
        {
          type: 'linked-dossier-challenge',
          dossierId: 'rock-progressivo',
          title: 'Veja Empréstimo Modal em Ação no Rock Progressivo',
          description:
            'No Dossiê de Rock Progressivo, analisamos como E → D → C → B7 e Em9 → D6/9 → Cmaj7 → B7 exploram ♭VI e ♭VII com cordas soltas.',
          ctaLabel: 'Abrir Dossiê Prog'
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-09-ear-training',
            title: 'Treino Auditivo: Cores da Harmonia Cromática',
            subtitle:
              'Reconheça pelo ouvido se o acorde inserido no contexto de Dó Maior é o subdominante menor emprestado (Fm), o ♭VI épico (A♭), o dominante secundário (E7) ou o SubV7 (D♭7).',
            mode: 'chord-quality',
            questionsPerRound: 5,
            allowRootRandomization: false,
            defaultPlayback: 'together',
            pool: [
              {
                id: 'borrowed-iv',
                label: 'Subdominante Menor Emprestado (iv — Fm)',
                shortTag: 'Nostalgia imediata em tom maior',
                midiNotes: [41, 48, 53, 56, 60],
                explanation:
                  'O iv menor (Fm em Dó Maior) rebaixa o A para A♭, trazendo melancolia clássica antes de voltar a C.'
              },
              {
                id: 'borrowed-bVI',
                label: 'Sexto Grau Abaixado (♭VI — A♭)',
                shortTag: 'Impacto épico / cinematográfico',
                midiNotes: [44, 51, 56, 60, 63],
                explanation:
                  'A♭ Maior (♭VI de Dó) abre uma cor brilhante e dramática importada de Dó menor.'
              },
              {
                id: 'sec-dom-V-vi',
                label: 'Dominante Secundário (V/vi — E7)',
                shortTag: 'Tensão cromática rumo a Am',
                midiNotes: [40, 47, 50, 56, 59, 64],
                explanation:
                  'A nota G♯ brilha dentro de E7 apontando diretamente para Lá menor.'
              },
              {
                id: 'sub-v7',
                label: 'Substituto Trítono (SubV7 — D♭7)',
                shortTag: 'Dominante a meio tom de C',
                midiNotes: [49, 53, 56, 59],
                explanation:
                  'D♭7 concentra o mesmo trítono de G7 com fundamental a apenas 1 semitom da tônica C.'
              }
            ]
          }
        }
      ]
    }
  ]
};
