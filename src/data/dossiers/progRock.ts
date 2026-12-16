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
    'Como compassos ímpares (7/8 e 5/4), empréstimo modal épico e cordas soltas em pedal transformaram o violão em pequena orquestra de câmara.',
  era: 'Final dos anos 1960 – Presente',
  difficultyRange: 'Intermediário → Avançado',
  prerequisiteChapterIds: [
    'vol-01-core',
    'vol-02-core',
    'vol-05-core',
    'vol-08-core',
    'vol-09-core',
    'vol-10-ritmo-avancado'
  ],
  definingTraits: [
    'Abandona o formato verso–refrão de 3 minutos por suítes em múltiplos atos e {{term:dinamica|contrastes dinâmicos extremos}} entre violão íntimo e banda.',
    'Quebra a simetria previsível do `4/4` com {{term:compasso-impar|métricas assimétricas}} (`7/8 = 2+2+3`, `5/4 = 3+2`) sentidas como células rítmicas orgânicas.',
    'Usa {{term:drone|cordas soltas em pedal}} (`E4` e `B3`) sob shapes móveis para gerar {{term:cluster|clusters}} e extensões (`Em9`, `D6/9`, `Cmaj7`) sem pestanas pesadas.',
    'Explora {{term:emprestimo-modal}} épico (`I → ♭VII → ♭VI → V7`) e oscilações modais pacientes (como `Em9 ↔ A13` em Mi Dórico).'
  ],
  blocks: [
    {
      type: 'section-heading',
      eraTag: 'Ato I · 1969–1974',
      title: 'A Ruptura do 4/4: King Crimson e o Violão como Tensão Arquitetônica',
      subtitle:
        'Por que bandas britânicas buscaram o contraponto erudito, o trítono e compassos assimétricos para expandir os limites da canção rock.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Por volta de 1969, parte da cena rock britânica começou a sentir que o formato de três minutos — verso, refrão, solo de blues de 12 compassos, refrão final — havia se tornado estreito demais para expressar atmosferas literárias, fantásticas ou sombrias. O movimento que ficou conhecido como **Rock Progressivo** não queria simplesmente tocar mais rápido: queria substituir a forma cíclica curta pela narrativa em suítes, importando do repertório clássico e do jazz modal o senso de desenvolvimento em capítulos.',
        'Surpreendentemente para quem só lembra de sintetizadores e guitarras distorcidas, o **violão** (de 6 e de 12 cordas, aço ou nylon) foi o instrumento-chave dessa estética. Em faixas inaugurais do King Crimson como *Epitaph*, o violão de aço sustenta baixos dramáticos descendentes e {{term:emprestimo-modal}} sombrio (`♭VI` e `iv`), enquanto em trabalhos posteriores Robert Fripp levou o {{term:contraponto}} de dois violões/guitarras para ciclos de `7/8` deslocados de fase — explorando intervalos tensos como o {{term:tritono}} e rompendo completamente a simetria do compasso quaternário.'
      ]
    },
    {
      type: 'contrast-callout',
      title: 'O que separa o Rock Progressivo do Rock Clássico?',
      vsGenre: 'Rock Clássico & Pop',
      explanation:
        'Enquanto o Rock Clássico gira em torno de grooves estáveis em `4/4`, riffs baseados em {{term:power-chord|power chords}} e retorno cíclico ao refrão, o Rock Progressivo trata o tempo e a forma como matéria plástica: soma células desiguais de 2 e 3 colcheias ({{term:compasso-impar|compassos ímpares}} como `7/8`), constrói arpejos contrapontísticos sem bateria de fundo e usa {{term:emprestimo-modal}} (`♭VII`, `♭VI`) e modulações distantes para criar arcos dramáticos de longa duração.',
      linkedChapterId: 'vol-10-ritmo-avancado'
    },
    {
      type: 'prose',
      paragraphs: [
        'O segredo para tocar um compasso de `7/8` sem tropeçar não é contar números até sete rápido — é sentir o agrupamento assimétrico das colcheias: **UM-dois, UM-dois, UM-dois-três** (`2 + 2 + 3`). Ligue o metrônomo abaixo em `7/8` e escute como o acento longo no último grupo de três dá um impulso natural de relançamento para o compasso seguinte.'
      ]
    },
    {
      type: 'metronome',
      title: 'Laboratório Prog · Métrica Assimétrica 7/8 (2 + 2 + 3)',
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
    {
      type: 'section-heading',
      eraTag: 'Ato II · 1971–1982',
      title: 'Sinfonia nas Seis Cordas: Steve Howe (Yes) e Alex Lifeson (Rush)',
      subtitle:
        'Como harmônicos naturais, arpejos P-I-M-A e cordas soltas em pedal criaram brilho orquestral no violão.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Se o King Crimson trouxe o atrito e a assimetria, Steve Howe (Yes) trouxe para dentro do rock de arena o rigor do violão clássico e barroco. Na abertura de *Roundabout* (1971), ele usa {{term:harmonico-natural|harmônicos naturais}} puros na 12ª casa — aplicando diretamente a física da {{term:serie-harmonica}} do Volume 1 — para criar um efeito cristalino de sino antes de engatar arpejos velozes em Mi menor com digitação erudita {{term:pima|P-I-M-A}}.',
        'Poucos anos depois, no Canadá, Alex Lifeson (Rush) descobriu outra mina de ouro ergonômica para o violão progressivo: manter as duas cordas mais agudas soltas (`E4` e `B3`) em {{term:drone}} enquanto a mão esquerda desliza formas parciais de acordes pelas casas do braço. Ao fazer isso, uma tríade simples transforma-se em `Em9` (com {{term:cluster}} entre o `F♯` preso na 4ª corda e o `G` solto da 3ª), `D6/9` ou `Cmaj7` com sonoridade ampla digna de um violão de 12 cordas.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Yes (Steve Howe)',
      track: 'Roundabout',
      year: 1971,
      keyAndMeter: 'Mi Menor · 4/4 com viradas métricas',
      whatToNotice:
        'Ouça como os {{term:harmonico-natural|harmônicos naturais}} na 12ª e 7ª casas abrem o espaço sonoro antes dos arpejos descendentes em Mi menor com condução contrapontística.',
      linkedChapterId: 'vol-01-acustica',
      audioConcept: {
        label: 'Ouvir ressonância de harmônicos + Em aberto',
        bpm: 84,
        midiChords: [
          { label: 'Harm. 12 (E–B–G)', midiNotes: [52, 59, 67] },
          { label: 'Em aberto', midiNotes: [40, 47, 52, 55, 59, 64] }
        ]
      }
    },
    {
      type: 'listening-cue',
      artist: 'Rush (Alex Lifeson)',
      track: 'Closer to the Heart',
      year: 1977,
      keyAndMeter: 'Lá Maior / Mixolídio · 4/4 e seções assimétricas',
      whatToNotice:
        'Exemplo perfeito de como notas agudas em comum (`E` e `B/D`) sustentam o movimento do baixo (`Aadd9 → G6 → D/F♯`) sem exigir pestanas pesadas.',
      linkedChapterId: 'vol-08-core',
      audioConcept: {
        label: 'Ouvir cadência com pedal agudo (Aadd9 → G6 → D/F♯)',
        bpm: 82,
        midiChords: [
          { label: 'Aadd9', midiNotes: [45, 52, 57, 61, 64] },
          { label: 'G6', midiNotes: [43, 47, 50, 55, 59, 64] },
          { label: 'D/F♯', midiNotes: [42, 50, 57, 62, 64] }
        ]
      }
    },
    {
      type: 'prose',
      paragraphs: [
        'Inspecione no Raio-X abaixo como os quatro acordes da cadência `Em9 → D6/9 → Cmaj7 → B7` preservam exatamente as cordas `1` (`E`) e `2` (`B`) soltas como fio condutor aéreo, e em seguida teste essa progressão ao lado da cadência épica em {{term:emprestimo-modal}} (`E → D → C → B7`) no player.'
      ]
    },
    {
      type: 'chord-xray',
      title: 'Raio-X Prog · Voicings Abertos com Cordas 1 e 2 em Pedal',
      chords: PROG_CHORDS
    },
    {
      type: 'progression',
      title: 'Atmosferas do Rock Progressivo: Pedal Drone & Empréstimo Épico',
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
            'As cordas 1 (`E4`) e 2 (`B3`) permanecem soltas durante toda a cadência como fio condutor aéreo, enquanto o baixo desce passo a passo de `E → D → C → B`.',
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
            'Mesmo partindo de um acorde maior luminoso (`E`), a cadência importa os graus `♭VII` (`D`) e `♭VI` (`C`) do modo paralelo de Mi menor via {{term:emprestimo-modal}} antes de resolver em `B7`.',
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
      ]
    },
    {
      type: 'section-heading',
      eraTag: 'Ato III · A Economia Modal',
      title: 'Pink Floyd e o Poder do Espaço: Mi Dórico Sem Pressa',
      subtitle:
        'Por que apenas dois acordes respirando em Dórico podem soar maiores do que vinte trocas virtuosísticas.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Nem todo Rock Progressivo exige digitações acrobáticas ou compassos de `13/8`. O Pink Floyd demonstrou o polo oposto e igualmente sofisticado do gênero: a paciência modal e o controle radical de espaço e {{term:dinamica}}. Em faixas como *Breathe* ou *Wish You Were Here*, Roger Waters e David Gilmour deixam o decaimento acústico das cordas trabalhar a favor da atmosfera — seja com *hammer-ons* simples sobre pedais abertos em Sol, seja oscilando longamente apenas entre `Em9` e `A13`.',
        'Essa oscilação `i9 ↔ IV7` é o cartão de visitas do {{term:modo-dorico}}: como o acorde de Lá Maior contém `Dó♯` (a 6ª maior de Mi), o som permanece menor no centro (`Em`), mas ganha uma luminosidade flutuante e introspectiva. Explore o mapa de **Mi Dórico** no braço abaixo — reparando justamente onde está o `C♯` em torno das cordas `1` e `2` soltas — antes de partir para os exercícios práticos finais.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Pink Floyd',
      track: 'Breathe (In the Air)',
      year: 1973,
      keyAndMeter: 'Mi Dórico · 4/4 lento',
      whatToNotice:
        'O verso respira apenas entre `Em9` (com cluster de `F♯` e `G`) e `A7/A13`, revelando a 6ª maior (`C♯`) do {{term:modo-dorico}}, antes de o refrão quebrar a estase com `Cmaj7 → Bm7 → Fmaj7 → G`.',
      linkedChapterId: 'vol-08-core',
      audioConcept: {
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
      type: 'fretboard',
      preset: {
        tuningId: 'standard',
        frets: 12,
        rootNote: 'E',
        customPresetLabel: 'Mi Dórico (6M = C♯)',
        highlightNotes: ['E', 'F#', 'G', 'A', 'B', 'C#', 'D'],
        showIntervals: true,
        title: 'Braço Prog · Mi Dórico (E–F♯–G–A–B–C♯–D) + Cordas Soltas em Pedal'
      }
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
