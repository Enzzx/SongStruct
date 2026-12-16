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
      'Clássico voicing de violão prog: adiciona a 9ª (F♯ na 4ª corda, casa 4) criando um cluster com o G solto (♭3) e mantendo as cordas 1 e 2 em pedal.'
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
  era: 'Final dos anos 1960 – Presente',
  difficultyRange: 'Intermediário → Avançado',
  overview:
    'Quando bandas britânicas do final dos anos 1960 decidiram cruzar a energia do rock com a arquitetura da música erudita, do jazz modal e do folk celta, o violão deixou de ser mero acompanhante de base e assumiu o papel de pequena orquestra de câmara — abrindo suítes épicas com timbres limpos antes das explosões elétricas.\n\nEstudar Rock Progressivo no violão sintetiza conceitos avançados dos **Volumes 1, 2, 5, 8, 9 e 10**: você descobre como {{term:compasso-impar|compassos ímpares (`7/8`, `5/4`)}} quebram a simetria previsível através da soma de grupos de 2 e 3 colcheias, e como o {{term:emprestimo-modal}} (`♭VI`, `♭VII`, `iv`) cria paisagens cinematográficas sem perder o centro tonal.\n\nDo ponto de vista ergonômico, mestres como Steve Howe e Alex Lifeson revelaram como {{term:drone|cordas soltas em pedal}} combinadas a {{term:harmonico-natural|harmônicos naturais}} e {{term:cluster|clusters}} produzem acordes `add9`, `sus2` e `maj7` com brilho sinfônico usando poucos dedos no braço.',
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
  pioneersAndInfluences: [
    {
      artist: 'King Crimson (Robert Fripp & Greg Lake)',
      period: '1969–1974',
      roleInGenre: 'Arquitetos da métrica quebrada, dissonância e contraste extremo',
      theoreticalImpact:
        'Uniram violões de aço e nylon em baladas sombrias baseadas em {{term:emprestimo-modal}} (`♭VI` e `iv`) com arpejos polirrítmicos em `7/8` e intervalos tensos como o {{term:tritono}}.',
      keyTracks: [
        {
          title: 'Epitaph',
          year: 1969,
          whatToListenFor:
            'Violão de 12 cordas sustentando progressão dramática em Mi menor com descida cromática no baixo.'
        },
        {
          title: 'Frame by Frame',
          year: 1981,
          whatToListenFor:
            'Contraponto de dois violões/guitarras em 7/8 onde uma linha perde propositalmente uma nota por ciclo (deslocamento de fase).'
        }
      ]
    },
    {
      artist: 'Yes (Steve Howe)',
      period: '1971–1977',
      roleInGenre: 'Ponte direta entre o violão clássico barroco e o rock sinfônico',
      theoreticalImpact:
        'Trouxe técnicas de {{term:contraponto}} e {{term:arpejo|arpejos}} eruditos (P-I-M-A), {{term:harmonico-natural|harmônicos naturais}} e trocas rápidas entre 4/4, 3/4 e 7/8 para o centro das faixas de arena.',
      keyTracks: [
        {
          title: 'Roundabout',
          year: 1971,
          whatToListenFor:
            'Introdução acústica que abre com harmônicos naturais na 12ª casa seguidos de arpejo rápido em Mi menor.'
        },
        {
          title: 'Mood for a Day',
          year: 1971,
          whatToListenFor:
            'Peça solo de violão de nylon misturando cadência flamenca (Frígio Dominante) com seções barrocas.'
        }
      ]
    },
    {
      artist: 'Pink Floyd (David Gilmour & Roger Waters)',
      period: '1971–1979',
      roleInGenre: 'Mestres da economia modal e do espaço acústico',
      theoreticalImpact:
        'Provaram que o progressivo não precisa de velocidade: oscilar dois acordes em {{term:modo-dorico}} (`Em9 ↔ A7`) com {{term:dinamica}} respirada e {{term:cluster|clusters}} abertos constrói atmosferas imensas.',
      keyTracks: [
        {
          title: 'Breathe (In the Air)',
          year: 1973,
          whatToListenFor:
            'Abertura com Em9 (cordas soltas) alternando com A7/A13 e desvio climático para Cmaj7 → Bm7 → Fmaj7 → G.'
        },
        {
          title: 'Wish You Were Here',
          year: 1975,
          whatToListenFor:
            'Uso de hammer-ons simples na pentatônica de Sol Maior dentro de acordes abertos com as primas presas em pedal (D e G).'
        }
      ]
    },
    {
      artist: 'Rush (Alex Lifeson)',
      period: '1976–1982',
      roleInGenre: 'Pioneiro dos acordes suspensos com cordas soltas em pedal e 7/8',
      theoreticalImpact:
        'Desenvolveu uma assinatura harmônica usando shapes de F♯m e A deslizados pelo braço enquanto as cordas 1 (E) e 2 (B) permanecem soltas em {{term:drone}}, gerando {{term:acorde-suspenso|acordes suspensos}} e add9.',
      keyTracks: [
        {
          title: 'Closer to the Heart',
          year: 1977,
          whatToListenFor:
            'Dedilhado cristalino de 12 cordas alternando Aadd9, G6 e D/F♯ sobre o brilho contínuo de cordas soltas.'
        },
        {
          title: 'Xanadu',
          year: 1977,
          whatToListenFor:
            'Introdução em 7/8 e 4/4 combinando volume swells com arpejos em Mi Lídio/Mixolídio.'
        }
      ]
    }
  ],
  signatureFretboardLab: {
    title: 'Laboratório de Braço • Mi Dórico & Cordas Soltas em Pedal',
    description:
      'Explore as notas de {{term:modo-dorico|Mi Dórico}} (`E–F♯–G–A–B–C♯–D`) combinadas às cordas 1 (`E4`) e 2 (`B3`) soltas. Repare na nota `C♯` (6ª maior) que dá brilho sofisticado sobre acordes menores.',
    preset: {
      tuningId: 'standard',
      frets: 12,
      rootNote: 'E',
      customPresetLabel: 'Mi Dórico (6M = C♯)',
      highlightNotes: ['E', 'F#', 'G', 'A', 'B', 'C#', 'D'],
      showIntervals: true,
      title: 'Braço Prog • Mi Dórico + Cordas Soltas em Pedal'
    }
  },
  featuredTimeSignature: {
    title: 'Laboratório Prog: Métrica 7/8 (2 + 2 + 3)',
    description:
      'Ouça o pulso assimétrico abaixo. Em vez de contar até sete rapidamente, sinta os três agrupamentos: **UM-dois, UM-dois, UM-dois-três** (também experimente alternar para **5/4** no seletor).',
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
      romanNumerals: 'i9 → ♭VII6/9 → ♭VImaj7 → V7',
      grooveNote:
        'Dedilhe com {{term:pima|P-I-M-A}} deixando as cordas 1 (E) e 2 (B) vibrarem sem abafamento entre os acordes; ataque mais próximo à escala ({{term:sul-tasto}}).',
      bpm: 84,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'As cordas 1 (E4) e 2 (B3) permanecem soltas durante toda a cadência como fio condutor aéreo, enquanto o baixo desce passo a passo de E → D → C → B.',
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
      romanNumerals: 'I → ♭VII → ♭VI → V7',
      grooveNote:
        'Rasgueio firme em semínimas e colcheias perto do cavalete ({{term:sul-ponticello}}) crescendo em {{term:dinamica}} até a resolução no B7.',
      bpm: 88,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'Mesmo partindo de um acorde maior luminoso (E), a cadência importa os graus ♭VII (D) e ♭VI (C) do modo paralelo de Mi menor via {{term:emprestimo-modal}} antes de resolver no V7 (B7).',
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
  trackBreakdowns: [
    {
      artist: 'Pink Floyd',
      track: 'Breathe (In the Air)',
      year: 1973,
      keyAndMeter: 'Mi Dórico • 4/4 lento',
      whyItMatters:
        'Demonstra como dois acordes ricos (`Em9` e `A7`) sustentam uma faixa hipnótica inteira sem pressa, antes de um desvio climático inesperado.',
      musicalAnatomy: [
        'O verso oscila entre i9 (Em9 com F♯ na 4ª corda e G solto formando um cluster suave) e IV7 (A7/A13), expondo a nota característica C♯ do Modo Dórico.',
        'O refrão quebra a estase modal entrando por Cmaj7 (♭VI) → Bm7 → Fmaj7 (acorde napolitano/frígio ♭II) → G → D7(♯9)/D7(♭9) antes de voltar a Em.',
        'O uso de espaço entre os acordes valoriza o decaimento natural das cordas e da ambiência.'
      ],
      interactiveConcept: {
        label: 'Ouvir oscilação Dórica (Em9 ↔ A13 → Cmaj7)',
        bpm: 66,
        midiChords: [
          { label: 'Em9', midiNotes: [40, 47, 54, 55, 59, 64] },
          { label: 'A13', midiNotes: [45, 52, 55, 61, 66] },
          { label: 'Cmaj7', midiNotes: [48, 52, 55, 59, 64] }
        ]
      }
    },
    {
      artist: 'Yes (Steve Howe)',
      track: 'Roundabout',
      year: 1971,
      keyAndMeter: 'Mi Menor • 4/4 (com viradas métricas)',
      whyItMatters:
        'Um dos momentos mais icônicos do violão acústico no rock: abre com harmônicos naturais puros antes de engatar arpejos virtuosos em velocidade.',
      musicalAnatomy: [
        'A introdução isola os parciais da série harmônica na 12ª e 7ª casas sobre Mi menor, criando um efeito de sino antes da entrada da banda.',
        'Os arpejos descendentes combinam cordas presas e soltas em condução contrapontística derivada da técnica clássica P-I-M-A.',
        'A ponte explora acordes suspensos e mudanças de centro tonal antes de retornar ao tema principal.'
      ],
      interactiveConcept: {
        label: 'Ouvir ressonância de harmônicos + Em aberto',
        bpm: 84,
        midiChords: [
          { label: 'Harm. 12 (E–B–G)', midiNotes: [52, 59, 67] },
          { label: 'Em aberto', midiNotes: [40, 47, 52, 55, 59, 64] }
        ]
      }
    },
    {
      artist: 'Rush (Alex Lifeson)',
      track: 'Closer to the Heart',
      year: 1977,
      keyAndMeter: 'Lá Maior / Mixolídio • 4/4 (com seções assimétricas)',
      whyItMatters:
        'Aula prática de como usar duas cordas soltas como pedal contínuo para dar brilho de 12 cordas mesmo em um violão comum.',
      musicalAnatomy: [
        'A progressão inicial A → G → D/F♯ → G mantém notas agudas em comum (E e B/D) ecoando acima do movimento do baixo.',
        'Os acordes evitam pestanas pesadas: formas parciais nas cordas graves e médias permitem que as primas respirem abertas.',
        'A transição para a seção instrumental troca o clima contemplativo por arpejos em dinâmica crescente.'
      ],
      interactiveConcept: {
        label: 'Ouvir cadência com pedal agudo (Aadd9 → G6 → D/F♯)',
        bpm: 82,
        midiChords: [
          { label: 'Aadd9', midiNotes: [45, 52, 57, 61, 64] },
          { label: 'G6', midiNotes: [43, 47, 50, 55, 59, 64] },
          { label: 'D/F♯', midiNotes: [42, 50, 57, 62, 64] }
        ]
      }
    }
  ],
  idiomaticTechniques: [
    {
      name: 'Arpejos Assimétricos em P-I-M-A',
      description:
        'Padrões de 5 ou 7 notas distribuídos entre polegar no baixo e dedos nas primas, permitindo acentuar subdivisões de 2+2+3 com fluidez.',
      linkedChapterId: 'vol-10-ritmo-avancado'
    },
    {
      name: 'Harmônicos Naturais (Trastes 12, 7 e 5)',
      description:
        'Pontuações cristalinas nos nós harmônicos ao final de frases ou sobre acordes suspensos em drone.',
      linkedChapterId: 'vol-01-acustica'
    },
    {
      name: 'Contraste Extremo de Dinâmica',
      description:
        'Passagem controlada do dedilhado quase sussurrado próximo à escala (sul tasto) para rasgueios articulados junto ao cavalete (sul ponticello).',
      linkedChapterId: 'vol-01-timbre-afinacoes'
    },
    {
      name: 'Afinações Alternativas (Drop D e DADGAD)',
      description:
        'Expandem o grave para Ré2 e liberam múltiplas cordas soltas para pedais modais e intervalos abertos de 5ª e 4ª.',
      linkedChapterId: 'vol-01-timbre-afinacoes'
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
