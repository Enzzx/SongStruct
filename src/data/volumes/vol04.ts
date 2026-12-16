import type { ChordDiagramData, CrossReferenceExercise, Volume } from '../../types/curriculum';

const CAGED_CHORDS: ChordDiagramData[] = [
  {
    id: 'caged-c-shape-d',
    name: 'D (Molde C)',
    fullName: 'Ré Maior na região da casa 2–5 (Formato de C)',
    rootNote: 'D',
    startFret: 2,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 5, finger: '4', role: 'T', noteLabel: 'D' },
      { string: 4, fret: 4, finger: '3', role: '3M', noteLabel: 'F♯' },
      { string: 3, fret: 2, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '2', role: 'T', noteLabel: 'D' },
      { string: 1, fret: 2, finger: '1', role: '3M', noteLabel: 'F♯' }
    ],
    barres: [{ fret: 2, fromString: 3, toString: 1, finger: '1' }],
    midiNotes: [50, 54, 57, 62, 66],
    description:
      'O mesmo desenho aberto de C avançado 2 casas com mini-pestana no indicador vira D Maior.'
  },
  {
    id: 'caged-a-shape-d',
    name: 'D (Molde A)',
    fullName: 'Ré Maior na 5ª casa (Formato de A)',
    rootNote: 'D',
    startFret: 5,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 5, finger: '1', role: 'T', noteLabel: 'D' },
      { string: 4, fret: 7, finger: '2', role: '5J', noteLabel: 'A' },
      { string: 3, fret: 7, finger: '3', role: 'T', noteLabel: 'D' },
      { string: 2, fret: 7, finger: '4', role: '3M', noteLabel: 'F♯' },
      { string: 1, fret: 5, finger: '1', role: '5J', noteLabel: 'A' }
    ],
    barres: [{ fret: 5, fromString: 5, toString: 1, finger: '1' }],
    midiNotes: [50, 57, 62, 66, 69],
    description:
      'Pestana móvel na 5ª corda (D na casa 5) reproduzindo a geometria do acorde aberto de A.'
  },
  {
    id: 'caged-e-shape-d',
    name: 'D (Molde E)',
    fullName: 'Ré Maior na 10ª casa (Formato de E)',
    rootNote: 'D',
    startFret: 10,
    positions: [
      { string: 6, fret: 10, finger: '1', role: 'T', noteLabel: 'D' },
      { string: 5, fret: 12, finger: '3', role: '5J', noteLabel: 'A' },
      { string: 4, fret: 12, finger: '4', role: 'T', noteLabel: 'D' },
      { string: 3, fret: 11, finger: '2', role: '3M', noteLabel: 'F♯' },
      { string: 2, fret: 10, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 1, fret: 10, finger: '1', role: 'T', noteLabel: 'D' }
    ],
    barres: [{ fret: 10, fromString: 6, toString: 1, finger: '1' }],
    midiNotes: [50, 57, 62, 66, 69, 74],
    description:
      'Pestana móvel na 6ª corda (D na casa 10) reproduzindo exatamente o acorde aberto de E.'
  }
];

const CAGED_EXERCISE: CrossReferenceExercise = {
  id: 'vol04-ex-caged-chain',
  title: 'Conexão CAGED: Tocando Ré Maior em 3 Regiões + Escala',
  description:
    'Toque D usando os moldes abertos de **D** (casa 2), **A** (casa 5) e **E** (casa 10) com {{term:pestana}} limpa, subindo em seguida os 8 graus da {{term:escala-maior}} na 5ª casa.',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-04-core'],
  bpmRange: [64, 92],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    D (molde D)   D (molde A)   D (molde E)   Escala D Maior (casa 5)',
    'e|--2-------------5-------------10----------------------------5-7-9-10-|',
    'B|--3-------------7-------------10----------------------5-7-8----------|',
    'G|--2-------------7-------------11----------------4-6-7----------------|',
    'D|--0-------------7-------------12----------4-5-7----------------------|',
    'A|----------------5-------------12------5-7----------------------------|',
    'E|------------------------------10-------------------------------------|'
  ],
  practiceChecklist: [
    'Use a lateral mais ossuda do dedo indicador na pestana da casa 5 e casa 10.',
    'Note como a nota D da casa 5 na 5ª corda conecta os moldes C e A sem mover a mão.',
    'Cante mentalmente a fórmula T–T–S–T–T–T–S ao subir a escala de Ré Maior.'
  ]
};

