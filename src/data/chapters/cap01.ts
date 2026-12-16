import type { Chapter, ChordDiagramData, CrossReferenceExercise } from '../../types/curriculum';
import { PROG_ROCK_DOSSIER } from '../dossiers/progRock';

export const CHAPTER_01_CHORDS: ChordDiagramData[] = [
  {
    id: 'em-open',
    name: 'Em',
    fullName: 'Mi Menor (aberto)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '2', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 2, finger: '3', role: 'T', noteLabel: 'E' },
      { string: 3, fret: 0, role: '♭3', noteLabel: 'G' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 52, 55, 59, 64],
    description:
      'Mesmo usando todas as 6 cordas, o Em contém apenas três notas diferentes: E (Tônica), G (Terça menor) e B (Quinta justa).'
  },
  {
    id: 'c-open',
    name: 'C',
    fullName: 'Dó Maior (aberto)',
    rootNote: 'C',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '3', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '2', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 0, role: '5J', noteLabel: 'G' },
      { string: 2, fret: 1, finger: '1', role: 'T', noteLabel: 'C' },
      { string: 1, fret: 0, role: '3M', noteLabel: 'E' }
    ],
    midiNotes: [48, 52, 55, 60, 64],
    description:
      'A 6ª corda (Mi grave) fica abafada/omitida para que o baixo comece na Tônica Dó (5ª corda, 3ª casa).'
  },
  {
    id: 'e-open',
    name: 'E',
    fullName: 'Mi Maior (aberto)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '2', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 2, finger: '3', role: 'T', noteLabel: 'E' },
      { string: 3, fret: 1, finger: '1', role: '3M', noteLabel: 'G♯' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 52, 56, 59, 64],
    description:
      'Compare diretamente com o Em: mover apenas 1 semitom na 3ª corda (G → G♯) transforma todo o caráter do acorde de menor para maior.'
  }
];

export const CHAPTER_01_EXERCISE: CrossReferenceExercise = {
  id: 'cap01-ex-chromatic-1234',
  title: 'Exercício 1: Independência Cromática (1–2–3–4)',
  description:
    'Toque uma nota por clique do metrônomo em {{term:compasso}} 4/4, usando um dedo da mão esquerda para cada casa (indicador na 1, médio na 2, anelar na 3, mínimo na 4). Mantenha os dedos próximos às cordas ao subir da 6ª para a 1ª corda.',
  difficulty: 'iniciante',
  linkedChapterIds: ['cap-01'],
  bpmRange: [60, 90],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    'e|-----------------------------------------1-2-3-4-|',
    'B|---------------------------------1-2-3-4---------|',
    'G|-------------------------1-2-3-4-----------------|',
    'D|-----------------1-2-3-4-------------------------|',
    'A|---------1-2-3-4---------------------------------|',
    'E|-1-2-3-4-----------------------------------------|',
    '   1 2 3 4 1 2 3 4 1 2 3 4 ... (1 nota por tempo)'
  ],
  practiceChecklist: [
    'Polegar esquerdo apoiado no centro da parte traseira do braço, alinhado ao dedo médio.',
    'Dedos pressionam a corda imediatamente atrás de cada traste metálico, sem trastejar.',
    'Suba da 6ª à 1ª corda a 70 BPM mantendo volume uniforme entre os dedos 1, 2, 3 e 4.'
  ]
};

const LINKED_PROG_EXERCISE = PROG_ROCK_DOSSIER.exercises.find(
  (ex) => ex.id === 'prog-ex-modal-drone'
);

