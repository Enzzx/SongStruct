import type { ChordDiagramData, GenreDossier } from '../../types/curriculum';

const BOSSA_CHORDS: ChordDiagramData[] = [
  {
    id: 'bossa-dm9',
    name: 'Dm7(9)',
    fullName: 'Ré Menor com Sétima e Nona',
    rootNote: 'D',
    startFret: 3,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 5, finger: '2', role: 'T', noteLabel: 'D' },
      { string: 4, fret: 3, finger: '1', role: '♭3', noteLabel: 'F' },
      { string: 3, fret: 5, finger: '3', role: '♭7', noteLabel: 'C' },
      { string: 2, fret: 5, finger: '4', role: '9', noteLabel: 'E' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [50, 53, 60, 64],
    description:
      'Voicing clássico de João Gilberto: a 9ª (E) canta no topo enquanto a 5ª justa fica de fora.'
  },
  {
    id: 'bossa-g13',
    name: 'G7(13)',
    fullName: 'Sol Dominante com Décima Terceira',
    rootNote: 'G',
    startFret: 2,
    positions: [
      { string: 6, fret: 3, finger: '1', role: 'T', noteLabel: 'G' },
      { string: 5, fret: 'x' },
      { string: 4, fret: 3, finger: '2', role: '♭7', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '3', role: '3M', noteLabel: 'B' },
      { string: 2, fret: 5, finger: '4', role: '6', noteLabel: 'E' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [43, 53, 59, 64],
    description:
      'Mantém a nota E (2ª corda, casa 5) exatamente imóvel vindo do Dm7(9), movendo apenas o baixo e as vozes centrais.'
  },
  {
    id: 'bossa-db9',
    name: 'D♭7(9)',
    fullName: 'Ré Bemol Dominante (SubV7 de C)',
    rootNote: 'D♭',
    startFret: 2,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 4, finger: '2', role: 'T', noteLabel: 'D♭' },
      { string: 4, fret: 3, finger: '1', role: '3M', noteLabel: 'F' },
      { string: 3, fret: 4, finger: '3', role: '♭7', noteLabel: 'B' },
      { string: 2, fret: 4, finger: '4', role: '9', noteLabel: 'E♭' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [49, 53, 59, 63],
    description:
      'Exatamente a mesma forma de Dm7(9) deslizada 1 casa para trás na 4ª/2ª cordas, com D♭ no baixo preparando Cmaj9.'
  },
  {
    id: 'bossa-cmaj9',
    name: 'C7M(9)',
    fullName: 'Dó com Sétima Maior e Nona',
    rootNote: 'C',
    startFret: 2,
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '2', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '1', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 4, finger: '4', role: '7M', noteLabel: 'B' },
      { string: 2, fret: 3, finger: '3', role: '9', noteLabel: 'D' },
      { string: 1, fret: 'x' }
    ],
    midiNotes: [48, 52, 59, 62],
    description:
      'Deslize D♭7(9) apenas 1 casa para trás (da casa 4 para a casa 3) mantendo o mesmo molde — resolução sedosa!'
  }
];

