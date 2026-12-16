import type { CrossReferenceExercise, ProgressionData, Volume } from '../../types/curriculum';

const CLASSIC_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'pop-axis-g',
    name: 'O Ciclo Clássico Pop/Folk (I – V – vi – IV)',
    subtitle: 'G → D → Em → C (Sol Maior)',
    bpm: 86,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Parte da Tônica luminosa (G), cria expectativa no Dominante (D), resolve de forma emotiva na Tônica relativa menor (Em) e prepara o retorno pela Subdominante (C).',
    chords: [
      {
        label: 'G',
        functionLabel: 'I (Tônica)',
        description: 'Centro de repouso em Sol Maior.',
        midiNotes: [43, 47, 50, 55, 62, 67],
        beats: 4
      },
      {
        label: 'D',
        functionLabel: 'V (Dominante)',
        description: 'Tensão direcional usando a sensível F♯.',
        midiNotes: [50, 57, 62, 66],
        beats: 4
      },
      {
        label: 'Em',
        functionLabel: 'vi (Tônica Relativa)',
        description: 'Acolhimento menor compartilhando 2 notas com G.',
        midiNotes: [40, 47, 52, 55, 59, 64],
        beats: 4
      },
      {
        label: 'C',
        functionLabel: 'IV (Subdominante)',
        description: 'Abertura antes de reiniciar o ciclo em G.',
        midiNotes: [48, 52, 55, 60, 64],
        beats: 4
      }
    ]
  },
  {
    id: 'ii-v-i-c',
    name: 'A Cadência Perfeita Moderna (ii – V – I)',
    subtitle: 'Dm → G → C (Dó Maior)',
    bpm: 82,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Passa pela Subdominante suave (Dm), atinge a tensão máxima do Dominante (G) e desagua com gravidade total na Tônica (C). Base de 90% da MPB, jazz e pop.',
    chords: [
      {
        label: 'Dm',
        functionLabel: 'ii (Subdominante)',
        description: 'Prepara o movimento afastando-se da tônica.',
        midiNotes: [50, 57, 62, 65],
        beats: 4
      },
      {
        label: 'G',
        functionLabel: 'V (Dominante)',
        description: 'Nota B (sensível) pede resolução direta em C.',
        midiNotes: [43, 47, 50, 55, 59, 67],
        beats: 4
      },
      {
        label: 'C',
        functionLabel: 'I (Tônica)',
        description: 'Repouso conclusivo.',
        midiNotes: [48, 52, 55, 60, 64],
        beats: 4
      },
      {
        label: 'Am',
        functionLabel: 'vi (Extensão Tônica)',
        description: 'Prolonga a sensação de casa sem gerar tensão.',
        midiNotes: [45, 52, 57, 60, 64],
        beats: 4
      }
    ]
  }
];

const CAPO_TRANSPOSITION_EXERCISE: CrossReferenceExercise = {
  id: 'vol05-ex-capo-transpose',
  title: 'Transposição Real: I–V–vi–IV em Sol vs. Lá (Capotraste Casa 2)',
  description:
    'Toque a sequência G → D → Em → C em Sol Maior e depois posicione o capotraste na 2ª casa (ou use formas móveis) para soar em Lá Maior (`A → E → F♯m → D`) preservando exatamente as mesmas {{term:funcao-harmonica|funções harmônicas}}.',
  difficulty: 'iniciante',
  linkedChapterIds: ['vol-05-core', 'vol-04-core'],
  bpmRange: [70, 96],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    I (G)     V (D)     vi (Em)   IV (C)   | Com capo casa 2 -> soa A, E, F♯m, D',
    'e|--3---------2---------0---------0------|',
    'B|--3---------3---------0---------1------|',
    'G|--0---------2---------0---------0------|',
    'D|--0---------0---------2---------2------|',
    'A|--2-------------------2---------3------|',
    'E|--3-------------------0----------------|'
  ],
  practiceChecklist: [
    'Antes de tocar, nomeie em voz alta a função de cada acorde (Tônica, Dominante, Relativa, Subdominante).',
    'Se tiver um capotraste físico, coloque na casa 2 e toque os mesmos moldes percebendo como tudo sobe 1 tom.',
    'Experimente substituir C (IV) por Am (ii) na segunda volta e ouça a diferença sutil de Subdominante.'
  ]
};