export const VOLUME_04: Volume = {
  id: 'vol-04',
  number: 4,
  part: 2,
  partTitle: 'Parte II • Tonalidade e Mapa do Braço',
  title: 'Escala Maior, Armaduras e CAGED',
  subtitle:
    'Substitua a decoreba de centenas de acordes e escalas por 5 moldes geométricos interligados e pelo mapa visual do Ciclo das Quintas.',
  chapters: [
    {
      id: 'vol-04-core',
      volumeId: 'vol-04',
      code: '4.1',
      kind: 'core',
      title: 'Escala Maior, Armaduras de Clave e o Sistema CAGED',
      subtitle:
        'A Escala Maior é a régua de medida de toda a teoria ocidental — e no violão ela se organiza em cinco blocos conectados ao longo do braço.',
      estimatedStudyDays: '7 a 10 dias',
      categories: ['harmonia', 'braco', 'tecnica'],
      whyItMatters:
        'Sem um sistema espacial, o braço do violão parece exigir centenas de posições diferentes para tocar em Sol, Mi♭ ou Fá♯. Dominar os 5 moldes do CAGED combinados ao Ciclo das Quintas reduz todo o braço a apenas 5 formas móveis — permitindo encontrar instantaneamente qualquer acorde ou escala em qualquer tonalidade.',
      whenToUse: [
        {
          context: 'Mudar a tonalidade de uma música para encaixar na sua voz',
          example:
            'Com as pestanas móveis de E e A (e o mapa CAGED), qualquer sequência aberta desliza exatamente para a casa do novo tom.'
        },
        {
          context: 'Identificar rapidamente quantos ♯ ou ♭ pertencem a uma música',
          example:
            'Pelo Ciclo das Quintas e pela Armadura de Clave você descobre na hora quais acidentes existem em Ré Maior (F♯, C♯) ou Si♭ Maior (B♭, E♭).'
        },
        {
          context: 'Fazer solos e arranjos sem ficar preso à "caixa" da casa 5',
          example:
            'Conectar o molde de C ao molde de A e G mantém suas frases fluindo por toda a extensão do braço.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '4.1 A régua T–T–S–T–T–T–S e as Armaduras de Clave',
          paragraphs: [
            'Sempre que falamos que um acorde tem "3ª menor", "4ª aumentada" ou "7ª maior", estamos medindo essas distâncias contra uma régua universal: a {{term:escala-maior}}. Sua sequência intervalar nunca varia, independentemente da nota inicial: **Tom – Tom – Semitom – Tom – Tom – Tom – Semitom** (`T–T–S–T–T–T–S`). Em Dó Maior (`C–D–E–F–G–A–B`), os dois semitons naturais (`E–F` e `B–C`) caem exatamente entre os graus `3–4` e `7–8`, sem precisar de nenhum acidente.',
            'Ao transportar essa mesma régua para outra tônica — como Sol Maior (`G`) ou Fá Maior (`F`) —, o espaçamento natural das notas deixa de coincidir com a fórmula `T–T–S–T–T–T–S`, exigindo sustenidos (`♯`) ou bemóis (`♭`) corretivos. Em vez de poluir a leitura repetindo `F♯` ou `B♭` em todo compasso, agrupamos os acidentes fixos daquela tonalidade na {{term:armadura-de-clave}} seguindo a ordem imutável do {{term:ciclo-das-quintas}}: cada passo no sentido horário (subindo uma 5ª justa) adiciona 1 sustenido (`F♯, C♯, G♯, D♯, A♯, E♯`), enquanto cada passo anti-horário (subindo uma 4ª justa) adiciona 1 bemol (`B♭, E♭, A♭, D♭, G♭`). Clique nas 12 tonalidades abaixo para enxergar a armadura na pauta e antecipar como ela organiza os acordes vizinhos do **Volume 5**.'
          ]
        },
        {
          type: 'circle-of-fifths',
          preset: {
            title: 'Laboratório • Ciclo das Quintas & Armaduras de Clave',
            initialKeyId: 'G',
            showMinorRing: true,
            showHarmonicField: true
          }
        },
        {
          type: 'prose',
          heading: '4.2 Pestanas móveis e a cadeia C–A–G–E–D',
          paragraphs: [
            'Por que aprender o {{term:caged|Sistema CAGED}} economiza anos de estudo? Porque evita o erro de decorar dezenas de acordes desconexos pelo braço: na verdade, você já domina os cinco moldes fundamentais na 1ª região — **C, A, G, E e D**. Ao substituir a pestana branca da casa 0 pelo seu dedo indicador em {{term:pestana}}, qualquer um desses cinco desenhos se torna um bloco móvel que viaja até a 12ª casa. E a ordem em que eles se encaixam em torno de uma mesma tônica nunca muda: forma de **C → A → G → E → D** em ciclo contínuo.',
            'Mais poderoso ainda: dentro de cada um desses cinco moldes de acorde mora também uma digitação completa da escala maior e dos arpejos correspondentes. Isso explica por que o **Volume 1** insistiu na exceção da 2ª corda (`B`): cada desenho CAGED compensa exatamente esse degrau entre Sol e Si para que acordes e escalas fiquem sob os mesmos quatro dedos. Confira no Raio-X abaixo o mesmo acorde de **Ré Maior** em três moldes diferentes e explore no braço a escala de Ré Maior conectada de ponta a ponta.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório • O Mesmo Acorde (D) em 3 Moldes CAGED',
          chords: CAGED_CHORDS
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            rootNote: 'D',
            customPresetLabel: 'Escala de Ré Maior (D–E–F♯–G–A–B–C♯)',
            highlightNotes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
            showIntervals: true,
            title: 'Braço Interativo • Escala de Ré Maior Conectada pelo Braço'
          }
        },
        {
          type: 'exercise',
          exerciseId: CAGED_EXERCISE.id,
          exercise: CAGED_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-04-ear-training',
            title: 'Treino Auditivo: Escala Maior vs. Graus Alterados',
            subtitle:
              'Ouça o contorno da escala e identifique se é a Escala Maior pura ou se há alteração na 7ª (Mixolídio), na 3ª (Menor Natural) ou apenas Pentatônica Maior.',
            mode: 'scale-mode',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [45, 52],
            pool: [
              {
                id: 'major-scale',
                label: 'Escala Maior (Jônio)',
                shortTag: 'T-T-S-T-T-T-S (com 7M)',
                semitoneOffsets: [0, 2, 4, 5, 7, 9, 11, 12],
                explanation:
                  'A 7ª maior (11 semitons) cria um puxão cristalino de apenas 1 semitom antes de resolver na oitava.'
              },
              {
                id: 'mixolydian-b7',
                label: 'Maior com 7ª menor (♭7)',
                shortTag: 'Falta a sensível (♭7)',
                semitoneOffsets: [0, 2, 4, 5, 7, 9, 10, 12],
                explanation:
                  'O último salto até a oitava tem 1 tom inteiro (♭7 → 8), tirando o brilho clássico e dando balanço de rock/baião.'
              },
              {
                id: 'natural-minor',
                label: 'Escala Menor Natural (♭3, ♭6, ♭7)',
                shortTag: 'Terça e sexta menores',
                semitoneOffsets: [0, 2, 3, 5, 7, 8, 10, 12],
                explanation:
                  'Logo na 3ª nota você sente o degrau menor (3 semitons), seguido da 6ª e 7ª menores.'
              },
              {
                id: 'major-penta',
                label: 'Pentatônica Maior (5 notas)',
                shortTag: '1–2–3–5–6 (sem 4ª nem 7ª)',
                semitoneOffsets: [0, 2, 4, 7, 9, 12],
                explanation:
                  'Salta direto da 3ª para a 5ª justa e da 6ª para a oitava, sem nenhum semitom tenso.'
              }
            ]
          }
        }
      ]
    }
  ]
};
