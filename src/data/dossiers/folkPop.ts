import type { ChordDiagramData, GenreDossier } from '../../types/curriculum';

const FOLK_CHORDS: ChordDiagramData[] = [
  {
    id: 'folk-cadd9',
    name: 'Cadd9',
    fullName: 'Dó com Nona Adicionada (pivô no dedo 3 e 4)',
    rootNote: 'C',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '2', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '1', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 0, role: '5J', noteLabel: 'G' },
      { string: 2, fret: 3, finger: '3', role: '9', noteLabel: 'D' },
      { string: 1, fret: 3, finger: '4', role: '5J', noteLabel: 'G' }
    ],
    midiNotes: [48, 52, 55, 62, 67],
    description:
      'Mantém as notas D e G presas nas duas primas — troca instantânea a partir de G e Em7 com dois dedos-pivô.'
  },
  {
    id: 'folk-gb',
    name: 'G/B',
    fullName: 'Sol Maior em 1ª Inversão (ponte C → Am)',
    rootNote: 'G',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 2, finger: '1', role: '3M', noteLabel: 'B' },
      { string: 4, fret: 0, role: '5J', noteLabel: 'D' },
      { string: 3, fret: 0, role: 'T', noteLabel: 'G' },
      { string: 2, fret: 3, finger: '3', role: '5J', noteLabel: 'D' },
      { string: 1, fret: 3, finger: '4', role: 'T', noteLabel: 'G' }
    ],
    midiNotes: [47, 50, 55, 62, 67],
    description:
      'Conecta o baixo de C (5ª corda, casa 3) até Am (5ª corda solta) criando uma linha descendente melódica.'
  },
  {
    id: 'folk-dsus4',
    name: 'Dsus4',
    fullName: 'Ré Suspenso com Quarta',
    rootNote: 'D',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 0, role: 'T', noteLabel: 'D' },
      { string: 3, fret: 2, finger: '1', role: '5J', noteLabel: 'A' },
      { string: 2, fret: 3, finger: '3', role: 'T', noteLabel: 'D' },
      { string: 1, fret: 3, finger: '4', role: 'sus4', noteLabel: 'G' }
    ],
    midiNotes: [50, 57, 62, 67],
    description:
      'Alternar D → Dsus4 → D → Dsus2 cria movimento melódico interno sobre um acorde parado.'
  },
  {
    id: 'folk-fm-borrowed',
    name: 'Fm (iv)',
    fullName: 'Fá Menor emprestado em Dó Maior',
    rootNote: 'F',
    positions: [
      { string: 6, fret: 1, finger: '1', role: 'T', noteLabel: 'F' },
      { string: 5, fret: 3, finger: '3', role: '5J', noteLabel: 'C' },
      { string: 4, fret: 3, finger: '4', role: 'T', noteLabel: 'F' },
      { string: 3, fret: 1, finger: '1', role: '♭3', noteLabel: 'A♭' },
      { string: 2, fret: 1, finger: '1', role: '5J', noteLabel: 'C' },
      { string: 1, fret: 1, finger: '1', role: 'T', noteLabel: 'F' }
    ],
    barres: [{ fret: 1, fromString: 6, toString: 1, finger: '1' }],
    midiNotes: [41, 48, 53, 56, 60, 65],
    description:
      'Empréstimo modal clássico do pop (IV → iv → I): o A♭ traz nostalgia imediata antes de resolver em C.'
  }
];

