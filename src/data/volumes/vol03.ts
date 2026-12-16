import type { ChordDiagramData, CrossReferenceExercise, Volume } from '../../types/curriculum';

const CORE_OPEN_CHORDS: ChordDiagramData[] = [
  {
    id: 'c-major-open',
    name: 'C',
    fullName: 'Dó Maior (1–3M–5J)',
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
      'Tríade maior (C–E–G). Os dedos 1 e 2 funcionam como pivô direto ao trocar para Am.'
  },
  {
    id: 'am-open',
    name: 'Am',
    fullName: 'Lá Menor (1–♭3–5J)',
    rootNote: 'A',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 0, role: 'T', noteLabel: 'A' },
      { string: 4, fret: 2, finger: '2', role: '5J', noteLabel: 'E' },
      { string: 3, fret: 2, finger: '3', role: 'T', noteLabel: 'A' },
      { string: 2, fret: 1, finger: '1', role: '♭3', noteLabel: 'C' },
      { string: 1, fret: 0, role: '5J', noteLabel: 'E' }
    ],
    midiNotes: [45, 52, 57, 60, 64],
    description:
      'Compare com C: a 2ª corda casa 1 passa a ser a ♭3 (C) de Lá Menor. Basta mover o dedo 3!'
  },
  {
    id: 'd-major-open',
    name: 'D',
    fullName: 'Ré Maior (1–3M–5J)',
    rootNote: 'D',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 0, role: 'T', noteLabel: 'D' },
      { string: 3, fret: 2, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '3', role: 'T', noteLabel: 'D' },
      { string: 1, fret: 2, finger: '2', role: '3M', noteLabel: 'F♯' }
    ],
    midiNotes: [50, 57, 62, 66],
    description:
      'O dedo 3 (casa 3 da 2ª corda) serve como dedo-pivô imediato para o acorde de G.'
  },
  {
    id: 'dm-open',
    name: 'Dm',
    fullName: 'Ré Menor (1–♭3–5J)',
    rootNote: 'D',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 0, role: 'T', noteLabel: 'D' },
      { string: 3, fret: 2, finger: '2', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '3', role: 'T', noteLabel: 'D' },
      { string: 1, fret: 1, finger: '1', role: '♭3', noteLabel: 'F' }
    ],
    midiNotes: [50, 57, 62, 65],
    description:
      'Rebaixar a 1ª corda em 1 semitom (F♯ → F) transforma instantaneamente D em Dm.'
  },
  {
    id: 'g-major-open',
    name: 'G',
    fullName: 'Sol Maior (1–3M–5J)',
    rootNote: 'G',
    positions: [
      { string: 6, fret: 3, finger: '2', role: 'T', noteLabel: 'G' },
      { string: 5, fret: 2, finger: '1', role: '3M', noteLabel: 'B' },
      { string: 4, fret: 0, role: '5J', noteLabel: 'D' },
      { string: 3, fret: 0, role: 'T', noteLabel: 'G' },
      { string: 2, fret: 3, finger: '3', role: '5J', noteLabel: 'D' },
      { string: 1, fret: 3, finger: '4', role: 'T', noteLabel: 'G' }
    ],
    midiNotes: [43, 47, 50, 55, 62, 67],
    description:
      'Usando o dedo 3 na casa 3 da 2ª corda (nota D), você compartilha pivô direto com D e Em7.'
  },
  {
    id: 'a-major-open',
    name: 'A',
    fullName: 'Lá Maior (1–3M–5J)',
    rootNote: 'A',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 0, role: 'T', noteLabel: 'A' },
      { string: 4, fret: 2, finger: '1', role: '5J', noteLabel: 'E' },
      { string: 3, fret: 2, finger: '2', role: 'T', noteLabel: 'A' },
      { string: 2, fret: 2, finger: '3', role: '3M', noteLabel: 'C♯' },
      { string: 1, fret: 0, role: '5J', noteLabel: 'E' }
    ],
    midiNotes: [45, 52, 57, 61, 64],
    description:
      'Três dedos alinhados na 2ª casa; compare a 2ª corda (C♯) com a casa 1 (C) de Am.'
  }
];

