import type { ChordDiagramData, GenreDossier } from '../../types/curriculum';

const BLUES_CHORDS: ChordDiagramData[] = [
  {
    id: 'blues-e7-open',
    name: 'E7 (I7)',
    fullName: 'Mi Dominante Aberto (7ª na 4ª corda solta)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '2', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 0, role: '♭7', noteLabel: 'D' },
      { string: 3, fret: 1, finger: '1', role: '3M', noteLabel: 'G♯' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 50, 56, 59, 64],
    description:
      'Apenas dois dedos na mão esquerda, deixando o trítono G♯–D soar aberto e encorpado.'
  },
  {
    id: 'blues-a7-open',
    name: 'A7 (IV7)',
    fullName: 'Lá Dominante Aberto',
    rootNote: 'A',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 0, role: 'T', noteLabel: 'A' },
      { string: 4, fret: 2, finger: '1', role: '5J', noteLabel: 'E' },
      { string: 3, fret: 0, role: '♭7', noteLabel: 'G' },
      { string: 2, fret: 2, finger: '2', role: '3M', noteLabel: 'C♯' },
      { string: 1, fret: 0, role: '5J', noteLabel: 'E' }
    ],
    midiNotes: [45, 52, 55, 61, 64],
    description:
      'Subdominante com 7ª menor (G solto na 3ª corda), criando choque doce com o C♯ da 2ª corda.'
  },
  {
    id: 'blues-b7-open',
    name: 'B7 (V7)',
    fullName: 'Si Dominante Aberto',
    rootNote: 'B',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 2, finger: '2', role: 'T', noteLabel: 'B' },
      { string: 4, fret: 1, finger: '1', role: '3M', noteLabel: 'D♯' },
      { string: 3, fret: 2, finger: '3', role: '♭7', noteLabel: 'A' },
      { string: 2, fret: 0, role: 'T', noteLabel: 'B' },
      { string: 1, fret: 2, finger: '4', role: '5J', noteLabel: 'F♯' }
    ],
    midiNotes: [47, 51, 57, 59, 66],
    description:
      'Dominante clássico do blues em Mi: o trítono D♯–A puxa direto para o turnaround em E7.'
  }
];