export const CHAPTER_01: Chapter = {
  id: 'cap-01',
  number: 1,
  part: 1,
  partTitle: 'Parte I • Fundamentos e Mecânica',
  title: 'Som, Braço e Afinação',
  subtitle:
    'Antes de decorar desenhos de acordes, precisamos entender o mapa físico que você segura nas mãos. O braço do violão não é um labirinto aleatório: é uma grade matemática de frequências organizada para caber na anatomia humana.',
  estimatedStudyDays: '5 a 7 dias',
  categories: ['acustica', 'braco', 'tecnica'],
  blocks: [
    {
      type: 'prose',
      heading: '1.1 Do som físico à grade de 12 notas',
      paragraphs: [
        'Quando você dedilha uma corda, ela vibra em uma {{term:frequencia|frequência}} específica, medida em Hertz (Hz). Ao pressionar a corda contra um {{term:traste}}, você encurta seu comprimento vibrante e eleva essa frequência. Quando o comprimento cai exatamente pela metade (na 12ª casa), a frequência dobra e o ouvido humano percebe a mesma nota em uma {{term:oitava}} acima.',
        'A música ocidental divide essa oitava em 12 passos iguais chamados {{term:semitom|semitons}}. No violão, essa regra é visualmente imediata: **cada casa equivale a 1 semitom**, e avançar duas casas equivale a 1 {{term:tom}}. Das 12 notas disponíveis, 7 são naturais e recebem nomes em {{term:cifra}} (`C D E F G A B`), enquanto as outras 5 são alterações (sustenidos `♯` ou bemóis `♭`) que dão origem à {{term:enarmonia}}.'
      ]
    },
    {
      type: 'interval-comparator',
      title: 'Laboratório 1 • Comparador Auditivo de Distâncias',
      items: [
        {
          id: 'semitom',
          label: 'Semitom (1 casa)',
          notesLabel: 'E2 → F2',
          detail: 'Casa 0 → Casa 1 (6ª corda)',
          semitones: 1,
          midiNotes: [40, 41]
        },
        {
          id: 'tom',
          label: 'Tom (2 casas)',
          notesLabel: 'E2 → F♯2',
          detail: 'Casa 0 → Casa 2 (6ª corda)',
          semitones: 2,
          midiNotes: [40, 42]
        },
        {
          id: 'oitava',
          label: 'Oitava (12 casas)',
          notesLabel: 'E2 → E3',
          detail: '82.4 Hz → 164.8 Hz (razão 2:1)',
          semitones: 12,
          midiNotes: [40, 52]
        }
      ]
    },
    {
      type: 'deep-dive',
      title: 'A Física do Temperamento Igual',
      paragraphs: [
        'Para que um instrumento de trastes fixos como o violão possa tocar em qualquer tonalidade sem soar desafinado, adotamos o {{term:temperamento-igual|Temperamento Igual}}. A frequência de qualquer nota a `n` semitons de distância de uma referência `f₀` segue uma progressão geométrica:',
        'Usando o padrão internacional **A4 = 440 Hz**, cada semitom multiplica a frequência anterior por `2^(1/12) ≈ 1,05946`. É exatamente por essa razão geométrica que os trastes ficam progressivamente mais estreitos conforme você se aproxima do corpo do violão.'
      ],
      formula: 'f(n) = f₀ × 2^(n / 12)'
    },
    {
      type: 'prose',
      heading: '1.2 A lógica da afinação padrão',
      paragraphs: [
        'Na {{term:afinacao-padrao|afinação padrão}} (`E–A–D–G–B–E`), as cordas são organizadas da 6ª (mais grave, Mi) até a 1ª (mais aguda, Mi). Entre quase todos os pares vizinhos, a distância é um {{term:intervalo}} de **4ª justa** (5 semitons). Isso significa que a 5ª casa de uma corda produz a mesma nota da corda imediatamente abaixo solta — com uma única exceção crucial entre a 3ª corda (Sol) e a 2ª corda (Si), onde a distância cai para 4 semitons.',
        'Explore o braço interativo abaixo. Clique em qualquer casa para ouvir a síntese acústica real, alterne para **Mapa Cordas 6 e 5** (essencial para localizar acordes) e compare as frequências em Hz ou os intervalos.'
      ]
    },
    {
      type: 'deep-dive',
      title: 'Por que a corda Si (B) quebra o padrão?',
      paragraphs: [
        'Se o violão fosse afinado estritamente em 4ªs justas até o fim (`E–A–D–G–C–F`), as escalas ficariam simétricas, mas montar {{term:triade|tríades}} e acordes cheios com 6 cordas seria fisicamente doloroso.',
        'Abaixar as duas cordas mais agudas em 1 semitom cria uma **3ª maior** entre Sol e Si e faz com que as cordas extremas (6ª e 1ª) sejam ambas **Mi (E)** em duas oitavas de distância — permitindo pestanas ergonômicas e ressonância rica em acordes abertos.'
      ]
    },
    {
      type: 'fretboard',
      preset: {
        tuningId: 'standard',
        frets: 12,
        initialPresetKey: 'open',
        title: 'Laboratório 2 • Braço Interativo (6 Cordas × 12 Trastes)'
      }
    },
    {
      type: 'prose',
      heading: '1.3 Como a grade vira acordes: Raio-X inicial',
      paragraphs: [
        'Mesmo antes de aprofundarmos a construção de {{term:triade|tríades}} no Capítulo 3, você já pode enxergar no diagrama abaixo por que a afinação padrão facilita a vida do violonista: tocando cordas soltas combinadas com apenas dois ou três dedos, surgem acordes cheios como **Em**, **E** e **C**. Clique em qualquer corda do diagrama para ouvir sua nota isolada ou use os botões de rasgueio.'
      ]
    },
    {
      type: 'chord-xray',
      title: 'Laboratório 3 • Raio-X de Primeiros Acordes (Funções & Notas)',
      chords: CHAPTER_01_CHORDS
    },
    {
      type: 'callout',
      label: 'Ponte para o Violão Real',
      title: 'Checklist físico antes de tocar:',
      items: [
        '**Polegar esquerdo:** apoiado atrás do braço (alinhado ao dedo médio), nunca abraçando o topo como um taco.',
        '**Proximidade ao traste:** posicione a ponta do dedo logo atrás do filete metálico para evitar trastejamento.',
        '**Relaxamento:** pressione apenas o suficiente para a nota soar limpa; tensão excessiva trava a velocidade.'
      ]
    },
    {
      type: 'exercise',
      exerciseId: CHAPTER_01_EXERCISE.id,
      exercise: CHAPTER_01_EXERCISE
    },
    {
      type: 'prose',
      heading: '1.4 Teste seu Mapa Mental no Braço',
      paragraphs: [
        'Localize as notas pedidas diretamente no braço sem os rótulos visíveis. Ouça a altura da nota ao clicar e use o princípio de tom (2 casas) e semitom (1 casa) para deduzir cada posição.'
      ]
    },
    {
      type: 'fretboard',
      preset: {
        tuningId: 'standard',
        frets: 12,
        quizMode: true,
        title: 'Desafio Prático no Braço',
        quizChallenges: [
          {
            id: 'q1-g-6',
            prompt: 'Encontre a nota Sol (G) na 6ª corda (Mi grave).',
            targetString: 6,
            targetPitchClass: 7,
            hint: 'Na 6ª corda: Solta = E, casa 1 = F, casa 2 = F♯, casa 3 = G.'
          },
          {
            id: 'q2-c-5',
            prompt: 'Clique na nota Dó (C) na 5ª corda (Lá).',
            targetString: 5,
            targetPitchClass: 0,
            hint: 'A 5ª corda solta é Lá (A). Avance 1 tom até Si (casa 2) e 1 semitom até Dó (casa 3).'
          },
          {
            id: 'q3-a-plus-tone',
            prompt: 'Clique na nota 1 tom acima de Lá (A) na 5ª corda.',
            targetString: 5,
            targetFret: 2,
            hint: '1 tom = 2 casas. A partir da 5ª corda solta (casa 0), avance para a casa 2 (Si).'
          },
          {
            id: 'q4-octave-6',
            prompt: 'Encontre a oitava da 6ª corda solta (E3).',
            targetString: 6,
            targetFret: 12,
            hint: 'Uma oitava acima de qualquer corda solta está sempre na casa 12.'
          },
          {
            id: 'q5-f-6',
            prompt: 'Encontre a nota Fá (F) na 6ª corda — apenas 1 semitom acima da corda solta.',
            targetString: 6,
            targetFret: 1,
            hint: 'Entre Mi (E) e Fá (F) existe apenas 1 semitom: 1ª casa da 6ª corda.'
          }
        ]
      }
    },
    ...(LINKED_PROG_EXERCISE
      ? [
          {
            type: 'exercise' as const,
            exerciseId: LINKED_PROG_EXERCISE.id,
            exercise: LINKED_PROG_EXERCISE
          }
        ]
      : []),
    {
      type: 'linked-dossier-challenge',
      dossierId: 'rock-progressivo',
      title: 'Quer ver como afinação e cordas soltas soam na prática?',
      description:
        'Explore o Dossiê de Rock Progressivo para ouvir drones com cordas soltas, empréstimo modal e o sequenciador assimétrico em 7/8.',
      ctaLabel: 'Abrir Dossiê Prog'
    },
    {
      type: 'ear-training',
      preset: {
        id: 'cap-01-ear-training',
        title: 'Treino Auditivo: Distâncias & Afinação Padrão',
        subtitle:
          'Ouça os dois sons e reconheça se a distância é de Semitom (1 casa), Tom (2 casas), Terça Maior (4 casas — corda Sol → Si) ou Quarta Justa (5 casas — demais cordas vizinhas).',
        mode: 'interval',
        questionsPerRound: 5,
        allowRootRandomization: true,
        rootMidiRange: [40, 54],
        defaultPlayback: 'separated',
        pool: [
          {
            id: 'semitom',
            label: 'Semitom',
            shortTag: '1 casa • 1 semitom',
            semitoneOffsets: [0, 1],
            explanation:
              'O semitom (1 casa no braço) cria tensão imediata de vizinhança, como entre Mi e Fá (casas 0 e 1 na 6ª corda) ou Si e Dó.'
          },
          {
            id: 'tom',
            label: 'Tom',
            shortTag: '2 casas • 2 semitons',
            semitoneOffsets: [0, 2],
            explanation:
              'O tom inteiro (2 casas de distância) soa como um passo melódico aberto e estável, base do início da escala maior.'
          },
          {
            id: 'terca-maior',
            label: 'Terça Maior',
            shortTag: '4 casas • Sol (3ª) → Si (2ª)',
            semitoneOffsets: [0, 4],
            explanation:
              'A terça maior (4 semitons) é o intervalo luminoso entre a 3ª corda solta (Sol) e a 2ª corda solta (Si), a única exceção da afinação padrão.'
          },
          {
            id: 'quarta-justa',
            label: 'Quarta Justa',
            shortTag: '5 casas • Afinação entre cordas',
            semitoneOffsets: [0, 5],
            explanation:
              'A quarta justa (5 semitons, equivalente à 5ª casa) conecta os pares E–A, A–D, D–G e B–E na afinação padrão do violão.'
          }
        ]
      }
    }
  ]
};