const INVERSION_CHORDS: ChordDiagramData[] = [
  {
    id: 'c-root-top3',
    name: 'C (Fundamental)',
    fullName: 'C fechado nas cordas 3–2–1 (G–C–E)',
    rootNote: 'C',
    startFret: 1,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 'x' },
      { string: 3, fret: 0, role: '5J', noteLabel: 'G' },
      { string: 2, fret: 1, finger: '1', role: 'T', noteLabel: 'C' },
      { string: 1, fret: 0, role: '3M', noteLabel: 'E' }
    ],
    midiNotes: [55, 60, 64],
    description:
      'Tríade aguda enxuta em 2ª inversão (5J no baixo do bloco, formato de C aberto).'
  },
  {
    id: 'c-1st-inv-top3',
    name: 'C/E (Casa 3–5)',
    fullName: 'Dó Maior nas cordas 3–2–1 (C–E–G)',
    rootNote: 'C',
    startFret: 3,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 'x' },
      { string: 3, fret: 5, finger: '3', role: 'T', noteLabel: 'C' },
      { string: 2, fret: 5, finger: '4', role: '3M', noteLabel: 'E' },
      { string: 1, fret: 3, finger: '1', role: '5J', noteLabel: 'G' }
    ],
    midiNotes: [60, 64, 67],
    description:
      'Posição fundamental fechada (1–3M–5J) na região das casas 3 a 5 (derivada do molde A).'
  },
  {
    id: 'c-2nd-inv-top3',
    name: 'C (Casa 8–9)',
    fullName: 'Dó Maior em 1ª inversão nas cordas 3–2–1 (E–G–C)',
    rootNote: 'C',
    startFret: 8,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 'x' },
      { string: 3, fret: 9, finger: '2', role: '3M', noteLabel: 'E' },
      { string: 2, fret: 8, finger: '1', role: '5J', noteLabel: 'G' },
      { string: 1, fret: 8, finger: '1', role: 'T', noteLabel: 'C' }
    ],
    barres: [{ fret: 8, fromString: 2, toString: 1, finger: '1' }],
    midiNotes: [64, 67, 72],
    description:
      'Derivada do formato E com pestana na 8ª casa: brilho cristalino para solos e arranjos em banda.'
  },
  {
    id: 'g-1st-inv-345',
    name: 'G/B (2–3–4)',
    fullName: 'Sol Maior em 1ª inversão (B–D–G)',
    rootNote: 'G',
    startFret: 1,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 2, finger: '1', role: '3M', noteLabel: 'B' },
      { string: 4, fret: 0, role: '5J', noteLabel: 'D' },
      { string: 3, fret: 0, role: 'T', noteLabel: 'G' },
      { string: 2, fret: 3, finger: '3', role: '5J', noteLabel: 'D' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [47, 50, 55, 62],
    description:
      'Ponte clássica entre C e Am: cria o baixo descendente C → B → A mantendo o acompanhamento leve.'
  }
];

const PIVOT_CHORDS_EXERCISE: CrossReferenceExercise = {
  id: 'vol03-ex-pivot-changes',
  title: 'Trocas Limpas com Dedo-Pivô (C → Am → D → G)',
  description:
    'Alterne os acordes abertos fundamentais mantendo o {{term:dedo-pivo|dedo-pivô}} imóvel em cada transição: dedos 1 e 2 fixos entre C e Am; dedo 3 na 2ª corda fixo entre D e G.',
  difficulty: 'iniciante',
  linkedChapterIds: ['vol-03-core'],
  bpmRange: [60, 88],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    C         Am        D         G',
    'e|--0---------0---------2---------3---|',
    'B|--1---------1---------3---------3---|',
    'G|--0---------2---------2---------0---|',
    'D|--2---------2---------0---------0---|',
    'A|--3---------0-------------------2---|',
    'E|--------------------------------3---|'
  ],
  practiceChecklist: [
    'Na passagem C → Am, mova apenas o dedo anelar sem desencostar os dedos 1 e 2.',
    'Na passagem D → G, mantenha o dedo 3 fixo na casa 3 da 2ª corda enquanto ajusta os outros dedos.',
    'Toque cada acorde 4 tempos em 70 BPM verificando que nenhuma corda soe abafada.'
  ]
};