export const BLUES_ACOUSTICO_DOSSIER: GenreDossier = {
  id: 'blues-acustico',
  name: 'Blues Acústico',
  tagline:
    'Como o violão do Delta subverteu a harmonia clássica, transformou a tensão dominante em casa de repouso e inventou a linguagem do século XX.',
  era: 'Anos 1920 – Presente',
  difficultyRange: 'Iniciante → Intermediário',
  prerequisiteChapterIds: ['vol-03-core', 'vol-05-core', 'vol-06-core'],
  definingTraits: [
    'Subverte a harmonia diatônica ao colocar sétima menor (`♭7`) em todos os três acordes principais (`I7`, `IV7` e `V7`), tratando o {{term:tritono}} como repouso.',
    'Funde {{term:pentatonica|pentatônica menor}} e {{term:blue-note}} (`♭5`) diretamente sobre acordes maiores (`3M`), gerando atrito vocal expressivo.',
    'Sustenta subdivisão em {{term:shuffle}} (`12/8`, longo–curto), onde o polegar funciona como baixista/bumbo independente dos agudos.',
    'Fecha cada ciclo de 12 compassos com um {{term:turnaround}} cromático que relança a tensão sem interromper o groove.'
  ],
  blocks: [
    {
      type: 'section-heading',
      eraTag: 'Ato I · Anos 1920–1937',
      title: 'O Delta do Mississippi e a Subversão do Acorde Dominante',
      subtitle:
        'Como Robert Johnson fez um único violão soar como baixista, baterista e cantor ao mesmo tempo.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Praticamente toda a música popular moderna — do rock clássico ao R&B, do soul ao jazz — nasceu da colisão cultural que deu origem ao Blues Acústico no sul dos Estados Unidos. No Delta do Mississippi dos anos 1920 e 1930, músicos itinerantes não tinham bandas de apoio atrás de si: precisavam de um único violão para segurar o pulso dançante das juke joints e, ao mesmo tempo, responder às frases dramáticas da voz.',
        'Foi nesse contexto que Robert Johnson cristalizou a arquitetura que hoje estudamos como a ponte entre os Volumes 3 e 6. Na mão direita, seu polegar mantinha um {{term:walking-bass|baixo boogie}} contínuo — alternando a 5ª justa e a 6ª maior sobre o bordão solto — enquanto os dedos agudos disparavam frases cortantes de resposta e fechavam o ciclo com um {{term:turnaround}} cromático descendente que empurrava o ouvinte de volta ao início dos 12 compassos.'
      ]
    },
    {
      type: 'contrast-callout',
      title: 'Por que o Blues trata acordes com 7ª menor como repouso (e não apenas como V7)?',
      vsGenre: 'Harmonia Diatônica Clássica',
      explanation:
        'Na harmonia europeia tradicional (que vimos no Volume 5), apenas o V grau recebe sétima menor (`G7` dentro de Dó Maior) porque seu {{term:tritono}} pede resolução imediata na tríade estável de Tônica (`C`). O Blues quebrou essa regra ao colocar `♭7` nos três acordes estruturais (`E7`, `A7` e `B7`): em vez de buscar descanso neutro, o gênero assume uma tensão elétrica e agridoce como estado natural do som — especialmente quando `A7` traz a nota `G` (`♭3` de Mi!) dentro do acorde.',
      linkedChapterId: 'vol-07-core'
    },
    {
      type: 'listening-cue',
      artist: 'Robert Johnson',
      track: 'Sweet Home Chicago',
      year: 1936,
      keyAndMeter: 'Mi Maior (12 compassos) · Shuffle 4/4',
      whatToNotice:
        'Ouça o polegar alternando 5ª e 6ª maior (`E–B` e `E–C♯`) nos bordões enquanto os compassos 11 e 12 descem cromaticamente (`G♯ → G → F♯ → F → B7`) com a 1ª corda solta em pedal.',
      linkedChapterId: 'vol-05-core',
      audioConcept: {
        label: 'Ouvir base boogie e turnaround em Mi',
        bpm: 90,
        midiChords: [
          { label: 'E (5ª)', midiNotes: [40, 47, 64] },
          { label: 'E6', midiNotes: [40, 49, 64] },
          { label: 'B7', midiNotes: [47, 51, 57, 64] }
        ]
      }
    },
    {
      type: 'prose',
      paragraphs: [
        'Essa construção de 12 compassos (`I7` por 4 compassos, `IV7` por 2, volta ao `I7` por 2, clímax em `V7 → IV7 → I7 → V7`) funciona como um relógio narrativo perfeito: quatro compassos apresentam a ideia, os quatro seguintes reagem a ela e os quatro finais dão o desfecho e preparam a próxima estrofe. Teste a sonoridade crua desses acordes abertos e suas variações menores no player abaixo.'
      ]
    },
    {
      type: 'progression',
      title: 'Estruturas Harmônicas do Blues Acústico',
      progressions: [
        {
          id: 'blues-12-bar-e',
          name: 'Blues de 12 Compassos em Mi (I7 – IV7 – V7)',
          subtitle: 'E7 → A7 → B7 → E7/B7',
          romanNumerals: 'I7 → IV7 → V7 → Turnaround',
          grooveNote:
            'Pulso {{term:shuffle}} constante: polegar marcando o groove (5ª–6ª nos bordões) e acordes secos nos contratempos; nos compassos finais aplique o {{term:turnaround}}.',
          bpm: 92,
          timeSignature: {
            presetKey: '4/4',
            numerator: 4,
            denominator: 4,
            accents: [2, 0, 1, 0],
            label: '4/4 (Swing)'
          },
          analysis:
            'Todos os três acordes (`I`, `IV` e `V`) levam 7ª menor, anulando a divisão estrita do campo harmônico maior e criando o solo perfeito para a pentatônica menor.',
          chords: [
            {
              label: 'E7',
              functionLabel: 'I7 (Tônica Blues)',
              description: 'Base com 4ª corda solta (D = ♭7).',
              midiNotes: [40, 47, 50, 56, 59, 64],
              beats: 4,
              chordDiagram: BLUES_CHORDS[0]
            },
            {
              label: 'A7',
              functionLabel: 'IV7 (Subdominante)',
              description: 'Traz a nota G (♭3 de Mi!) dentro do acorde.',
              midiNotes: [45, 52, 55, 61, 64],
              beats: 4,
              chordDiagram: BLUES_CHORDS[1]
            },
            {
              label: 'B7',
              functionLabel: 'V7 (Dominante)',
              description: 'Clímax do compasso 9 pedindo retorno.',
              midiNotes: [47, 51, 57, 59, 66],
              beats: 4,
              chordDiagram: BLUES_CHORDS[2]
            },
            {
              label: 'E7 → B7',
              functionLabel: 'Turnaround (I7 → V7)',
              description: 'Relança o ciclo para o próximo coro.',
              midiNotes: [40, 47, 50, 56, 59, 64],
              beats: 4
            }
          ]
        },
        {
          id: 'blues-minor-e',
          name: 'Blues Menor Expressivo',
          subtitle: 'Em7 → Am7 → Cmaj7 → B7',
          romanNumerals: 'i7 → iv7 → ♭VI → V7',
          grooveNote:
            'Arpeje lento em `12/8` deixando espaço para frases de {{term:blue-note}} no final de cada frase.',
          bpm: 74,
          timeSignature: {
            presetKey: '4/4',
            numerator: 4,
            denominator: 4,
            accents: [2, 0, 1, 0],
            label: '4/4'
          },
          analysis:
            'Emprega `i7` e `iv7` menores combinados a `♭VI → V7`, amplificando a carga dramática para baladas e solos lentos.',
          chords: [
            {
              label: 'Em7',
              functionLabel: 'i7 (Tônica menor)',
              description: 'Repouso escuro com 4ª corda solta.',
              midiNotes: [40, 47, 50, 55, 59, 64],
              beats: 4
            },
            {
              label: 'Am7',
              functionLabel: 'iv7 (Subdominante)',
              description: 'Abertura melancólica com G solto.',
              midiNotes: [45, 52, 55, 60, 64],
              beats: 4
            },
            {
              label: 'Cmaj7',
              functionLabel: '♭VI (Tensão pré-V)',
              description: 'Prepara a descida por semitom para B7.',
              midiNotes: [48, 52, 55, 59, 64],
              beats: 2
            },
            {
              label: 'B7',
              functionLabel: 'V7 (Resolução)',
              description: 'Fecha a cadência devolvendo a Em7.',
              midiNotes: [47, 51, 57, 59, 66],
              beats: 2
            }
          ]
        }
      ]
    },
    {
      type: 'chord-xray',
      title: 'Raio-X dos Três Acordes Abertos do Blues em Mi',
      chords: BLUES_CHORDS
    },
    {
      type: 'section-heading',
      eraTag: 'Ato II · Microtons, Slide e Blue Note',
      title: 'A Entonação Vocal no Braço: Skip James, Son House e a Blue Note',
      subtitle:
        'Por que os trastes temperados pareciam estreitos demais para expressar o canto do blues.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Nem todo blues nascia do boogie alegre em afinação padrão. Contemporâneos de Robert Johnson como Skip James e Son House buscaram uma dramaticidade quase espiritual ao rebaixar as cordas para {{term:afinacao-aberta|afinações abertas}} (`Open G` e `Open Dm` em `D–A–D–F–A–D`) e usar um gargalo de vidro no dedo anelar — o {{term:slide-guitar|slide}}. Com o slide, o violonista escapava das divisões rígidas dos trastes e imitava as inflexões da voz humana, deslizando entre terças menores e maiores.',
        'Mesmo quando tocado com dedos e trastes comuns na afinação padrão, esse impulso microtonal encontrou seu caminho na {{term:pentatonica|Pentatônica Menor}} acrescida da {{term:blue-note}} (`♭5` — em Mi, a nota `Si♭`). O choque de tocar a terça menor (`G`) e a quinta diminuta (`B♭`) contra um acorde de `E7` que contém terça maior (`G♯`) gera a assinatura emocional mais reconhecível do estilo. Explore essa escala no braço abaixo.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Skip James',
      track: 'Hard Time Killing Floor Blues',
      year: 1931,
      keyAndMeter: 'Ré Menor (Open Dm) · 4/4 livre',
      whatToNotice:
        'Com a 3ª corda baixada para Fá (`D–A–D–F–A–D`), tocar as cordas soltas já entrega uma tríade menor cheia e sombria, sustentada por um polegar hipnótico enquanto os agudos dobram microtons.',
      linkedChapterId: 'vol-01-timbre-afinacoes',
      audioConcept: {
        label: 'Ouvir acorde aberto em Ré menor (Open Dm)',
        bpm: 72,
        midiChords: [
          { label: 'Dm aberto', midiNotes: [38, 45, 50, 53, 57, 62] },
          { label: 'Gm/D', midiNotes: [38, 43, 50, 55, 58, 62] }
        ]
      }
    },
    {
      type: 'fretboard',
      preset: {
        tuningId: 'standard',
        frets: 12,
        rootNote: 'E',
        customPresetLabel: 'Blues Scale em Mi (c/ Blue Note B♭)',
        highlightNotes: ['E', 'G', 'A', 'Bb', 'B', 'D'],
        showIntervals: true,
        title: 'Braço Blues · Pentatônica Menor de Mi + Blue Note (1 – ♭3 – 4 – ♭5 – 5 – ♭7)'
      }
    },
    {
      type: 'section-heading',
      eraTag: 'Ato III · Ritmo Shuffle e o Renascimento Acústico',
      title: 'O Balanço em 12/8 e a Ponte Moderna de Clapton e SRV',
      subtitle:
        'Por que contar em tercinas transforma notas simples em "trem em movimento".'
    },
    {
      type: 'prose',
      paragraphs: [
        'Se você tocar exatamente as mesmas notas de um blues em colcheias retas de `4/4`, toda a magia desaparece: o som fica mecânico e quadrado. O segredo rítmico do gênero está no {{term:shuffle}} (`12/8`): cada um dos quatro pulsos é dividido em três partes (`1-2-3`), mas você toca principalmente a primeira e a terceira (`LONGO–curto`). Essa assimetria elástica dá o balanço propulsivo que atravessou dos anos 1930 diretamente para o rock de Chuck Berry e, décadas depois, voltou ao violão com força no *Unplugged* de Eric Clapton e na pegada percussiva de Stevie Ray Vaughan.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Eric Clapton',
      track: 'Before You Accuse Me (Unplugged)',
      year: 1992,
      keyAndMeter: 'Mi Maior · Shuffle 12/8',
      whatToNotice:
        'Exemplo cristalino de "quick change" (já no compasso 2 vai brevemente a `A7` antes de voltar a `E7`) com pergunta e resposta entre a linha cantada e frases curtas de pentatônica + {{term:blue-note}}.',
      linkedChapterId: 'vol-06-core',
      audioConcept: {
        label: 'Ouvir Quick Change (E7 → A7 → E7)',
        bpm: 96,
        midiChords: [
          { label: 'E7', midiNotes: [40, 47, 50, 56, 59, 64] },
          { label: 'A7', midiNotes: [45, 52, 55, 61, 64] },
          { label: 'E7', midiNotes: [40, 47, 50, 56, 59, 64] }
        ]
      }
    },
    {
      type: 'prose',
      paragraphs: [
        'Antes de ir para os exercícios no violão, ligue o metrônomo abaixo configurado em `12/8` (`3 + 3 + 3 + 3`). Conte mentalmente **1-2-3, 2-2-3, 3-2-3, 4-2-3** e toque apenas nos números **1** e **3** de cada grupo até o balanço de shuffle entrar automaticamente no pulso da sua mão direita.'
      ]
    },
    {
      type: 'metronome',
      title: 'Laboratório Blues · Subdivisão Shuffle 12/8',
      defaultBpm: 108,
      timeSignature: {
        presetKey: '12/8',
        numerator: 12,
        denominator: 8,
        accents: [2, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
        label: '12/8 (Shuffle)',
        groupHint: '3 + 3 + 3 + 3'
      }
    }
  ],
  exercises: [
    {
      id: 'blues-ex-shuffle-boogie',
      title: 'Base Shuffle de 12 Compassos em Mi (E7–A7–B7)',
      description:
        'Toque o riff boogie alternando 5ª e 6ª em {{term:shuffle}} nos acordes de Mi e Lá, fechando com {{term:turnaround}} em B7.',
      difficulty: 'iniciante',
      linkedChapterIds: ['vol-02-core', 'vol-05-core'],
      sourceDossierId: 'blues-acustico',
      bpmRange: [84, 116],
      timeSignature: {
        presetKey: '12/8',
        numerator: 12,
        denominator: 8,
        accents: [2, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
        label: '12/8 (Shuffle)',
        groupHint: '3 + 3 + 3 + 3'
      },
      tabSnippet: [
        '    E7 (I7)                   A7 (IV7)                  Turnaround -> B7',
        'e|--------------------------|-------------------------|-------0-----0-----0-----|',
        'B|--------------------------|-------------------------|-----0-----0-----0-------|',
        'G|--------------------------|-------------------------|---4-----3-----2-----1---|',
        'D|--------------------------|--2-2-4-2-2-2-4-2--------|-------------------------|',
        'A|--2-2-4-2-2-2-4-2---------|--0-0-0-0-0-0-0-0--------|-------------------------|',
        'E|--0-0-0-0-0-0-0-0---------|-------------------------|-0-----0-----0-----0---2-|'
      ],
      practiceChecklist: [
        'Mantenha o balanço longo–curto em todas as notas (evite soar quadrado em 4/4 reto).',
        'No turnaround final, mantenha a 1ª e 2ª cordas soltas enquanto o dedo desce da casa 4 à casa 1 na 3ª corda.',
        'Faça uma pausa limpa no tempo 1 de B7 antes de recomeçar o ciclo.'
      ]
    },
    {
      id: 'blues-ex-blue-note-lick',
      title: 'Pergunta & Resposta com Blue Note em Mi',
      description:
        'Toque o acorde de E7 nos tempos 1 e 2 e responda nos tempos 3 e 4 com uma frase na {{term:pentatonica}} passando pela {{term:blue-note}} (`B♭`).',
      difficulty: 'intermediario',
      linkedChapterIds: ['vol-03-core', 'vol-06-core'],
      sourceDossierId: 'blues-acustico',
      bpmRange: [76, 108],
      timeSignature: {
        presetKey: '4/4',
        numerator: 4,
        denominator: 4,
        accents: [2, 0, 1, 0],
        label: '4/4 (Swing)'
      },
      tabSnippet: [
        '    E7 (base)      Lick com Blue Note (B♭ = casa 3 da 3ª corda)',
        'e|--0-------------------------------------------|',
        'B|--0-------------------------------------------|',
        'G|--1--------------2h3p2p0----------------------|',
        'D|--0----------------------2p0------------------|',
        'A|--2--------------------------2-1-0------------|',
        'E|--0---------------------------------3-0-------|'
      ],
      practiceChecklist: [
        'Use hammer-on e pull-off limpos na 3ª corda (2h3p2p0) destacando a passagem pela blue note.',
        'Termine a resposta caindo firme na 6ª corda solta (E2) no tempo 1 do próximo compasso.'
      ]
    }
  ]
};
