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
    'Como afinações alternativas, cadências Mixolídias (♭VII), power chords sem terça e métricas ímpares redefiniram o peso do violão e da guitarra.',
  era: 'Final dos anos 1960 – Anos 2000',
  difficultyRange: 'Intermediário',
  prerequisiteChapterIds: [
    'vol-04-core',
    'vol-06-core',
    'vol-08-core',
    'vol-09-core'
  ],
  definingTraits: [
    'Substitui a cadência solene `V7 → I` pela força modal do acorde `♭VII` ({{term:modo-mixolidio|Mixolídio}}), gerando energia circular sem fechamento acadêmico.',
    'Usa {{term:power-chord|power chords}} neutros (sem terça) para mover raízes da pentatônica menor livremente pelo braço.',
    'Adota {{term:afinacao-aberta|Open G}} (Keith Richards) e `Drop D` (Led Zeppelin / grunge) para multiplicar peso grave e velocidade de riffs.',
    'Incorpora {{term:emprestimo-modal}} sombrio (`♭III`, `♭VI`, `Em(maj7)`) e {{term:compasso-impar|compassos ímpares}} (`5/4`, `6/4`, `7/8`) dentro da canção rock.'
  ],
  blocks: [
    {
      type: 'section-heading',
      eraTag: 'Ato I · 1968–1978',
      title: 'Da Herança do Blues ao Peso Modal: Jimmy Page e Keith Richards',
      subtitle:
        'Por que abandonar a cadência V7 → I e explorar Open G, DADGAD e o acorde ♭VII deu ao rock sua sonoridade aberta.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Apesar de associado a amplificadores saturados em estádios, grande parte da espinha dorsal do Rock Clássico foi escrita no violão de aço — em quartos de hotel ou casas de campo, antes de qualquer bateria entrar no estúdio. O problema estético enfrentado por guitarristas britânicos no fim dos anos 1960 era claro: o rock primitivo dos anos 1950 repetia a forma exata de 12 compassos do blues, enquanto o pop usava o ciclo `I–vi–IV–V` herdado das baladas. Como soar grandioso, rústico e elétrico ao mesmo tempo?',
        'Keith Richards encontrou parte da resposta ao remover a 6ª corda e adotar a afinação {{term:afinacao-aberta|Open G}} (`G–D–G–B–D`): apenas tocando as cordas soltas, ele já tinha o acorde de Sol Maior completo, deixando os dedos 1 e 2 livres para martelar uma forma parcial de `Am7` (`C/G`) em ataques sincopados cortantes. Já Jimmy Page, no Led Zeppelin, trouxe {{term:afinacao-aberta|DADGAD}} e ligados do folk britânico para dentro do rock pesado, fundindo {{term:drone|bordões soltos}}, {{term:modo-mixolidio|cadências Mixolídias}} e até {{term:frigio-dominante}} sobre riffs de grande impacto.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Led Zeppelin',
      track: 'Over the Hills and Far Away',
      year: 1973,
      keyAndMeter: 'Sol Maior / Ré Mixolídio · 4/4',
      whatToNotice:
        'Repare na transição perfeita entre o violão acústico de 12 cordas com {{term:hammer-on|hammer-ons}} rápidos em `G` e `D` e o peso rítmico da banda entrando sobre uma cadência que evita a resolução acadêmica tradicional.',
      linkedChapterId: 'vol-08-core',
      audioConcept: {
        label: 'Ouvir cadência folk-rock (G → Dsus4 → Cadd9)',
        bpm: 96,
        midiChords: [
          { label: 'G', midiNotes: [43, 47, 50, 55, 62, 67] },
          { label: 'Dsus4', midiNotes: [50, 57, 62, 67] },
          { label: 'Cadd9', midiNotes: [48, 52, 55, 62, 67] }
        ]
      }
    },
    {
      type: 'contrast-callout',
      title: 'Por que I → ♭VII → IV soa "rock" e não "balada pop"?',
      vsGenre: 'Pop Diatônico Tradicional',
      explanation:
        'Na escala maior comum (Volume 5), o VII grau tem tríade diminuta e o V grau (`A7` em Ré) traz a sensível `Dó♯` que puxa o ouvido com elegância escolar de volta para Ré. O rock troca esse `A7` pelo acorde `♭VII` (`C` ou `Cadd9`, trazendo `Dó` natural do {{term:modo-mixolidio|modo Mixolídio}}). Sem o trítono clássico pedindo repouso, a progressão `D → C → G → D` gira em ciclo heroico e incansável.',
      linkedChapterId: 'vol-08-core'
    },
    {
      type: 'prose',
      paragraphs: [
        'No braço interativo abaixo, colocamos o violão em `Drop D` (abaixando apenas a 6ª corda de Mi para Ré) e destacamos todas as notas de **Ré Mixolídio**. Clique nas casas da 5ª corda (casa 3 = `C`, a 7ª menor) e escute contra a 6ª corda solta (`D`) para reconhecer imediatamente o DNA harmônico de centenas de clássicos do rock.'
      ]
    },
    {
      type: 'fretboard',
      preset: {
        tuningId: 'drop-d',
        frets: 12,
        rootNote: 'D',
        customPresetLabel: 'Ré Mixolídio (♭7 = C) em Drop D',
        highlightNotes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C'],
        showIntervals: true,
        title: 'Braço Rock · Ré Mixolídio em Afinação Drop D'
      }
    },
    {
      type: 'section-heading',
      eraTag: 'Ato II · Anos 1990 (Seattle)',
      title: 'A Revolução Grunge: Power Chords Cromáticos, Drop D e Métricas Ímpares',
      subtitle:
        'Como Nirvana e Soundgarden usaram a neutralidade da quinta justa para transformar a pentatônica menor em progressões sombrias.'
    },
    {
      type: 'prose',
      paragraphs: [
        'No início dos anos 1990, o rock alternativo de Seattle rejeitou o virtuosismo polido do rock oitentista e voltou ao som cru de garagem — muitas vezes composto diretamente em violões surrados com 6ª corda em `Drop D`. A ferramenta teórica central dessa onda é o {{term:power-chord}}: um acorde formado apenas pela Tônica e pela 5ª justa (`1–5`), omitindo completamente a terça (`3M` ou `♭3`).',
        'Por que omitir a terça muda tudo? Porque um acorde sem terça não é nem maior nem menor — é neutro e estável ({{term:consonancia}} perfeita de razão `3:2`). Isso permite ao compositor pegar as notas soltas da {{term:pentatonica}} menor de Mi (`E – G – A – C`) e transformá-las diretamente em acordes pesados (`E5 → G → A → C`) via {{term:emprestimo-modal}}, ignorando por completo as regras do campo harmônico diatônico. Paralelamente, o Soundgarden mostrou que {{term:compasso-impar|compassos ímpares}} (`5/4`, `6/4`, `7/4`) em `Drop D` podiam soar pesados e naturais nas rádios.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Soundgarden',
      track: 'Fell on Black Days',
      year: 1994,
      keyAndMeter: 'Mi Menor / Drop D · Compasso 6/4',
      whatToNotice:
        'Note como a linha interna cromática (`Em → Em(maj7) → Em7`) cria claustrofobia e melancolia sem usar acordes complicados, dentro de um ciclo de 6 tempos que flui com peso natural.',
      linkedChapterId: 'vol-09-core',
      audioConcept: {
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
      type: 'prose',
      paragraphs: [
        'Compare na prática as duas faces harmônicas do gênero: primeiro, a cadência Mixolídia aberta do Rock Clássico (`D → Cadd9 → G → D5`); em seguida, a progressão cromática sombria do Grunge (`E5 → G → A → C`), tocando os acordes cheios com palhetadas firmes e observando o salto dramático de `C` (`♭VI`) de volta a `E5`.'
      ]
    },
    {
      type: 'progression',
      title: 'As Duas Engrenagens do Rock: Mixolídio Clássico vs. Cromatismo Grunge',
      progressions: [
        {
          id: 'rock-mixolydian-classic',
          name: 'Cadência Mixolídia Clássica (I – ♭VII – IV)',
          subtitle: 'D → Cadd9 → G → D5',
          romanNumerals: 'I → ♭VIIadd9 → IV → I5',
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
            'O acorde `Cadd9` (`♭VII` de Ré) substitui o dominante `A`, gerando energia aberta de hino rock sem fechamento acadêmico.',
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
      ]
    },
    {
      type: 'section-heading',
      eraTag: 'Ato III · Final dos anos 1990–2000',
      title: 'A Sofisticação Alternativa: Radiohead e a Condução de Vozes no Violão',
      subtitle:
        'Quando o violão rítmico incorporou baixos barrocos, inversões tensas e métricas assimétricas.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Na virada dos anos 1990 para os 2000, bandas como o Radiohead mostraram que o rock alternativo não precisava ficar preso a *power chords* brutos para soar inquietante. Thom Yorke e Jonny Greenwood recuperaram a {{term:conducao-de-vozes}} quase barroca — com {{term:inversao|baixos cromáticos descendentes}}, acordes diminutos de passagem e extensões suspensas (`F♯m11`, `Asus2`) tocadas com pegada nervosa no violão de aço.',
        'Além disso, a alternância brusca entre `4/4` e seções em `5/4` ou `7/8` passou a ser usada como recurso narrativo para criar ansiedade e alívio dentro da mesma faixa. Use o metrônomo abaixo em `5/4` (`3 + 2`) para sentir como cinco semínimas se organizam naturalmente em **UM-dois-três, UM-dois** antes de testar o Raio-X dos acordes e os exercícios práticos do gênero.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Radiohead',
      track: 'Paranoid Android',
      year: 1997,
      keyAndMeter: 'Dó Menor / Lá Menor · 4/4 e 7/8',
      whatToNotice:
        'Abertura conduzida pelo violão acústico (`Cm → Gm/B♭ → G7/B`) desenhando uma linha de baixo cirúrgica antes de mergulhar num ostinato cortante em `7/8`.',
      linkedChapterId: 'vol-10-ritmo-avancado',
      audioConcept: {
        label: 'Ouvir linha de baixo barroca (Cm → Gm/B♭ → G7/B)',
        bpm: 82,
        midiChords: [
          { label: 'Cm', midiNotes: [48, 55, 60, 63] },
          { label: 'Gm/B♭', midiNotes: [46, 55, 58, 62] },
          { label: 'G7/B', midiNotes: [47, 53, 55, 62] }
        ]
      }
    },
    {
      type: 'metronome',
      title: 'Laboratório Alt-Rock · Compasso 5/4 (3 + 2)',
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
    {
      type: 'chord-xray',
      title: 'Raio-X dos Voicings Característicos (Drop D, Mixolídio e Open G)',
      chords: ROCK_CHORDS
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