export const BOSSA_NOVA_MPB_DOSSIER: GenreDossier = {
  id: 'bossa-nova-mpb',
  name: 'Bossa Nova & MPB',
  tagline:
    'A revolução do violão brasileiro: batida sincopada de João Gilberto, tensões de Tom Jobim, afro-sambas e harmonia híbrida mineira.',
  era: 'Final dos anos 1950 – Presente',
  difficultyRange: 'Intermediário → Avançado',
  overview:
    'No final dos anos 1950, a Bossa Nova e a MPB colocaram o violão acústico brasileiro no centro da harmonia mundial. O ponto de virada não foi apenas acrescentar acordes sofisticados, mas transformar o instrumento em uma síntese de bateria e piano: a {{term:batida-bossa}} criada por João Gilberto condensa o surdo no polegar e o tamborim nas puxadas sincopadas de `I-M-A`.\n\nHarmonicamente, este dossiê amarra os **Volumes 5 a 10**: mostra como Tom Jobim apoiou melodias cantáveis sobre {{term:tensoes|extensões (`9ª`, `13ª`, `♯11`)}} e ligou acordes com {{term:dominante-secundario|dominantes secundários}} e {{term:subv7|SubV7}} de baixos cromáticos descendentes — tudo com {{term:shell-voicing|shell voicings}} enxutos que economizam dedos e evitam graves embolados.\n\nNa sequência, Baden Powell expandiu o vocabulário com os {{term:afro-samba|afro-sambas}} e o {{term:contraponto}} erudito, enquanto Milton Nascimento e o Clube da Esquina cruzaram essa sofisticação com {{term:slash-chord|acordes híbridos}} e cordas soltas herdadas do folk e do rock.',
  prerequisiteChapterIds: [
    'vol-05-core',
    'vol-07-core',
    'vol-09-core',
    'vol-10-core',
    'vol-10-contraponto-chord-melody'
  ],
  theoreticalDNA: [
    {
      title: 'Batida Sincopada de Violão Solo',
      summary:
        'Sintetiza o surdo (polegar nos tempos fortes) e o tamborim (puxadas secas de I-M-A em contratempos) em ciclos de dois compassos.',
      linkedChapterId: 'vol-02-core'
    },
    {
      title: 'Shell Voicings, 9ª e 13ª sem Embolar',
      summary:
        'Omite a 5ª justa e mantém 3ª e 7ª no miolo (cordas 4 e 3) para que a 9ª e a 13ª cantem limpas na 2ª corda.',
      linkedChapterId: 'vol-10-core'
    },
    {
      title: 'Cromatismo de SubV7 e Dominantes Secundários',
      summary:
        'Troca saltos de 5ª por baixos descendentes de 1 semitom (Dm9 → D♭9 → C7M9) com suavidade absoluta.',
      linkedChapterId: 'vol-09-core'
    },
    {
      title: 'Acordes Híbridos & Modulações Mineiras',
      summary:
        'O Clube da Esquina expandiu a MPB unindo slash chords (F/G, D/E), cordas soltas e empréstimos modais surpreendentes.',
      linkedChapterId: 'vol-10-nao-tercial'
    }
  ],
  pioneersAndInfluences: [
    {
      artist: 'João Gilberto',
      period: '1958–1977',
      roleInGenre: 'Inventor da batida de Bossa Nova e mestre da síntese rítmico-harmônica',
      theoreticalImpact:
        'Reduziu uma escola de samba inteira ao violão de nylon: o polegar sustentava o pulso do surdo enquanto os dedos I-M-A executavam a {{term:batida-bossa}} com pausas precisas e {{term:shell-voicing|voicings econômicos}} com condução cromática interna.',
      keyTracks: [
        {
          title: 'Chega de Saudade / Bim Bom',
          year: 1958,
          whatToListenFor:
            'O contraste entre o baixo firme e o balanço sincopado seco das puxadas em bloco (sem arpejar).'
        },
        {
          title: 'Desafinado',
          year: 1959,
          whatToListenFor:
            'Caminhos cromáticos de acordes (F7M → G7/F → Gm7 → C7(♭9)) sustentados por movimentos mínimos de dedo.'
        }
      ]
    },
    {
      artist: 'Tom Jobim',
      period: '1958–1994',
      roleInGenre: 'Arquiteto harmônico da MPB moderna (tensões, SubV7 e notas-guia)',
      theoreticalImpact:
        'Construiu melodias que repousam deliberadamente sobre tensões sofisticadas (7M, 9ª, ♯11 e 13ª) apoiadas por cadeias de {{term:dominante-secundario|dominantes secundários}} e {{term:subv7|substitutos trítonos (SubV7)}}.',
      keyTracks: [
        {
          title: 'Garota de Ipanema',
          year: 1962,
          whatToListenFor:
            'Cadência F7M → G7 (II7 lídio) → Gm7 → G♭7(♯11) (SubV7) → F7M e modulação súbita na ponte para F♯7M (meio tom acima!).'
        },
        {
          title: 'Wave',
          year: 1967,
          whatToListenFor:
            'Início em D7M seguido de B♭°7 (diminuto) → Am7 → D7(9) → G7M → Gm6 (iv menor emprestado).'
        }
      ]
    },
    {
      artist: 'Baden Powell',
      period: '1962–1975',
      roleInGenre: 'Ponte entre o violão erudito, o contraponto e os afro-sambas',
      theoreticalImpact:
        'Fundiu a técnica clássica de {{term:contraponto}} com a rítmica dos {{term:afro-samba|afro-sambas}}, usando bordões em ostinato, baixos em {{term:walking-bass}}, modos menores (Dórico/Frígio) e ligados virtuosísticos.',
      keyTracks: [
        {
          title: 'Canto de Ossanha',
          year: 1966,
          whatToListenFor:
            'Linha de baixo hipnótica em Ré menor com alternância modal (Dm → B♭7 → A7) e ataque percussivo do polegar.'
        },
        {
          title: 'Samba em Prelúdio',
          year: 1962,
          whatToListenFor:
            'Contraponto em movimento contrário entre baixo descendente e melodia aguda no violão solo.'
        }
      ]
    },
    {
      artist: 'Milton Nascimento & Lô Borges (Clube da Esquina)',
      period: '1970–1980',
      roleInGenre: 'Revolucionários da harmonia híbrida, slash chords e modulações mineiras',
      theoreticalImpact:
        'Combinaram a sofisticação da Bossa Nova com o folk e o rock progressivo: popularizaram {{term:slash-chord|acordes híbridos}} (`F/G`, `G/A`, `E/F♯`), {{term:cluster|clusters}} com cordas soltas e modulações inesperadas por terça maior/menor.',
      keyTracks: [
        {
          title: 'Tudo Que Você Podia Ser',
          year: 1972,
          whatToListenFor:
            'Alternância de acordes suspensos e híbridos com cordas soltas ressoando como órgão acústico.'
        },
        {
          title: 'Paisagem da Janela',
          year: 1972,
          whatToListenFor:
            'Condução de baixo fluida passando por inversões e acordes com 7M/9 sem perder a naturalidade melódica.'
        }
      ]
    }
  ],
  signatureFretboardLab: {
    title: 'Laboratório de Braço • Mapa de Tensões & Notas-Guia em Dó',
    description:
      'Observe onde moram a **3ª (`E`)**, a **7ª (`B`)**, a **9ª (`D`)** e a **13ª (`A`)** em torno da tônica `C`. Esse mapa explica por que `Dm9 → G13 → Cmaj9` exige movimentos de apenas 1 casa.',
    preset: {
      tuningId: 'standard',
      frets: 12,
      rootNote: 'C',
      customPresetLabel: 'Notas-Guia & Tensões de Cmaj9(13)',
      highlightNotes: ['C', 'E', 'B', 'D', 'A'],
      showIntervals: true,
      title: 'Braço Bossa • Tônica (1), Terça (3M), Sétima (7M), Nona (9) e Décima Terceira (13)'
    }
  },
  featuredTimeSignature: {
    title: 'Laboratório Bossa: Pulso Sincopado em 4/4 (Colcheias)',
    description:
      'Sinta o pulso contínuo e lembre que o polegar marca os tempos `1` e `3` enquanto I-M-A antecipam os acordes nos contratempos.',
    defaultBpm: 112,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4 (Bossa)',
      groupHint: 'P no 1 e 3 • I-M-A sincopado'
    }
  },
  progressions: [
    {
      id: 'bossa-ii-v-subv-i',
      name: 'ii–V–I com Substituto Trítono (SubV7)',
      subtitle: 'Dm7(9) → G7(13) → D♭7(9) → C7M(9)',
      romanNumerals: 'ii9 → V13 → SubV9 → Imaj9',
      grooveNote:
        'Execute a {{term:batida-bossa}}: polegar nos bordões (`5ª` ou `6ª` corda) nos tempos 1 e 3, e puxada seca e equilibrada nas cordas `4–3–2` com I-M-A.',
      bpm: 84,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'Unindo Dm9 e G13 à inserção do {{term:subv7|D♭7(9)}}, as três vozes superiores deslizam exatamente 1 casa para baixo até C7M(9) — essência da elegância jobiniana.',
      chords: [
        {
          label: 'Dm7(9)',
          functionLabel: 'ii9 (Subdominante)',
          description: '9ª (E) no topo com sonoridade aberta.',
          midiNotes: [50, 53, 60, 64],
          beats: 4,
          chordDiagram: BOSSA_CHORDS[0]
        },
        {
          label: 'G7(13)',
          functionLabel: 'V13 (Dominante)',
          description: 'Mantém E (13ª) e movimenta só o núcleo.',
          midiNotes: [43, 53, 59, 64],
          beats: 4,
          chordDiagram: BOSSA_CHORDS[1]
        },
        {
          label: 'D♭7(9)',
          functionLabel: 'SubV9 (Cromático)',
          description: 'Baixo a 1 semitom acima da tônica.',
          midiNotes: [49, 53, 59, 63],
          beats: 4,
          chordDiagram: BOSSA_CHORDS[2]
        },
        {
          label: 'C7M(9)',
          functionLabel: 'Imaj9 (Repouso)',
          description: 'Mesmo molde de D♭9 deslizado 1 casa atrás.',
          midiNotes: [48, 52, 59, 62],
          beats: 4,
          chordDiagram: BOSSA_CHORDS[3]
        }
      ]
    },
    {
      id: 'mpb-clube-da-esquina',
      name: 'Harmonia Aberta Estilo Clube da Esquina',
      subtitle: 'Cmaj7 → F/G → A♭maj7 → G7sus4',
      romanNumerals: 'Imaj7 → IV/V → ♭VImaj7 → V7sus4',
      grooveNote:
        'Dedilhado contínuo {{term:pima|P-I-M-A}} com ataque aveludado próximo à escala ({{term:sul-tasto}}) deixando a 1ª corda respirar.',
      bpm: 78,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      analysis:
        'Combina o acorde híbrido F/G (G9sus4) com uma modulação/empréstimo súbito para A♭maj7 (♭VI), criando a luminosidade melancólica típica da MPB mineira.',
      chords: [
        {
          label: 'Cmaj7',
          functionLabel: 'Imaj7 (Centro)',
          description: 'Abertura lírica com cordas soltas.',
          midiNotes: [48, 52, 55, 59, 64],
          beats: 4
        },
        {
          label: 'F/G',
          functionLabel: 'Híbrido (G9sus4)',
          description: 'Tríade de F sobre baixo G.',
          midiNotes: [43, 53, 57, 60, 64],
          beats: 4
        },
        {
          label: 'A♭maj7',
          functionLabel: '♭VImaj7 (Empréstimo)',
          description: 'Contraste inesperado de terça maior abaixo.',
          midiNotes: [44, 51, 56, 60, 63],
          beats: 4
        },
        {
          label: 'G7sus4',
          functionLabel: 'V7sus4 (Suspensão)',
          description: 'Devolve serenamente a Cmaj7.',
          midiNotes: [43, 50, 53, 55, 60],
          beats: 4
        }
      ]
    }
  ],
  chordsToInspect: BOSSA_CHORDS,
  trackBreakdowns: [
    {
      artist: 'Tom Jobim & João Gilberto',
      track: 'Garota de Ipanema',
      year: 1962,
      keyAndMeter: 'Fá Maior • 4/4 (batida de Bossa Nova)',
      whyItMatters:
        'Uma verdadeira enciclopédia de harmonia em 32 compassos (`AABA`): une acorde lídio (`II7`), `SubV7` e modulação surpresa na ponte.',
      musicalAnatomy: [
        'A seção A abre em F7M e vai para G7 (II7), criando o som lídio luminoso antes de cair em Gm7 → G♭7(♯11) (SubV7) → F7M.',
        'Na ponte (seção B), a música modula abruptamente meio tom acima para F♯7M (G♭7M), percorrendo II–V em tonalidades distantes antes de retornar por Am7 → D7 → Gm7 → C7.',
        'A melodia apoia-se em notas de tensão (9ª e 13ª) enquanto o violão mantém a pulsação serena.'
      ],
      interactiveConcept: {
        label: 'Ouvir cadência de A (F7M → G7 → Gm7 → G♭7 → F7M)',
        bpm: 84,
        midiChords: [
          { label: 'F7M', midiNotes: [41, 48, 53, 57, 64] },
          { label: 'G7(13)', midiNotes: [43, 53, 59, 64] },
          { label: 'Gm7', midiNotes: [43, 50, 53, 58] },
          { label: 'G♭7(♯11)', midiNotes: [42, 52, 58, 60] }
        ]
      }
    },
    {
      artist: 'Baden Powell',
      track: 'Canto de Ossanha',
      year: 1966,
      keyAndMeter: 'Ré Menor • 4/4 (Afro-Samba)',
      whyItMatters:
        'Obra-prima de contraponto rítmico no violão: mostra como um ostinato grave vigoroso sustenta acordes tensos e frases rápidas.',
      musicalAnatomy: [
        'Baseado na célula sincopada do berimbau, o polegar ataca o bordão Ré em ritmo marcado enquanto I-M-A respondem nas agudas.',
        'A harmonia oscila em torno de Dm6/Dm7, B♭7 (♭VI7) e A7(♭9) com uso expressivo de ligados e acentos cruzados.',
        'Ilustra a fusão perfeita entre técnica erudita de mão direita e rítmica afro-brasileira.'
      ],
      interactiveConcept: {
        label: 'Ouvir tensão afro-samba (Dm6 → B♭7 → A7♭9)',
        bpm: 92,
        midiChords: [
          { label: 'Dm6', midiNotes: [50, 57, 59, 65] },
          { label: 'B♭7', midiNotes: [46, 53, 56, 62] },
          { label: 'A7(♭9)', midiNotes: [45, 52, 55, 61, 64] }
        ]
      }
    },
    {
      artist: 'Milton Nascimento & Lô Borges',
      track: 'Tudo Que Você Podia Ser',
      year: 1972,
      keyAndMeter: 'Mi Maior / Dó♯ Menor • 4/4',
      whyItMatters:
        'Define a estética do Clube da Esquina: acordes amplos com cordas soltas, baixos em movimento e modulações inesperadas.',
      musicalAnatomy: [
        'Abusa de cordas 1 e 2 soltas como pedal constante sob voicings de Emaj7, C♯m7 e F♯m11.',
        'Substitui dominantes tradicionais por acordes híbridos (slash chords) que suspendem a sensação de tônica.',
        'A condução melódica entre os baixos evita saltos bruscos mantendo o clima fluido.'
      ],
      interactiveConcept: {
        label: 'Ouvir harmonia mineira com cordas soltas (Emaj7 → A/E → F♯m11)',
        bpm: 78,
        midiChords: [
          { label: 'Emaj7', midiNotes: [40, 47, 52, 56, 59, 63] },
          { label: 'A/E', midiNotes: [40, 45, 52, 57, 61, 64] },
          { label: 'F♯m11', midiNotes: [42, 49, 54, 57, 59, 64] }
        ]
      }
    }
  ],
  idiomaticTechniques: [
    {
      name: 'Batida de Bossa Nova (2 Compassos)',
      description:
        'Polegar marcando tempos 1 e 3 enquanto I-M-A puxam o acorde em bloco nos contratempos com abafamento leve.',
      linkedChapterId: 'vol-02-core'
    },
    {
      name: 'Condução Cromática com SubV7',
      description:
        'Deslizar a mesma forma de tétrade 1 casa para baixo entre V → SubV7 → I (ex: D♭9 → C7M9).',
      linkedChapterId: 'vol-09-core'
    },
    {
      name: 'Voicings com 9ª e 13ª sem 5ª Justa',
      description:
        'Posicionar Tônica, 3ª, 7ª e extensão em 4 cordas limpas para clareza absoluta no nylon ou aço.',
      linkedChapterId: 'vol-10-core'
    },
    {
      name: 'Acordes Híbridos & Walking Bass',
      description:
        'Combinar baixo melódico no polegar com tríades superiores em F/G ou D/E.',
      linkedChapterId: 'vol-10-nao-tercial'
    }
  ],
  exercises: [
    {
      id: 'bossa-ex-batida-ii-v-i',
      title: 'Batida de Bossa Nova em Dm7(9) → G7(13) → D♭7(9) → C7M(9)',
      description:
        'Treine a {{term:batida-bossa}} em ciclos de 2 compassos usando {{term:shell-voicing|voicings com 9ª e 13ª}} e aplicando o {{term:subv7}} D♭7(9) antes de resolver em C7M(9).',
      difficulty: 'avancado',
      linkedChapterIds: ['vol-07-core', 'vol-09-core', 'vol-10-core'],
      sourceDossierId: 'bossa-nova-mpb',
      bpmRange: [88, 120],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4 (Bossa)'
      },
      tabSnippet: [
        '    Dm7(9)          G7(13)          D♭7(9)          C7M(9)',
        'B|--5---5---5-------5---5---5-------4---4---4-------3---3---3----|',
        'G|--5---5---5-------4---4---4-------4---4---4-------4---4---4----|',
        'D|--3---3---3-------3---3---3-------3---3---3-------2---2---2----|',
        'A|--5-------5-----------------------4-------4-------3-------3----|',
        'E|------------------3-------3------------------------------------|',
        '    P+A e 2 e P 4 e P+A e 2 e P 4 e ... (puxadas secas de I-M-A)'
      ],
      practiceChecklist: [
        'Mantenha o polegar nos tempos 1 e 3 com regularidade enquanto I-M-A tocam nos contratempos.',
        'Na transição D♭7(9) → C7M(9), apenas deslize a forma 1 casa para trás sem levantar os dedos.',
        'Ataque com a polpa perto da escala (sul tasto) para obter o timbre redondo típico do estilo.'
      ]
    },
    {
      id: 'bossa-ex-hybrid-clube',
      title: 'Dedilhado Clube da Esquina (Cmaj7 → F/G → A♭maj7 → G7sus4)',
      description:
        'Pratique a troca fluida entre {{term:slash-chord|acordes híbridos}} e empréstimo modal (`A♭maj7`) usando P-I-M-A contínuo.',
      difficulty: 'intermediario',
      linkedChapterIds: ['vol-05-core', 'vol-10-nao-tercial'],
      sourceDossierId: 'bossa-nova-mpb',
      bpmRange: [66, 88],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4'
      },
      tabSnippet: [
        '    Cmaj7         F/G           A♭maj7        G7sus4',
        'e|------0-------------0-------------3-------------1------|',
        'B|----0---0---------1---1---------4---4---------1---1----|',
        'G|--0-------0-----2-------2-----5-------5-----0-------0--|',
        'D|--2-------------3-------------5-------------3----------|',
        'A|--3----------------------------------------------------|',
        'E|----------------3-------------4-------------3----------|'
      ],
      practiceChecklist: [
        'Deixe as cordas agudas soarem ligadas entre Cmaj7 e F/G.',
        'Ouça com atenção o salto dramático para A♭maj7 mantendo o dedilhado uniforme.'
      ]
    }
  ]
};
