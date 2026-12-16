import type { ChordDiagramData, GenreDossier } from '../../types/curriculum';

const ROCK_CHORDS: ChordDiagramData[] = [
  {
    id: 'rock-d5-dropd',
    name: 'D5 (Drop D)',
    fullName: 'Power Chord de Ré com 1 dedo (Afinação Drop D)',
    rootNote: 'D',
    tuningId: 'drop-d',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'D' },
      { string: 5, fret: 0, role: '5J', noteLabel: 'A' },
      { string: 4, fret: 0, role: 'T', noteLabel: 'D' },
      { string: 3, fret: 2, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '2', role: 'T', noteLabel: 'D' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [38, 45, 50, 57, 62],
    description:
      'Sem a 3ª maior/menor (F♯/F), este acorde soa enorme e neutro — pronto para receber riffs modais ou cromáticos.'
  },
  {
    id: 'rock-cadd9-mixo',
    name: 'Cadd9 (♭VII)',
    fullName: 'Dó com Nona na cadência Mixolídia de Ré',
    rootNote: 'C',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '2', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '1', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 0, role: '5J', noteLabel: 'G' },
      { string: 2, fret: 3, finger: '3', role: '9', noteLabel: 'D' },
      { string: 1, fret: 0, role: '3M', noteLabel: 'E' }
    ],
    midiNotes: [48, 52, 55, 62, 64],
    description:
      'Grau ♭VII clássico do rock britânico e do grunge, mantendo o pedal Ré (D) na 2ª corda.'
  },
  {
    id: 'rock-open-g-riff',
    name: 'G / C (Open G)',
    fullName: 'Forma de Keith Richards na afinação Open G',
    rootNote: 'G',
    tuningId: 'open-g',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 0, role: 'T', noteLabel: 'G' },
      { string: 4, fret: 2, finger: '2', role: '6', noteLabel: 'E' },
      { string: 3, fret: 0, role: 'T', noteLabel: 'G' },
      { string: 2, fret: 1, finger: '1', role: 'sus4', noteLabel: 'C' },
      { string: 1, fret: 0, role: '5J', noteLabel: 'D' }
    ],
    midiNotes: [43, 52, 55, 60, 62],
    description:
      'Basta aplicar os dedos 1 e 2 na forma de Am7 sobre a afinação Open G para obter instantaneamente o som clássico de C/G.'
  }
];

