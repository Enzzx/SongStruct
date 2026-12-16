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
    'Como o violão brasileiro condensou uma escola de samba na mão direita e transformou tensões de 9ª, 13ª e SubV7 em canção íntima.',
  era: 'Final dos anos 1950 – Presente',
  difficultyRange: 'Intermediário → Avançado',
  prerequisiteChapterIds: [
    'vol-05-core',
    'vol-07-core',
    'vol-09-core',
    'vol-10-core',
    'vol-10-contraponto-chord-melody'
  ],
  definingTraits: [
    'Condensa uma bateria inteira no violão solo: polegar sustenta o surdo nos tempos fortes enquanto `I-M-A` puxam acordes secos nos contratempos ({{term:batida-bossa}}).',
    'Omite a 5ª justa e privilegia {{term:shell-voicing|shell voicings}} de 4 cordas para que tensões (`9ª`, `13ª`, `♯11`) soem limpas sem embolar o grave.',
    'Substitui saltos óbvios de quinta por baixos cromáticos de 1 semitom via {{term:subv7}} (`Dm9 → D♭9 → C7M9`) e {{term:dominante-secundario|dominantes secundários}}.',
    'Expande-se na MPB posterior por meio dos {{term:afro-samba|afro-sambas}} contrapontísticos e dos {{term:slash-chord|acordes híbridos}} com cordas soltas do Clube da Esquina.'
  ],
  blocks: [
    {
      type: 'section-heading',
      eraTag: 'Ato I · 1958–1959',
      title: 'João Gilberto e a Síntese Percussiva no Apartamento',
      subtitle:
        'Por que reduzir o volume do samba foi a condição técnica para a harmonia de acordes densos caber dentro do violão.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Até meados dos anos 1950, o samba no Brasil vivia principalmente do formato grandioso de rádio e orquestras de gafieira, marcado por metais altos e percussão pesada. Quando um grupo de jovens cariocas começou a se reunir em apartamentos pequenos de Copacabana para cantar baixinho — fugindo do exagero operístico do samba-canção — surgiu um problema acústico imediato: como preservar o balanço inconfundível do samba sem uma bateria de dez percussionistas atrás do cantor?',
        'A solução genial de João Gilberto foi reinventar a mão direita do violão de nylon. Na {{term:batida-bossa}}, o polegar assume o papel grave e constante do surdo (marcando os tempos 1 e 3 com rigor quase mecânico), enquanto os dedos indicador, médio e anelar puxam as cordas centrais juntos, em blocos secos e sincopados que imitam o tamborim. Ao parar de arpejar e controlar exatamente a duração de cada puxada com abafamentos sutis, João limpou o espaço sonoro para que acordes ricos em notas de tensão não virassem um borrão.'
      ]
    },
    {
      type: 'contrast-callout',
      title: 'Bossa Nova vs. Samba Tradicional de Roda / Partido-Alto',
      vsGenre: 'Samba Tradicional',
      explanation:
        'O samba tradicional apoia-se no rasgueio vigoroso ou no {{term:walking-bass|bordão melódico}} do violão de 7 cordas sobre {{term:triade|tríades}} e tétrades simples, com grande volume percussivo. A Bossa Nova baixa a dinâmica ({{term:sul-tasto}}), suprime o excesso de notas nos acordes por meio de {{term:shell-voicing|shell voicings}} enxutos (sem 5ª justa e quase sem cordas soltas) e transfere a complexidade para a densidade harmônica e a precisão milimétrica da {{term:sincope}} em blocos.',
      linkedChapterId: 'vol-02-core'
    },
    {
      type: 'prose',
      paragraphs: [
        'Antes de entrar nos acordes, sinta a divisão rítmica no metrônomo abaixo em `112 BPM`: o polegar bate firme apenas no `1` e no `3`, enquanto `I-M-A` puxam nos contratempos criando o balanço característico de dois compassos.'
      ]
    },
    {
      type: 'metronome',
      title: 'Laboratório Bossa · Pulso Sincopado (Polegar no 1 e 3)',
      defaultBpm: 112,
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4 (Bossa)',
        groupHint: 'P no 1 e 3 · I-M-A sincopado'
      }
    },
    {
      type: 'section-heading',
      eraTag: 'Ato II · 1958–1967',
      title: 'Tom Jobim: Notas-Guia, Tensões e o Deslize Cromático do SubV7',
      subtitle:
        'Como transformar movimentos de apenas 1 casa na mão esquerda na assinatura harmônica mais sofisticada da canção popular.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Se João Gilberto criou o motor rítmico, Antônio Carlos Jobim deu à Bossa Nova sua arquitetura harmônica monumental — costurando diretamente os conteúdos dos **Volumes 7, 9 e 10**. Em vez de escrever melodias presas à tônica e à quinta, Tom apoiava frases cantáveis sobre a sétima maior (`7M`), a nona (`9`), a décima primeira aumentada (`♯11`) e a décima terceira (`13`), tratadas não como dissonâncias passageiras, mas como cores de repouso ({{term:tensoes}}).',
        'No violão, tocar uma tétrade com 9ª ou 13ª exigiria seis dedos se tentássemos manter todas as notas da escala. A saída ergonômica está nos {{term:shell-voicing|shell voicings}}: você omite a 5ª justa (que pouco define a qualidade do acorde) e posiciona a 3ª e a 7ª nas cordas centrais (`4ª` e `3ª`), liberando a `2ª` corda para cantar a 9ª ou a 13ª com clareza cristalina. Observe no braço abaixo onde moram essas notas-guia em torno de `C`: todas estão separadas por apenas 1 ou 2 casas.'
      ]
    },
    {
      type: 'fretboard',
      preset: {
        tuningId: 'standard',
        frets: 12,
        rootNote: 'C',
        customPresetLabel: 'Notas-Guia & Tensões de Cmaj9(13)',
        highlightNotes: ['C', 'E', 'B', 'D', 'A'],
        showIntervals: true,
        title: 'Braço Bossa · Tônica (1), Terça (3M), Sétima (7M), Nona (9) e Décima Terceira (13)'
      }
    },
    {
      type: 'listening-cue',
      artist: 'Tom Jobim & João Gilberto',
      track: 'Garota de Ipanema',
      year: 1962,
      keyAndMeter: 'Fá Maior · 4/4 (batida de Bossa Nova)',
      whatToNotice:
        'A seção A abre em `F7M`, segue para `G7(13)` ({{term:modo-lidio|II7 Lídio}}) e cai por {{term:subv7}} (`Gm7 → G♭7(♯11) → F7M`), antes da ponte modular abruptamente meio tom acima para `F♯7M`.',
      linkedChapterId: 'vol-09-core',
      audioConcept: {
        label: 'Ouvir cadência de A (F7M → G7 → Gm7 → G♭7)',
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
      type: 'prose',
      paragraphs: [
        'Essa economia de movimento fica evidente quando inserimos o {{term:subv7}} na cadência `ii–V–I`. Ao passar de `Dm7(9)` para `G7(13)`, a nota `E` no topo permanece imóvel; e se substituirmos ou seguirmos `G7` por `D♭7(9)` antes de `C7M(9)`, basta deslizar exatamente a mesma forma de mão esquerda 1 casa para trás. Inspecione os diagramas e ouça o resultado na primeira progressão do player abaixo.'
      ]
    },
    {
      type: 'chord-xray',
      title: 'Raio-X dos Voicings Jobinianos (Sem 5ª Justa)',
      chords: BOSSA_CHORDS
    },
    {
      type: 'section-heading',
      eraTag: 'Ato III · 1962–Presente',
      title: 'Baden Powell, Clube da Esquina e a Expansão da MPB',
      subtitle:
        'Dos afro-sambas contrapontísticos em Ré menor às modulações mineiras com acordes híbridos e cordas soltas.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Enquanto a primeira geração da Bossa Nova lapidava a elegância intimista de salão, Baden Powell abriu uma nova vertente nos anos 1960 ao cruzar sua formação erudita de violão solo com os ritmos rurais e rituais afro-brasileiros. Nos {{term:afro-samba|afro-sambas}} escritos com Vinicius de Moraes, o violão volta a ganhar ataque feroz de polegar, linhas em {{term:contraponto}} e bordões graves em ostinato — como na célula de berimbau de *Canto de Ossanha*, onde `Dm6`, `B♭7` e `A7(♭9)` giram sobre o Ré grave.',
        'Poucos anos depois, no início da década de 1970, Milton Nascimento, Lô Borges e Toninho Horta fundaram o **Clube da Esquina** em Minas Gerais e realizaram uma síntese improvável: somaram a sofisticação harmônica da Bossa Nova à liberdade das cordas soltas do folk e do rock britânico. Em vez de evitar cordas soltas como fazia João Gilberto, a escola mineira usou {{term:slash-chord|acordes híbridos}} (`F/G`, `A/E`), {{term:cluster|clusters}} ressonantes e modulações inesperadas por terça maior (`Cmaj7 → A♭maj7`).'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Baden Powell',
      track: 'Canto de Ossanha',
      year: 1966,
      keyAndMeter: 'Ré Menor · 4/4 (Afro-Samba)',
      whatToNotice:
        'Observe como o ostinato grave do polegar sustenta a tensão modal de `Dm6 → B♭7 → A7(♭9)` com ataque percussivo firme e ligados ágeis.',
      linkedChapterId: 'vol-06-core',
      audioConcept: {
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
      type: 'listening-cue',
      artist: 'Milton Nascimento & Lô Borges',
      track: 'Tudo Que Você Podia Ser',
      year: 1972,
      keyAndMeter: 'Mi Maior / Dó♯ Menor · 4/4',
      whatToNotice:
        'As cordas 1 e 2 soltas (`E` e `B`) soam como pedal contínuo sob `Emaj7`, `A/E` e `F♯m11`, criando o timbre arejado e monumental da harmonia mineira.',
      linkedChapterId: 'vol-10-nao-tercial',
      audioConcept: {
        label: 'Ouvir harmonia mineira (Emaj7 → A/E → F♯m11)',
        bpm: 78,
        midiChords: [
          { label: 'Emaj7', midiNotes: [40, 47, 52, 56, 59, 63] },
          { label: 'A/E', midiNotes: [40, 45, 52, 57, 61, 64] },
          { label: 'F♯m11', midiNotes: [42, 49, 54, 57, 59, 64] }
        ]
      }
    },
    {
      type: 'prose',
      paragraphs: [
        'Ouça lado a lado no player abaixo os dois polos dessa tradição brasileira: a cadência sedosa `Dm7(9) → G7(13) → D♭7(9) → C7M(9)` da Bossa Nova clássica e a progressão híbrida `Cmaj7 → F/G → A♭maj7 → G7sus4` inspirada no Clube da Esquina.'
      ]
    },
    {
      type: 'progression',
      title: 'Da Bossa Carioca à Harmonia Aberta Mineira',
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
            'Unindo `Dm9` e `G13` à inserção do {{term:subv7|D♭7(9)}}, as três vozes superiores deslizam exatamente 1 casa para baixo até `C7M(9)` — essência da elegância jobiniana.',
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
            'Combina o acorde híbrido `F/G` (`G9sus4`) com empréstimo súbito para `A♭maj7` (`♭VI`), criando a luminosidade melancólica típica da MPB mineira.',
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
      ]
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