const TRIAD_INVERSIONS_EXERCISE: CrossReferenceExercise = {
  id: 'vol03-ex-triad-inversions',
  title: 'Cadência I–IV–V Sem Saltos nas Cordas 1–2–3',
  description:
    'Toque a progressão C → F → G → C permanecendo entre as casas 3 e 6 usando {{term:inversao|inversões}} de {{term:triade|tríades}} fechadas nas três cordas agudas.',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-03-inversoes-triades', 'vol-05-core'],
  bpmRange: [68, 96],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    C (5-5-3)   F (5-6-5)   G (4-3-3)   C (5-5-3)',
    'e|--3-----------5-----------3-----------3---|',
    'B|--5-----------6-----------3-----------5---|',
    'G|--5-----------5-----------4-----------5---|',
    'D|------------------------------------------|',
    'A|------------------------------------------|',
    'E|------------------------------------------|'
  ],
  practiceChecklist: [
    'Perceba como a 3ª corda quase não se move (5 → 5 → 4 → 5), garantindo condução suave.',
    'Toque com ataque leve apenas nas cordas 3, 2 e 1, evitando esbarrar nos bordões soltos.',
    'Identifique mentalmente onde está a Tônica dentro de cada um dos três formatos.'
  ]
};

export const VOLUME_03: Volume = {
  id: 'vol-03',
  number: 3,
  part: 1,
  partTitle: 'Parte I • Fundamentos e Mecânica',
  title: 'Intervalos e Tríades',
  subtitle:
    'Pare de decorar centenas de cifras isoladas: entenda a receita de três ingredientes por trás de todo acorde maior, menor e diminuto.',
  chapters: [
    {
      id: 'vol-03-core',
      volumeId: 'vol-03',
      code: '3.1',
      kind: 'core',
      title: 'Intervalos e Formação de Tríades',
      subtitle:
        'Quando você conhece a distância exata entre Tônica, Terça e Quinta, qualquer acorde aberto deixa de ser um desenho misterioso e vira uma fórmula transparente.',
      estimatedStudyDays: '5 a 7 dias',
      categories: ['harmonia', 'braco', 'tecnica'],
      whyItMatters:
        'Decorar acordes por desenho sem saber o que cada dedo faz obriga você a reaprender o instrumento para cada cifra nova (ex: Dm vs D, Am vs A). Quando você descobre que mudar uma única nota em 1 semitom altera o caráter de todo o acorde, você passa a construir e corrigir qualquer acorde no próprio braço.',
      whenToUse: [
        {
          context: 'Diferenciar e montar acordes maiores, menores e diminutos de memória',
          example:
            'Basta localizar a Terça do acorde aberto e baixá-la 1 casa (3M → ♭3) para transformar E em Em, A em Am ou D em Dm.'
        },
        {
          context: 'Acelerar trocas de acordes em músicas reais',
          example:
            'Enxergar notas compartilhadas revela dedos-pivô que mantêm a mão ancorada durante a transição.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '3.1 Intervalos: os tijolos de toda melodia e acorde',
          paragraphs: [
            'Decorar nomes isolados de notas não explica por que um acorde soa ensolarado e outro melancólico; o que cria emoção musical é a **relação de distância entre duas notas**, chamada {{term:intervalo}}. Classificamos todo intervalo por dois dados complementares: o número de degraus alfabéticos percorridos (`2ª, 3ª, 4ª, 5ª…`) e a qualidade exata em semitons (**justo**, **maior**, **menor**, **aumentado** ou **diminuto**).',
            'Dois intervalos governam a construção de todos os acordes fundamentais do violão: a **5ª justa** (7 semitons), que entrega estabilidade neutra e encorpada (e sozinha já forma o {{term:power-chord}} do rock), e a **3ª**, que atua como interruptor emocional imediato — a **3ª maior** (4 semitons) soa luminosa e resoluta, enquanto a **3ª menor** (3 semitons) tinge o acorde de recolhimento e introspecção. No violão, esses intervalos também viram **desenhos geométricos fixos** (exceto ao cruzar o degrau Sol→Si do Vol. 1), permitindo enxergar terças e quintas pelo braço sem contar casas.'
          ]
        },
        {
          type: 'interval-comparator',
          title: 'Laboratório • Comparador Maior vs. Menor vs. Quinta Justa',
          items: [
            {
              id: 'm3',
              label: 'Terça Menor (♭3)',
              notesLabel: 'C3 → E♭3',
              detail: '3 semitons • Caráter introspectivo',
              semitones: 3,
              midiNotes: [48, 51]
            },
            {
              id: 'M3',
              label: 'Terça Maior (3M)',
              notesLabel: 'C3 → E3',
              detail: '4 semitons • Caráter luminoso',
              semitones: 4,
              midiNotes: [48, 52]
            },
            {
              id: 'P5',
              label: 'Quinta Justa (5J)',
              notesLabel: 'C3 → G3',
              detail: '7 semitons • Base neutra (power chord)',
              semitones: 7,
              midiNotes: [48, 55]
            }
          ]
        },
        {
          type: 'prose',
          heading: '3.2 Tríades no violão e os 8 acordes abertos fundamentais',
          paragraphs: [
            'Uma {{term:triade|tríade}} empilha exatamente três notas distintas em saltos de terça: **Tônica (1)**, **Terça (3)** e **Quinta (5)**. Com apenas essas três peças montamos as qualidades fundamentais: **Maior (`1–3M–5J`)**, **Menor (`1–♭3–5J`)** e **Diminuta (`1–♭3–♭5`)** — além da tríade **Aumentada (`1–3M–♯5`)**. Mesmo quando você rasgueia todas as seis cordas de um `Em` ou `G` aberto, está ouvindo apenas três notas dobradas em oitavas diferentes para dar volume acústico.',
            'Os oito acordes abertos fundamentais (`C, A, G, E, D, Am, Em, Dm`) deixam de ser desenhos aleatórios quando você lê a função de cada dedo no Raio-X abaixo: você enxerga na hora por que baixar 1 casa na 1ª corda transforma `D` em `Dm` ou por que `C` e `Am` compartilham dois dedos imóveis — o famoso {{term:dedo-pivo|dedo-pivô}} que elimina pausas na troca de acordes e prepara o caminho para as pestanas móveis do **Volume 4**.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Raio-X dos Acordes Abertos Fundamentais',
          chords: CORE_OPEN_CHORDS
        },
        {
          type: 'exercise',
          exerciseId: PIVOT_CHORDS_EXERCISE.id,
          exercise: PIVOT_CHORDS_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-03-ear-training',
            title: 'Treino Auditivo: Tríades Maior, Menor e Diminuta',
            subtitle:
              'Reconheça a qualidade do acorde tocado alternando entre Notas Separadas (arpejo) e Juntas (rasgueio).',
            mode: 'chord-quality',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [45, 53],
            defaultPlayback: 'together',
            pool: [
              {
                id: 'triade-maior',
                label: 'Tríade Maior',
                shortTag: '1 – 3M – 5J',
                semitoneOffsets: [0, 4, 7],
                explanation:
                  'A terça maior (4 semitons acima da tônica) combinada à quinta justa gera sensação aberta, firme e luminosa.'
              },
              {
                id: 'triade-menor',
                label: 'Tríade Menor',
                shortTag: '1 – ♭3 – 5J',
                semitoneOffsets: [0, 3, 7],
                explanation:
                  'Rebaixar a terça em 1 semitom (3 semitons acima da tônica) cria a cor introspectiva típica do acorde menor.'
              },
              {
                id: 'triade-diminuta',
                label: 'Tríade Diminuta',
                shortTag: '1 – ♭3 – ♭5',
                semitoneOffsets: [0, 3, 6],
                explanation:
                  'Contém um trítono (♭5, 6 semitons) entre a tônica e a quinta diminuta, soando instável e pedindo resolução.'
              }
            ]
          }
        }
      ]
    },

    // =========================================================================
    // 3.2 — DEEP-DIVE: FÍSICA DA CONSONÂNCIA E DISSONÂNCIA
    // =========================================================================
    {
      id: 'vol-03-consonancia',
      volumeId: 'vol-03',
      code: '3.2',
      kind: 'deep-dive',
      title: 'Física da Consonância e Dissonância',
      subtitle:
        'Por que alguns intervalos parecem fundir em repouso total enquanto outros vibram com tensão elétrica buscando resolução.',
      estimatedStudyDays: '2 a 3 dias',
      categories: ['acustica', 'harmonia'],
      whyItMatters:
        'Entender que consonância e dissonância formam um espectro físico contínuo — e não uma regra arbitrária de "certo ou errado" — libera você para dosar tensão e alívio com intenção ao compor, escolher voicings e improvisar.',
      whenToUse: [
        {
          context: 'Escolher notas de chegada vs. notas de tensão em um solo',
          example:
            'Sustente terças e quintas para descansar a frase, e use 2ª menores ou trítonos como ponte dramática antes de resolver.'
        },
        {
          context: 'Evitar embolamento em acordes com extensões',
          example:
            'Separar intervalos de semitom por uma oitava (transformando uma 2ª menor em 9ª menor ou 7ª maior) limpa o choque acústico.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '3.2.1 Simplicidade de razão e banda crítica',
          paragraphs: [
            'Quando duas notas vibram em razões numéricas simples, seus picos de pressão se alinham periodicamente: `2:1` (oitava), `3:2` (5ª justa) e `4:3` (4ª justa) definem a {{term:consonancia|consonância perfeita}}. Logo depois vêm a 3ª maior (`5:4`) e a 3ª menor (`6:5`), chamadas de consonâncias imperfeitas porque combinam estabilidade com riqueza expressiva.',
            'Por outro lado, quando duas frequências ficam muito próximas — especialmente na 2ª menor (`16:15`) — suas ondas interferem dentro da mesma faixa de percepção da cóclea (a **banda crítica**), produzindo aspereza e batimentos rápidos. Essa {{term:dissonancia}} somada à instabilidade do {{term:tritono}} cria movimento harmônico: sem dissonância, uma progressão ficaria estática e sem direção.'
          ]
        },
        {
          type: 'interval-comparator',
          title: 'Laboratório • Do Repouso Máximo ao Atrito Dramático',
          items: [
            {
              id: 'just-fifth',
              label: 'Quinta Justa (3:2)',
              notesLabel: 'A2 → E3',
              detail: 'Consonância perfeita • Fusão e estabilidade',
              semitones: 7,
              midiNotes: [45, 52]
            },
            {
              id: 'tritone-tension',
              label: 'Trítono (♯4/♭5)',
              notesLabel: 'A2 → D♯3',
              detail: '6 semitons • Tensão simétrica de dominante',
              semitones: 6,
              midiNotes: [45, 51]
            },
            {
              id: 'minor-second',
              label: 'Segunda Menor (16:15)',
              notesLabel: 'A2 → B♭2',
              detail: '1 semitom • Atrito máximo na banda crítica',
              semitones: 1,
              midiNotes: [45, 46]
            }
          ]
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-03-consonancia-ear',
            title: 'Treino Auditivo: Graus de Tensão Intervalar',
            subtitle:
              'Classifique o intervalo ouvido entre consonância perfeita (5J), consonância imperfeita (3M), tensão simétrica (Trítono) e atrito máximo (2ª menor).',
            mode: 'interval',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [43, 55],
            defaultPlayback: 'together',
            pool: [
              {
                id: 'quinta-justa',
                label: 'Quinta Justa (5J)',
                shortTag: '7 semitons • Repouso perfeito',
                semitoneOffsets: [0, 7],
                explanation:
                  'Razão próxima a 3:2: o som se funde quase como uma única nota encorpada.'
              },
              {
                id: 'terca-maior',
                label: 'Terça Maior (3M)',
                shortTag: '4 semitons • Consonância doce',
                semitoneOffsets: [0, 4],
                explanation:
                  'Razão próxima a 5:4: estável, porém com cor emocional definida.'
              },
              {
                id: 'tritono',
                label: 'Trítono (♯4 / ♭5)',
                shortTag: '6 semitons • Tensão de resolução',
                semitoneOffsets: [0, 6],
                explanation:
                  'Divide a oitava exatamente ao meio, gerando sensação suspensa que pede movimento.'
              },
              {
                id: 'segunda-menor',
                label: 'Segunda Menor (♭2)',
                shortTag: '1 semitom • Atrito máximo',
                semitoneOffsets: [0, 1],
                explanation:
                  'Quando tocadas juntas, as duas ondas batem rapidamente dentro da banda crítica do ouvido.'
              }
            ]
          }
        }
      ]
    },

    // =========================================================================
    // 3.3 — DEEP-DIVE: INVERSÕES DE TRÍADES NO BRAÇO
    // =========================================================================
    {
      id: 'vol-03-inversoes-triades',
      volumeId: 'vol-03',
      code: '3.3',
      kind: 'deep-dive',
      title: 'Inversões de Tríades e Geometria no Braço',
      subtitle:
        'Acompanhe músicas inteiras sem embolar os graves da banda e conecte acordes na mesma região usando blocos de 3 cordas.',
      estimatedStudyDays: '4 a 5 dias',
      categories: ['braco', 'harmonia'],
      whyItMatters:
        'Tocar acordes abertos ou pestanas de 6 cordas o tempo inteiro é o erro clássico de quem toca em banda ou grava duas guitarras/violões: os graves chocam com o contrabaixo e a harmonia pula bruscamente pelo braço. Dominar inversões em conjuntos de 3 cordas deixa o acompanhamento enxuto, percussivo e cirúrgico.',
      whenToUse: [
        {
          context: 'Tocar com contrabaixo, piano ou segundo violão',
          example:
            'Tríades nas cordas 1-2-3 ou 2-3-4 deixam a faixa grave limpa e destacam a condução melódica do arranjo.'
        },
        {
          context: 'Criar linhas de baixo caminhantes no violão solo',
          example:
            'Usar 1ª inversão (C/E, G/B) cria passos suaves de escala nos bordões entre acordes distantes.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '3.3.1 Posição fundamental, 1ª e 2ª inversão em 3 cordas',
          paragraphs: [
            'Uma {{term:triade|tríade}} possui três notas — logo pode ser organizada em três posições verticais diferentes. Na **posição fundamental**, a Tônica sustenta a base (`1–3–5`). Na **1ª {{term:inversao|inversão}}**, a Terça assume a ponta mais grave (`3–5–1`, cifrada como `C/E`). Na **2ª inversão**, é a Quinta que fica na base (`5–1–3`, como `C/G`). O acorde continua sendo Dó Maior, mas sua cor e sua capacidade de ligação mudam completamente.',
            'No braço do violão, dividir essas formas por conjuntos de três cordas adjacentes (`1-2-3`, `2-3-4` e `3-4-5`) revela três moldes móveis compactos que viajam pelo instrumento inteiro — preparando diretamente a condução econômica de vozes que aprofundaremos no **Volume 7**. Quando você encadeia `C`, `F` e `G` nas três cordas agudas usando a inversão mais próxima da mão em vez de voltar sempre à 1ª casa, as notas internas caminham apenas 1 ou 2 trastes, o som fica limpo e você nunca disputa espaço com o contrabaixo.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • Três Regiões de C e Inversão G/B',
          chords: INVERSION_CHORDS
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            rootNote: 'C',
            customPresetLabel: 'Tríade de C (C–E–G) no Braço',
            highlightNotes: ['C', 'E', 'G'],
            showIntervals: true,
            title: 'Geometria da Tríade de Dó Maior em Todo o Braço'
          }
        },
        {
          type: 'exercise',
          exerciseId: TRIAD_INVERSIONS_EXERCISE.id,
          exercise: TRIAD_INVERSIONS_EXERCISE
        }
      ]
    }
  ]
};