export const FOLK_POP_DOSSIER: GenreDossier = {
  id: 'folk-pop',
  name: 'Folk & Pop Acústico',
  tagline:
    'A arte de transformar tríades simples, dedos-pivô, baixos caminhantes e ligados sutis em canções memoráveis ao violão.',
  era: 'Anos 1960 – Presente',
  difficultyRange: 'Iniciante → Intermediário',
  overview:
    'O Folk e o Pop Acústico são o laboratório perfeito para consolidar tudo o que construímos nos **Volumes 1 a 5**: mostram na prática que você não precisa de dezenas de cifras raras para emocionar, desde que controle o pêndulo da mão direita, os ornamentos sutis dentro dos acordes abertos e a condução melódica do polegar.\n\nHistoricamente, o ressurgimento do violão folk nos anos 1960 transformou o instrumento de acompanhamento de estúdio em voz principal das canções de protesto e autorais — primeiro através das tríades diretas e {{term:hammer-on|hammer-ons}} rítmicos de Bob Dylan e Neil Young, depois pela explosão polifônica do {{term:fingerpicking}} britânico e das {{term:afinacao-aberta|afinações abertas}} de Joni Mitchell.\n\nNo campo harmônico, bandas como os Beatles provaram que é possível inserir {{term:inversao|inversões}} elegantes (`C → G/B → Am`), acordes suspensos e toques de {{term:emprestimo-modal}} (`iv` menor) mantendo o som completamente acessível e cantável.',
  prerequisiteChapterIds: [
    'vol-01-core',
    'vol-02-core',
    'vol-03-core',
    'vol-04-core',
    'vol-05-core'
  ],
  theoreticalDNA: [
    {
      title: 'Tríades Diatônicas Ornamentadas (add9 / sus2 / sus4)',
      summary:
        'Em vez de tocar blocos estáticos, o violão folk levanta e martela dedos isolados dentro de C, G e D para criar pequenas melodias internas.',
      linkedChapterId: 'vol-03-core'
    },
    {
      title: 'Baixos Melódicos & Inversões',
      summary:
        'Conecta acordes da tonalidade (I → V/3ª → vi → IV) usando inversões como G/B e D/F♯ para que o polegar desenhe uma escala contínua.',
      linkedChapterId: 'vol-03-inversoes-triades'
    },
    {
      title: 'Capotraste & Afinação DADGAD',
      summary:
        'Eleva a tessitura do violão para acomodar a voz ou reorganiza as cordas soltas em Dsus4 para dedilhados hipnóticos.',
      linkedChapterId: 'vol-05-core'
    },
    {
      title: 'Empréstimo Modal Acessível (IV → iv → I)',
      summary:
        'Introduz o acorde menor no 4º grau (ex: Fm dentro de Dó Maior) como assinatura emocional imediata em refrões pop.',
      linkedChapterId: 'vol-09-core'
    }
  ],
  pioneersAndInfluences: [
    {
      artist: 'Bob Dylan & Neil Young',
      period: '1962–1979',
      roleInGenre: 'Narrativa lírica sobre tríades diatônicas, hammer-ons e dinâmica de palheta',
      theoreticalImpact:
        'Consolidaram o uso de {{term:campo-harmonico|I–IV–V–vi}} abertos com {{term:hammer-on|hammer-ons}} rítmicos na 4ª e 3ª cordas (especialmente em G, C e D) e controle de {{term:dinamica}} alternando baixos destacados com rasgueios cheios.',
      keyTracks: [
        {
          title: 'Blowin’ in the Wind (Bob Dylan)',
          year: 1963,
          whatToListenFor:
            'Economia absoluta em 3 acordes (I–IV–V) com levada constante em pêndulo e clareza vocal.'
        },
        {
          title: 'Harvest Moon / Heart of Gold (Neil Young)',
          year: 1972,
          whatToListenFor:
            'Ataque firme no baixo antes da batida aberta (bass-strum) e uso de D6/Em7 com cordas soltas.'
        }
      ]
    },
    {
      artist: 'Joni Mitchell',
      period: '1968–1976',
      roleInGenre: 'Revolucionária das afinações abertas e acordes suspensos/quartais',
      theoreticalImpact:
        'Usou mais de cinquenta {{term:afinacao-aberta|afinações alternativas}} (`Open D`, `Open G`, `C–G–D–F–A–D`) para fugir das tríades óbvias do violão, gerando {{term:acorde-suspenso|acordes suspensos}} e extensões de 9ª/11ª impossíveis na afinação padrão.',
      keyTracks: [
        {
          title: 'Big Yellow Taxi',
          year: 1970,
          whatToListenFor:
            'Afinação aberta em Mi Maior (E–B–E–G♯–B–E) com pestanas retas e síncope percussiva brilhante.'
        },
        {
          title: 'A Case of You',
          year: 1971,
          whatToListenFor:
            'Textura etérea de dulcimer e violão destacando quartas, nonas e baixos em movimento oblíquo.'
        }
      ]
    },
    {
      artist: 'Nick Drake & Bert Jansch',
      period: '1965–1972',
      roleInGenre: 'Mestres do fingerpicking polifônico e da afinação DADGAD',
      theoreticalImpact:
        'Fundiram o {{term:fingerpicking}} britânico com {{term:afinacao-aberta|DADGAD}} e afinações modais, criando linhas independentes entre polegar alternado e dedos agudos que soam como duas vozes simultâneas.',
      keyTracks: [
        {
          title: 'Blackwaterside (Bert Jansch)',
          year: 1966,
          whatToListenFor:
            'Afinação Drop D / DADGAD com ornamentos rápidos (pull-offs) e drone constante nos bordões.'
        },
        {
          title: 'Pink Moon (Nick Drake)',
          year: 1972,
          whatToListenFor:
            'Afinação alternativa (CGCFCE) com batida intimista de polegar/dedos criando harmonia suspensa.'
        }
      ]
    },
    {
      artist: 'The Beatles (Lennon & McCartney)',
      period: '1964–1970',
      roleInGenre: 'Arquitetos da melodia pop, baixos descendentes e empréstimo modal',
      theoreticalImpact:
        'Popularizaram a condução em linha contrária entre violão e melodia, o uso de {{term:inversao|baixos descendentes}} (`C → G/B → Am → Am/G`) e acordes de {{term:emprestimo-modal}} (`iv` menor e `♭VII`) dentro de canções acústicas.',
      keyTracks: [
        {
          title: 'Blackbird',
          year: 1968,
          whatToListenFor:
            'Duas vozes em movimento contrário/paralelo (baixo na 5ª/6ª corda + melodia na 2ª corda) com a 3ª corda G solta em pedal.'
        },
        {
          title: 'In My Life / Here Comes the Sun',
          year: 1965,
          whatToListenFor:
            'Empréstimo modal do iv menor e uso brilhante do capotraste na 7ª casa sobre shapes de D Maior.'
        }
      ]
    }
  ],
  signatureFretboardLab: {
    title: 'Laboratório de Braço • Afinação DADGAD para Folk Acústico',
    description:
      'Experimente o mapa de `DADGAD` (`D–A–D–G–A–D`). Toque as cordas soltas para ouvir o acorde `Dsus4` natural e explore as notas da escala de Ré Maior/Mixolídio deslizando com um ou dois dedos.',
    preset: {
      tuningId: 'dadgad',
      frets: 12,
      rootNote: 'D',
      customPresetLabel: 'Notas de Ré Maior em DADGAD',
      highlightNotes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
      showIntervals: false,
      title: 'Braço Folk • Afinação DADGAD (Cordas Soltas + Escala de Ré)'
    }
  },
  featuredTimeSignature: {
    title: 'Laboratório Folk: Pêndulo Contínuo em 4/4',
    description:
      'Treine o movimento constante do braço direito em colcheias (baixo–cima), acentuando levemente o tempo 1 e respirando nos contratempos.',
    defaultBpm: 88,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4 (Quaternário)',
      groupHint: '1 - 2 - 3 - 4'
    }
  },
  progressions: [
    {
      id: 'folk-descending-bass',
      name: 'Baixo Descendente Clássico do Folk/Pop',
      subtitle: 'C → G/B → Am → G → F → G',
      romanNumerals: 'I → V6 → vi → I/5 → IV → V',
      grooveNote:
        'Ataque o bordão da tônica/inversão no tempo 1 com o polegar e preencha os tempos 2–4 com {{term:fingerpicking}} leve ou batida em pêndulo.',
      bpm: 84,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'O baixo caminha passo a passo pela escala de Dó Maior (C → B → A → G → F) transformando uma sequência simples de acordes em uma linha melódica fluida.',
      chords: [
        {
          label: 'C',
          functionLabel: 'I (Baixo C)',
          description: 'Fundamental na 5ª corda, casa 3.',
          midiNotes: [48, 52, 55, 60, 64],
          beats: 4
        },
        {
          label: 'G/B',
          functionLabel: 'V6 (Baixo B)',
          description: '1ª inversão descendo 1 semitom no baixo.',
          midiNotes: [47, 50, 55, 62, 67],
          beats: 4,
          chordDiagram: FOLK_CHORDS[1]
        },
        {
          label: 'Am',
          functionLabel: 'vi (Baixo A)',
          description: '5ª corda solta prolongando a descida.',
          midiNotes: [45, 52, 57, 60, 64],
          beats: 4
        },
        {
          label: 'F (ou Fm)',
          functionLabel: 'IV (Chegada grave)',
          description: 'Apoio subdominante pronto para resolver via G.',
          midiNotes: [41, 48, 53, 57, 60, 65],
          beats: 4
        }
      ]
    },
    {
      id: 'folk-pivots-add9',
      name: 'Cadeia com Dedos-Pivô (add9 & sus4)',
      subtitle: 'G → Cadd9 → Em7 → Dsus4',
      romanNumerals: 'I → IVadd9 → vi7 → Vsus4',
      grooveNote:
        'Mantenha os dedos 3 e 4 ancorados nas casas 3 das cordas 1 e 2; use {{term:sincope}} suave antecipando o Dsus4 no contratempo do 4.',
      bpm: 92,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'As notas D e G nas cordas agudas atuam como cola harmônica entre todos os quatro acordes, garantindo trocas velozes e sonoridade ampla.',
      chords: [
        {
          label: 'G',
          functionLabel: 'I (Tônica)',
          description: 'Dedos 3 e 4 fixos na 3ª casa (D e G).',
          midiNotes: [43, 47, 50, 55, 62, 67],
          beats: 4
        },
        {
          label: 'Cadd9',
          functionLabel: 'IVadd9',
          description: 'Basta descer os dedos 1 e 2 uma corda.',
          midiNotes: [48, 52, 55, 62, 67],
          beats: 4,
          chordDiagram: FOLK_CHORDS[0]
        },
        {
          label: 'Em7',
          functionLabel: 'vi7',
          description: 'Abertura suave mantendo D (♭7) no topo.',
          midiNotes: [40, 47, 50, 55, 62, 67],
          beats: 4
        },
        {
          label: 'Dsus4',
          functionLabel: 'Vsus4',
          description: 'Quarta suspensa G puxando de volta para F♯/G.',
          midiNotes: [50, 57, 62, 67],
          beats: 4,
          chordDiagram: FOLK_CHORDS[2]
        }
      ]
    }
  ],
  chordsToInspect: FOLK_CHORDS,
  trackBreakdowns: [
    {
      artist: 'The Beatles',
      track: 'Blackbird',
      year: 1968,
      keyAndMeter: 'Sol Maior • 4/4 (com compassos de 2/4 e 3/4)',
      whyItMatters:
        'Um arranjo solo completo usando apenas duas notas móveis simultâneas e a 3ª corda solta (`G`) como pedal constante.',
      musicalAnatomy: [
        'A abertura sobe com formas de décima (G → Am7 → G/B) onde o baixo na 6ª/5ª corda e a melodia na 2ª corda caminham juntos enquanto a 3ª corda solta preenche o meio.',
        'Na sequência cromática ascendente no braço (casas 3 a 12), o desenho alterna entre terças maiores e menores em movimento paralelo e contrário.',
        'A mão direita combina toques simultâneos de polegar + indicador com alternância rápida na 3ª corda.'
      ],
      interactiveConcept: {
        label: 'Ouvir abertura em décimas (G → Am7 → G/B → G)',
        bpm: 88,
        midiChords: [
          { label: 'G', midiNotes: [43, 55, 59] },
          { label: 'Am7', midiNotes: [45, 55, 60] },
          { label: 'G/B', midiNotes: [47, 55, 62] },
          { label: 'G (8ª)', midiNotes: [55, 67, 71] }
        ]
      }
    },
    {
      artist: 'Neil Young',
      track: 'Harvest Moon',
      year: 1992,
      keyAndMeter: 'Ré Maior (Drop D) • 4/4 fluido',
      whyItMatters:
        'Prova como abaixar apenas a 6ª corda para Ré (`Drop D`) permite que uma progressão simples respire com peso orquestral.',
      musicalAnatomy: [
        'A introdução usa harmônicos naturais e um riff em terças sobre o bordão Ré solto (D2).',
        'A base alterna Em7/D → A7sus4/D → D mantendo o grave em Ré como âncora quase o tempo todo.',
        'A levada leve de palheta destaca os graves no tempo 1 e deixa as primas soarem como pinceladas nos tempos 2–4.'
      ],
      interactiveConcept: {
        label: 'Ouvir pedal Drop D (Em7/D → A7sus4/D → D)',
        bpm: 80,
        midiChords: [
          { label: 'Em7/D', midiNotes: [38, 47, 50, 55, 59, 64] },
          { label: 'A7sus4/D', midiNotes: [38, 45, 50, 55, 57, 64] },
          { label: 'D', midiNotes: [38, 45, 50, 57, 62, 66] }
        ]
      }
    },
    {
      artist: 'Nick Drake',
      track: 'Pink Moon',
      year: 1972,
      keyAndMeter: 'Fá / Dó (afinação aberta) • 4/4 íntimo',
      whyItMatters:
        'Mostra o impacto de usar uma afinação aberta e silêncios limpos para criar um clima hipnótico com apenas violão e voz.',
      musicalAnatomy: [
        'A afinação rebaixada favorece ressonância profunda nos bordões e intervalos abertos de 4ª e 5ª sem pestanas.',
        'O movimento de mão direita alterna ataques suaves com a polpa dos dedos, enfatizando a dinâmica íntima (sul tasto).',
        'Pequenas suspensões e retornos à tônica criam sensação cíclica hipnótica.'
      ],
      interactiveConcept: {
        label: 'Ouvir atmosfera suspensa com cordas abertas',
        bpm: 74,
        midiChords: [
          { label: 'Cadd9', midiNotes: [48, 52, 55, 62, 67] },
          { label: 'Fmaj7', midiNotes: [41, 48, 53, 57, 64] }
        ]
      }
    }
  ],
  idiomaticTechniques: [
    {
      name: 'Ornamentação Interna com Hammer-On',
      description:
        'Martelar a 4ª ou 3ª corda dentro de formas abertas (C, G, Am, D) criando linhas melódicas sem interromper o ritmo.',
      linkedChapterId: 'vol-06-core'
    },
    {
      name: 'Dedos-Pivô para Trocas Rápidas',
      description:
        'Fixar dedos 3 e 4 nas casas 3 das cordas 1 e 2 ao transitar entre G, Cadd9, Em7 e Dsus4.',
      linkedChapterId: 'vol-03-core'
    },
    {
      name: 'Fingerpicking Alternado (Travis Picking)',
      description:
        'Polegar alternando bordões em semínimas enquanto indicador e médio sincopam as notas agudas.',
      linkedChapterId: 'vol-02-core'
    },
    {
      name: 'Uso Estratégico do Capotraste',
      description:
        'Preservar o timbre aberto de C ou G ao adaptar músicas para qualquer tom vocal.',
      linkedChapterId: 'vol-05-core'
    }
  ],
  exercises: [
    {
      id: 'folk-ex-descending-bass',
      title: 'Baixo Descendente Folk (C → G/B → Am → F)',
      description:
        'Toque a linha de baixo caminhante em 4/4 usando o padrão de {{term:fingerpicking}} com o polegar destacando a nota mais grave de cada acorde.',
      difficulty: 'iniciante',
      linkedChapterIds: ['vol-02-core', 'vol-03-inversoes-triades'],
      sourceDossierId: 'folk-pop',
      bpmRange: [68, 92],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      tabSnippet: [
        '    C             G/B           Am            F',
        'e|------0-------------3-------------0-------------1-----|',
        'B|----1---1---------3---3---------1---1---------1---1---|',
        'G|--0-------0-----0-------0-----2-------2-----2-------2-|',
        'D|------------------------------------------------------|',
        'A|--3-------------2-------------0-----------------------|',
        'E|--------------------------------------------1---------|'
      ],
      practiceChecklist: [
        'Ouça claramente a descida C (5ª casa 3) → B (5ª casa 2) → A (5ª solta) → F (6ª casa 1).',
        'Mantenha os dedos I-M-A leves para não abafar o som do polegar.',
        'Experimente adicionar um hammer-on 0h2 na 4ª corda durante o acorde de C.'
      ]
    },
    {
      id: 'folk-ex-pivots-strum',
      title: 'Levada Sincopada com Pivôs (G → Cadd9 → Em7 → Dsus4)',
      description:
        'Execute a batida pop em pêndulo mantendo os dedos 3 e 4 ancorados na 3ª casa das cordas 1 e 2 e experimentando o {{term:hammer-on}} na transição.',
      difficulty: 'iniciante',
      linkedChapterIds: ['vol-03-core', 'vol-05-core'],
      sourceDossierId: 'folk-pop',
      bpmRange: [76, 104],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      tabSnippet: [
        '    G         Cadd9     Em7       Dsus4',
        'e|--3---------3---------3---------3---|',
        'B|--3---------3---------3---------3---|',
        'G|--0---------0---------0---------2---|',
        'D|--0---------2---------2---------0---|',
        'A|--2---------3---------2-------------|',
        'E|--3-------------------0-------------|'
      ],
      practiceChecklist: [
        'Não levante os dedos 3 e 4 durante todas as quatro trocas de acorde.',
        'Mantenha o antebraço direito em movimento constante de sobe e desce mesmo nas pausas da levada.'
      ]
    }
  ]
};