export const VOLUME_05: Volume = {
  id: 'vol-05',
  number: 5,
  part: 2,
  partTitle: 'Parte II • Tonalidade e Mapa do Braço',
  title: 'Campo Harmônico e Funções',
  subtitle:
    'Descubra por que certos acordes parecem "combinar" naturalmente, tire músicas de ouvido por função e transponha com segurança.',
  chapters: [
    {
      id: 'vol-05-core',
      volumeId: 'vol-05',
      code: '5.1',
      kind: 'core',
      title: 'Campo Harmônico, Ciclo das Quintas e Funções',
      subtitle:
        'Em vez de decorar milhares de sequências de cifras, aprenda a família dos 7 acordes diatônicos e os três papéis gravitacionais que movem toda música tonal.',
      estimatedStudyDays: '6 a 8 dias',
      categories: ['harmonia', 'braco'],
      whyItMatters:
        'Quando você tira uma música de ouvido tentando adivinhar acorde por acorde entre dezenas de opções, o processo é lento e frustrante. Ao compreender o Campo Harmônico e as Funções, você reduz 90% das escolhas a apenas 7 acordes familiares — e passa a ouvir se o acorde seguinte é "casa" (Tônica), "afastamento" (Subdominante) ou "tensão de retorno" (Dominante).',
      whenToUse: [
        {
          context: 'Tirar músicas de ouvido ou tocar de improviso em roda',
          example:
            'Identificada a Tônica (I), você já sabe no Ciclo das Quintas quem são os vizinhos imediatos IV e V e a relativa menor vi.'
        },
        {
          context: 'Usar capotraste de forma estratégica (não como muleta)',
          example:
            'Para soar em Si♭ Maior mantendo a sonoridade ressonante das cordas abertas de Sol, basta colocar o capotraste na 3ª casa e pensar em I–IV–V de G.'
        },
        {
          context: 'Rearmonizar músicas substituindo acordes da mesma função',
          example:
            'Trocar IV por ii (C por Dm em Dó Maior) ou I por vi suaviza a progressão mantendo a coerência da melodia.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '5.1 Como a escala gera sua família de 7 acordes',
          paragraphs: [
            'Se você pegar cada uma das sete notas da {{term:escala-maior}} e empilhar notas de duas em duas usando exclusivamente notas pertencentes à própria escala (tônica, terça e quinta diatônicas), nasce o {{term:campo-harmonico}}: a família natural de sete acordes de uma tonalidade. O detalhe mais libertador é que a qualidade de cada grau é idêntica em todos os 12 tons maiores: **I (Maior), ii (menor), iii (menor), IV (Maior), V (Maior), vi (menor) e vii° (diminuto)**.',
            'Olhe para o {{term:ciclo-das-quintas}} abaixo e perceba como a geometria explica a harmonia: para qualquer tonalidade escolhida no topo (`I`), sua Subdominante (`IV`) está imediatamente uma casa à esquerda e sua Dominante (`V`) uma casa à direita — formando o trio maior `IV–I–V` presente em milhares de canções do folk, blues e pop. Logo abaixo no anel interno aparecem suas três relativas menores (`ii`, `vi`, `iii`). Clique em qualquer tom para enxergar essa rede e ouvir cada acorde no violão.'
          ]
        },
        {
          type: 'circle-of-fifths',
          preset: {
            title: 'Laboratório • Campo Harmônico Sincronizado ao Ciclo das Quintas',
            initialKeyId: 'C',
            showMinorRing: true,
            showHarmonicField: true
          }
        },
        {
          type: 'prose',
          heading: '5.2 As três funções harmônicas e o capotraste inteligente',
          paragraphs: [
            'Conhecer os sete acordes é apenas metade da história; o que guia seu ouvido ao tirar uma música é a {{term:funcao-harmonica|função harmônica}} que cada grau exerce no discurso. Os acordes de **Tônica (`I`, `vi`, `iii`)** entregam repouso e centro de gravidade; os de **Subdominante (`IV`, `ii`)** afastam a música de casa criando movimento sereno; e os de **Dominante (`V`, `vii°`)** concentram tensão — especialmente através da nota sensível (7º grau da escala) — exigindo retorno para a Tônica. Por dividirem as mesmas funções e notas-chave, acordes da mesma família podem se substituir (`IV ↔ ii` ou `I ↔ vi`) sem quebrar a melodia.',
            'Pensar por números romanos e funções torna a transposição instantânea: em vez de decorar "Sol–Ré–Mim–Dó", você memoriza `I – V – vi – IV` e reproduz a mesma estrutura em qualquer tom. E quando uma música está em `E♭` ou `B♭`, mas o arranjo pede o timbre brilhante das cordas soltas do **Volume 1**, o **capotraste** resolve o impasse com elegância: basta colocá-lo na 3ª casa e tocar os moldes abertos de `G` (`G–D–Em–C`), que soarão exatamente em `B♭`.'
          ]
        },
        {
          type: 'progression',
          title: 'Laboratório Harmônico • Progressões Clássicas por Função',
          progressions: CLASSIC_PROGRESSIONS
        },
        {
          type: 'exercise',
          exerciseId: CAPO_TRANSPOSITION_EXERCISE.id,
          exercise: CAPO_TRANSPOSITION_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-05-ear-training',
            title: 'Treino Auditivo: Reconhecendo Funções Harmônicas',
            subtitle:
              'Ouça o acorde no contexto e identifique seu papel funcional: Tônica Maior (I), Tônica Relativa Menor (vi), Subdominante (IV) ou Dominante com 7ª (V7).',
            mode: 'chord-quality',
            questionsPerRound: 5,
            allowRootRandomization: false,
            defaultPlayback: 'together',
            pool: [
              {
                id: 'fn-tonic-I',
                label: 'Tônica (I — C)',
                shortTag: 'Repouso luminoso',
                midiNotes: [48, 52, 55, 60, 64],
                explanation:
                  'O grau I (C em Dó Maior) transmite estabilidade completa e ausência de tensão direcional.'
              },
              {
                id: 'fn-relative-vi',
                label: 'Tônica Relativa (vi — Am)',
                shortTag: 'Repouso menor / melancólico',
                midiNotes: [45, 52, 57, 60, 64],
                explanation:
                  'O vi (Am) compartilha as notas C e E com a tônica C, oferecendo um pouso suave e introspectivo.'
              },
              {
                id: 'fn-subdominant-IV',
                label: 'Subdominante (IV — F)',
                shortTag: 'Abertura e afastamento',
                midiNotes: [41, 48, 53, 57, 60],
                explanation:
                  'O grau IV (F) abre o horizonte harmônico e cria impulso sereno para seguir adiante.'
              },
              {
                id: 'fn-dominant-V7',
                label: 'Dominante (V7 — G7)',
                shortTag: 'Tensão com trítono',
                midiNotes: [43, 47, 50, 53, 59, 67],
                explanation:
                  'O trítono entre B e F dentro de G7 puxa com força de volta para o acorde de Dó Maior.'
              }
            ]
          }
        }
      ]
    }
  ]
};