export const ROCK_CLASSICO_ALT_DOSSIER: GenreDossier = {
  id: 'rock-classico-alt',
  name: 'Rock Clássico & Alternativo',
  tagline:
    'Riffs em Open G e Drop D, energia modal (Mixolídio ♭VII), cromatismo grunge e conduções de vozes não-óbvias no violão.',
  era: 'Final dos anos 1960 – Anos 2000',
  difficultyRange: 'Intermediário',
  overview:
    'Longe de ser apenas um gênero de guitarra distorcida em alto volume, grande parte do Rock Clássico e do Rock Alternativo nasceu diretamente no violão de aço: das linhas acústicas de Jimmy Page em `DADGAD` e dos riffs de Keith Richards em `Open G` até os arranjos crus de Seattle e as rearmonizações melancólicas do Radiohead.\n\nEste dossiê conecta os **Volumes 4 a 9** mostrando por que o rock rompeu com a cadência perfeita tradicional (`V7 → I`): usando {{term:power-chord|power chords}} neutros (sem terça), {{term:modo-mixolidio|cadências Mixolídias (`♭VII → IV → I`)}} e blocos de {{term:emprestimo-modal}} (`♭III`, `♭VI`), você ganha liberdade para mover formas pesadas pelo braço sem choques desagradáveis.\n\nNa esfera rítmica e estrutural, o gênero mostra como {{term:afinacao-aberta|Drop D e Open G}} multiplicam o alcance grave e como {{term:compasso-impar|métricas ímpares}} (`5/4`, `6/4`, `7/8`) podem soar naturais e cativantes dentro de uma canção de rock.',
  prerequisiteChapterIds: [
    'vol-04-core',
    'vol-06-core',
    'vol-08-core',
    'vol-09-core'
  ],
  theoreticalDNA: [
    {
      title: 'Cadência Mixolídia (I – ♭VII – IV)',
      summary:
        'Troca o dominante tradicional V7 pela força modal do acorde ♭VII (ex: D → C → G), evitando a solenidade clássica para criar energia contínua de rock.',
      linkedChapterId: 'vol-08-core'
    },
    {
      title: 'Power Chords & Cromatismo Grunge',
      summary:
        'Usa acordes sem terça (1–5) para mover raízes por fora do campo harmônico (ex: E → G → A → C ou descidas cromáticas em Drop D) sem choques de 3M/♭3.',
      linkedChapterId: 'vol-03-consonancia'
    },
    {
      title: 'Afinações Open G e Drop D',
      summary:
        'Open G elimina a 6ª corda grave e facilita ataques sincopados de Keith Richards; Drop D libera riffs pesados de um dedo e pedais em Ré.',
      linkedChapterId: 'vol-01-timbre-afinacoes'
    },
    {
      title: 'Métricas Ímpares & Condução Não-Óbvia',
      summary:
        'O rock alternativo e o grunge incorporam 5/4 e 7/4 naturalmente dentro de refrões e riffs, além de empréstimo modal sombrio.',
      linkedChapterId: 'vol-10-ritmo-avancado'
    }
  ],
  pioneersAndInfluences: [
    {
      artist: 'Led Zeppelin (Jimmy Page)',
      period: '1968–1979',
      roleInGenre: 'Fusão de folk acústico em afinações alternativas com peso modal',
      theoreticalImpact:
        'Trouxe {{term:afinacao-aberta|DADGAD}} e ligados folk para o rock pesado, explorando {{term:modo-mixolidio|Mixolídio}}, {{term:frigio-dominante}} e {{term:drone|cordas soltas em pedal}} sobre riffs sincopados.',
      keyTracks: [
        {
          title: 'Over the Hills and Far Away',
          year: 1973,
          whatToListenFor:
            'Introdução acústica de 12 cordas baseada em hammer-ons/pull-offs em Sol e Ré antes da explosão da banda.'
        },
        {
          title: 'Kashmir',
          year: 1975,
          whatToListenFor:
            'Afinação DADGAD com polirritmia 3 sobre 4 (guitarra subindo cromaticamente em ciclos de 3 tempos contra bateria em 4/4).'
        }
      ]
    },
    {
      artist: 'The Rolling Stones (Keith Richards)',
      period: '1969–1978',
      roleInGenre: 'Mestre dos riffs sincopados em Open G derivados do blues',
      theoreticalImpact:
        'Adotou a afinação {{term:afinacao-aberta|Open G}} (frequentemente com 5 cordas sem a 6ª grave) para tocar o acorde maior reto e ornamentar a 4ª e a 6ª maior com dois dedos — criando a marca rítmica do rock setentista.',
      keyTracks: [
        {
          title: 'Honky Tonk Women / Brown Sugar',
          year: 1969,
          whatToListenFor:
            'Ataque sincopado alternando a tríade de Sol aberta com a suspensão C/G (dedos 1 e 2).'
        },
        {
          title: 'Wild Horses',
          year: 1971,
          whatToListenFor:
            'Diálogo rico entre violão de 12 cordas em afinação padrão e guitarra afinada em Nashville/Open G.'
        }
      ]
    },
    {
      artist: 'Nirvana & Soundgarden',
      period: '1991–1996',
      roleInGenre: 'Cromatismo grunge, Drop D e compassos ímpares no mainstream',
      theoreticalImpact:
        'Combinaram {{term:power-chord|power chords}} móveis, {{term:emprestimo-modal}} cru (`I → ♭III → IV → ♭VI`) e afinação `Drop D`, enquanto o Soundgarden levou {{term:compasso-impar|métricas de 5/4 e 7/4}} para hits de rádio.',
      keyTracks: [
        {
          title: 'About a Girl / All Apologies (Nirvana)',
          year: 1989,
          whatToListenFor:
            'Alternância crua de Em ↔ G (I ↔ ♭III) no violão e riff melódico em Drop D.'
        },
        {
          title: 'Fell on Black Days / Spoonman (Soundgarden)',
          year: 1994,
          whatToListenFor:
            'Compassos 6/4 e 7/4 soando completamente naturais e pesados em Drop D.'
        }
      ]
    },
    {
      artist: 'Radiohead (Thom Yorke & Jonny Greenwood)',
      period: '1995–2007',
      roleInGenre: 'Condução de vozes sofisticada, tensões sombrias e alternância acústica',
      theoreticalImpact:
        'Aplicaram {{term:conducao-de-vozes}}, {{term:inversao|inversões}} incomuns, acordes diminutos de passagem e empréstimos modais (`iv` menor e `♭II`) sobre violões rítmicos altamente detalhados.',
      keyTracks: [
        {
          title: 'Paranoid Android',
          year: 1997,
          whatToListenFor:
            'Violão abrindo em Cm → Cm/B♭ → G7/B → F/A com linha de baixo cromática e mudança posterior para 7/8.'
        },
        {
          title: 'Fake Plastic Trees',
          year: 1995,
          whatToListenFor:
            'Uso expressivo de F♯m11 e Asus2 com cordas agudas presas em pedal sobre progressão simples.'
        }
      ]
    }
  ],
  signatureFretboardLab: {
    title: 'Laboratório de Braço • Ré Mixolídio em Drop D',
    description:
      'Veja o mapa de {{term:modo-mixolidio|Ré Mixolídio}} (`D–E–F♯–G–A–B–C`) na afinação `Drop D` (`D–A–D–G–B–E`). Note a nota `C` (7ª menor) na 5ª corda casa 3 e 2ª corda casa 1 sobre o bordão Ré solto.',
    preset: {
      tuningId: 'drop-d',
      frets: 12,
      rootNote: 'D',
      customPresetLabel: 'Ré Mixolídio (♭7 = C) em Drop D',
      highlightNotes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C'],
      showIntervals: true,
      title: 'Braço Rock • Ré Mixolídio em Afinação Drop D'
    }
  },
  featuredTimeSignature: {
    title: 'Laboratório Alt-Rock: Compasso 5/4 (3 + 2)',
    description:
      'Treine o groove ímpar característico do rock alternativo moderno sentindo cinco semínimas divididas em **UM-dois-três, UM-dois**.',
    defaultBpm: 104,
    timeSignature: {
      presetKey: '5/4',
      numerator: 5,
      denominator: 4,
      accents: [2, 0, 0, 1, 0],
      label: '5/4 (Ímpar)',
      groupHint: '3 + 2'
    }
  },
  progressions: [
    {
      id: 'rock-mixolydian-classic',
      name: 'Cadência Mixolídia Clássica (I – ♭VII – IV)',
      subtitle: 'D → Cadd9 → G → D',
      romanNumerals: 'I → ♭VIIadd9 → IV → I',
      grooveNote:
        'Ataque firme de palheta com acentuação no contratempo antes de `Cadd9` e `G`, preservando a 2ª corda na casa 3 como pivô.',
      bpm: 102,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'O acorde Cadd9 (♭VII de Ré) substitui o dominante A, gerando energia aberta de hino rock sem fechamento acadêmico.',
      chords: [
        {
          label: 'D',
          functionLabel: 'I (Tônica Mixolídia)',
          description: 'Base firme em Ré Maior.',
          midiNotes: [50, 57, 62, 66],
          beats: 4
        },
        {
          label: 'Cadd9',
          functionLabel: '♭VII (Semitom abaixo da 8ª)',
          description: 'Traz a nota C natural (♭7 de Ré).',
          midiNotes: [48, 52, 55, 62, 64],
          beats: 4,
          chordDiagram: ROCK_CHORDS[1]
        },
        {
          label: 'G',
          functionLabel: 'IV (Subdominante)',
          description: 'Abertura antes de voltar a D.',
          midiNotes: [43, 47, 50, 55, 62, 67],
          beats: 4
        },
        {
          label: 'D5 (Drop D)',
          functionLabel: 'I5 (Peso no retorno)',
          description: 'Power chord cheio sem terça.',
          midiNotes: [38, 45, 50, 57, 62],
          beats: 4,
          chordDiagram: ROCK_CHORDS[0]
        }
      ]
    },
    {
      id: 'rock-grunge-chromatic',
      name: 'Cromatismo Grunge / Alternativo (Empréstimo de ♭III e ♭VI)',
      subtitle: 'E5 → G → A → C',
      romanNumerals: 'I5 → ♭III → IV → ♭VI',
      grooveNote:
        'Abafamento percussivo (palm mute / abafamento de mão esquerda) nas semicolcheias entre acordes cheios com {{term:dinamica}} agressiva.',
      bpm: 98,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'Conecta quatro raízes da pentatônica menor de Mi (`E–G–A–C`) transformadas em acordes maiores ou power chords — som sombrio e pesado típico dos anos 1990.',
      chords: [
        {
          label: 'E5',
          functionLabel: 'I5 (Centro neutro)',
          description: 'Power chord sem terça.',
          midiNotes: [40, 47, 52],
          beats: 4
        },
        {
          label: 'G',
          functionLabel: '♭III (Empréstimo)',
          description: 'Salto de 3ª menor para cima.',
          midiNotes: [43, 47, 50, 55, 59, 67],
          beats: 4
        },
        {
          label: 'A',
          functionLabel: 'IV (Subdominante)',
          description: 'Subida diatônica firme.',
          midiNotes: [45, 52, 57, 61, 64],
          beats: 4
        },
        {
          label: 'C',
          functionLabel: '♭VI (Tensão Grunge)',
          description: 'Cromatismo dramático antes de cair em E5.',
          midiNotes: [48, 52, 55, 60, 64],
          beats: 4
        }
      ]
    }
  ],
  chordsToInspect: ROCK_CHORDS,
  trackBreakdowns: [
    {
      artist: 'Led Zeppelin',
      track: 'Over the Hills and Far Away',
      year: 1973,
      keyAndMeter: 'Sol Maior / Ré Mixolídio • 4/4',
      whyItMatters:
        'Demonstra a transição perfeita entre o violão acústico ornamental com ligados rápidos e o peso de riffs rítmicos em banda.',
      musicalAnatomy: [
        'O motivo inicial explora hammer-ons e pull-offs rápidos nas cordas 3 e 4 sobre formas abertas de G e D.',
        'A cadência evita resolução óbvia usando acordes abertos de C/G e Dsus4 para suspender o pulso antes do refrão.',
        'A mão direita precisa de precisão rítmica em semicolcheias para que os ligados soem no mesmo volume das notas palhetadas.'
      ],
      interactiveConcept: {
        label: 'Ouvir cadência folk-rock (G → Dsus4 → C/G → D)',
        bpm: 96,
        midiChords: [
          { label: 'G', midiNotes: [43, 47, 50, 55, 62, 67] },
          { label: 'Dsus4', midiNotes: [50, 57, 62, 67] },
          { label: 'Cadd9', midiNotes: [48, 52, 55, 62, 67] }
        ]
      }
    },
    {
      artist: 'Soundgarden',
      track: 'Fell on Black Days',
      year: 1994,
      keyAndMeter: 'Mi Menor / Drop D • Compasso 6/4',
      whyItMatters:
        'Um exemplo marcante de como um compasso ímpar/estendido (6/4) e acordes com cordas abafadas criam peso emocional sem parecer exercício matemático.',
      musicalAnatomy: [
        'Divide o ciclo de 6 tempos de forma orgânica com arpejo grave pesado na entrada e retorno suspenso.',
        'Explora a tensão entre notas cromáticas descendentes no meio do acorde enquanto o baixo sustenta a tônica.',
        'O contraste dinâmico entre a base contida do verso e a explosão do refrão segue o conceito clássico do rock alternativo.'
      ],
      interactiveConcept: {
        label: 'Ouvir tensão cromática grunge (Em → Em(maj7) → Em7)',
        bpm: 80,
        midiChords: [
          { label: 'Em', midiNotes: [40, 47, 52, 55, 59, 64] },
          { label: 'Em(maj7)', midiNotes: [40, 47, 51, 55, 59, 64] },
          { label: 'Em7', midiNotes: [40, 47, 50, 55, 59, 64] }
        ]
      }
    },
    {
      artist: 'Radiohead',
      track: 'Paranoid Android',
      year: 1997,
      keyAndMeter: 'Dó Menor / Lá Menor • 4/4 e 7/8',
      whyItMatters:
        'Mostra o violão acústico conduzindo uma harmonia quase barroca com baixos descendentes antes de mergulhar em seções de 7/8.',
      musicalAnatomy: [
        'A linha inicial combina Cm → Cm/B♭ → G7/B → F/A (linha de baixo C → B♭ → B → A) com condução de vozes cirúrgica.',
        'Cada acorde mantém notas internas próximas para que a passagem entre blocos distantes soe inevitável.',
        'A segunda metade transiciona para um ostinato em 7/8 que amplifica a tensão dramática da faixa.'
      ],
      interactiveConcept: {
        label: 'Ouvir linha de baixo barroca (Cm → Gm/B♭ → G7/B)',
        bpm: 82,
        midiChords: [
          { label: 'Cm', midiNotes: [48, 55, 60, 63] },
          { label: 'Gm/B♭', midiNotes: [46, 55, 58, 62] },
          { label: 'G7/B', midiNotes: [47, 53, 55, 62] }
        ]
      }
    }
  ],
  idiomaticTechniques: [
    {
      name: 'Riffs de Um Dedo em Drop D',
      description:
        'Pressionar as cordas 6, 5 e 4 na mesma casa para mover power chords velozes com máximo peso grave.',
      linkedChapterId: 'vol-01-timbre-afinacoes'
    },
    {
      name: 'Ornamento Keith Richards em Open G',
      description:
        'Aplicar forma de Am7 parcial (4ª corda casa 2 + 2ª corda casa 1) sobre Open G solto com síncope firme.',
      linkedChapterId: 'vol-01-timbre-afinacoes'
    },
    {
      name: 'Power Chords + Empréstimo Modal (♭III / ♭VI / ♭VII)',
      description:
        'Construir riffs pesados usando raízes da pentatônica menor transformadas em acordes maiores ou neutros.',
      linkedChapterId: 'vol-09-core'
    },
    {
      name: 'Métricas Ímpares em Contexto Rock (5/4 e 7/8)',
      description:
        'Sentir riffs assimétricos como somas naturais de grupos de 2 e 3 tempos.',
      linkedChapterId: 'vol-10-ritmo-avancado'
    }
  ],
  exercises: [
    {
      id: 'rock-ex-dropd-mixo',
      title: 'Riff Mixolídio em Drop D (D5 – C5 – G5)',
      description:
        'Afine a 6ª corda em Ré (`Drop D`) e toque os {{term:power-chord|power chords}} com pestana de um dedo usando {{term:sincope}} firme no tempo 2 e contratempo do 3.',
      difficulty: 'intermediario',
      linkedChapterIds: ['vol-01-timbre-afinacoes', 'vol-08-core'],
      sourceDossierId: 'rock-classico-alt',
      bpmRange: [88, 120],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      tabSnippet: [
        '    D5 (solto)       C5 (casa 10)   G5 (casa 5)    D5',
        'G|--2---2------------------------------------------|',
        'D|--0---0------------10--10---------5---5----------|',
        'A|--0---0------------10--10---------5---5----------|',
        'D|--0---0---0-0------10--10---------5---5--3h5-0---|'
      ],
      practiceChecklist: [
        'Use o dedo indicador deitado nas cordas 6, 5 e 4 nas casas 10 (C5) e 5 (G5), mantendo as primas abafadas.',
        'Ataque o ligado 3h5 na 6ª corda solta com firmeza antes de retornar a D5.'
      ]
    },
    {
      id: 'rock-ex-5-4-riff',
      title: 'Levada Alternativa em 5/4 (3 + 2)',
      description:
        'Pratique a progressão `Em → G → A` em {{term:compasso-impar}} de 5/4 dividindo o ciclo em 3 tempos em Em e 2 tempos entre G e A.',
      difficulty: 'intermediario',
      linkedChapterIds: ['vol-09-core', 'vol-10-ritmo-avancado'],
      sourceDossierId: 'rock-classico-alt',
      bpmRange: [84, 116],
      timeSignature: {
        presetKey: '5/4',
        numerator: 5,
        denominator: 4,
        accents: [2, 0, 0, 1, 0],
        label: '5/4 (3+2)',
        groupHint: '3 + 2'
      },
      tabSnippet: [
        '    Em (tempos 1-2-3)     G (4)     A (5)',
        'e|--0---0---0-------------3---------0-----|',
        'B|--0---0---0-------------3---------2-----|',
        'G|--0---0---0-------------0---------2-----|',
        'D|--2---2---2-------------0---------2-----|',
        'A|--2---2---2-------------2---------0-----|',
        'E|--0---0---0-------------3---------------|'
      ],
      practiceChecklist: [
        'Marque claramente a divisão 1-2-3 (Em) | 1-2 (G → A) antes de acelerar.',
        'Mantenha o braço direito fluido sem pausar entre o tempo 5 (A) e o tempo 1 (Em).'
      ]
    }
  ]
};
