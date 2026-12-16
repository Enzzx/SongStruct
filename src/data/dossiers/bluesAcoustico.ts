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
    'A raiz da música moderna no violão: estrutura de 12 compassos, shuffle 12/8, polegar independente, turnarounds e blue note.',
  era: 'Anos 1920 – Presente',
  difficultyRange: 'Iniciante → Intermediário',
  overview:
    'Praticamente toda a música popular do século XX — do rock clássico ao jazz e à soul music — bebeu diretamente da linguagem do violão blues nascido no Delta do Mississippi e eletrificado depois em Chicago. Estudar Blues Acústico cria uma ponte viva entre os **Volumes 3 a 6** e revela como a teoria tradicional é dobrada pela expressividade.\n\nAo contrário da harmonia escolar rígida, o blues coloca sétima menor (`♭7`) sobre todos os três acordes principais (`I7`, `IV7` e `V7`), criando uma tensão azulada contínua que dialoga com a {{term:pentatonica|pentatônica menor}} e a {{term:blue-note}} (`♭5`) nos solos. Ao mesmo tempo, exige precisão rítmica em {{term:shuffle}} (`12/8`), onde o polegar funciona como baixista e bumbo enquanto os dedos respondem nas primas.\n\nAprender os {{term:turnaround|turnarounds}} cromáticos e as afinações abertas do estilo (`Open D` e `Open G` com {{term:slide-guitar|slide}}) dá ao seu violão autonomia absoluta para tocar sozinho como uma pequena banda.',
  prerequisiteChapterIds: ['vol-03-core', 'vol-05-core', 'vol-06-core'],
  theoreticalDNA: [
    {
      title: 'Estrutura de 12 Compassos & Dominantes Não-Resolutivos',
      summary:
        'Em vez de usar apenas V7 com sétima menor, o blues coloca ♭7 em todos os graus principais (E7, A7, B7), gerando tensão azulada constante.',
      linkedChapterId: 'vol-07-core'
    },
    {
      title: 'Pentatônica Menor + Blue Note (♭5)',
      summary:
        'Cruza a escala pentatônica menor (com ♭3 e ♭5) sobre acordes maiores dominantes (3M), criando o atrito expressivo típico do estilo.',
      linkedChapterId: 'vol-06-core'
    },
    {
      title: 'Subdivisão Shuffle (12/8) e Swing',
      summary:
        'Substitui a divisão reta por tercinas longo–curto, dando balanço de "trem em movimento" ao acompanhamento e aos solos.',
      linkedChapterId: 'vol-10-ritmo-avancado'
    },
    {
      title: 'Turnaround Cromático',
      summary:
        'Pequena fórmula nos compassos 11 e 12 que desce ou sobe cromaticamente para relançar o próximo coro com energia.',
      linkedChapterId: 'vol-05-core'
    }
  ],
  pioneersAndInfluences: [
    {
      artist: 'Robert Johnson',
      period: '1936–1937',
      roleInGenre: 'Mestre do polegar independente e dos turnarounds cromáticos',
      theoreticalImpact:
        'Transformou o violão solista em uma banda inteira: o polegar mantinha um {{term:walking-bass|baixo contínuo}} (ou padrão de boogie em 5ª/6ª) enquanto os dedos agudos respondiam com frases de {{term:slide-guitar|slide}} e {{term:turnaround|turnarounds}} cromáticos icônicos.',
      keyTracks: [
        {
          title: 'Sweet Home Chicago',
          year: 1936,
          whatToListenFor:
            'Padrão de baixo alternando 5ª e 6ª maior no bordão e turnaround descendente nos dois últimos compassos.'
        },
        {
          title: 'Cross Road Blues',
          year: 1936,
          whatToListenFor:
            'Afinação aberta (Open G) usada com bottleneck e resposta vocal em microtons.'
        }
      ]
    },
    {
      artist: 'Skip James & Son House',
      period: '1930–1965',
      roleInGenre: 'Arquitetos da expressão modal menor e do slide acústico visceral',
      theoreticalImpact:
        'Skip James explorou a {{term:afinacao-aberta|afinação aberta em Ré menor}} (`D–A–D–F–A–D`), trazendo dramaticidade sombria rara; Son House usou ataque percussivo violento em `Open G` e glissandos microtonais de {{term:slide-guitar}}.',
      keyTracks: [
        {
          title: 'Hard Time Killing Floor Blues (Skip James)',
          year: 1931,
          whatToListenFor:
            'Afinação menor aberta permitindo frases em lá/ré menor com cordas soltas melancólicas.'
        },
        {
          title: 'Death Letter Blues (Son House)',
          year: 1965,
          whatToListenFor:
            'Dinâmica extrema de mão direita e slide direto sobre a 12ª casa de Open G.'
        }
      ]
    },
    {
      artist: 'Eric Clapton (Unplugged) & Stevie Ray Vaughan',
      period: '1983–1992',
      roleInGenre: 'Ponte moderna entre o Delta acústico, o shuffle 12/8 e a blue note elétrica',
      theoreticalImpact:
        'Trouxeram a linguagem do blues acústico de Robert Johnson para o violão moderno com {{term:shuffle}} `12/8` firme, ligados ágeis na {{term:pentatonica|pentatônica + blue note}} e {{term:turnaround|turnarounds}} em tercinas.',
      keyTracks: [
        {
          title: 'Before You Accuse Me (Unplugged — Eric Clapton)',
          year: 1992,
          whatToListenFor:
            'Shuffle acústico limpo em Mi com preenchimentos curtos de pentatônica entre cada verso cantado.'
        },
        {
          title: 'Pride and Joy / Rude Mood (Stevie Ray Vaughan)',
          year: 1983,
          whatToListenFor:
            'Ataque percussivo de shuffle (down-up com abafamento da mão esquerda) e frases velozes com blue note.'
        }
      ]
    }
  ],
  signatureFretboardLab: {
    title: 'Laboratório de Braço • Pentatônica de Mi Menor + Blue Note (B♭)',
    description:
      'Veja no braço a {{term:pentatonica|Pentatônica Menor de Mi}} (`E–G–A–B–D`) somada à {{term:blue-note}} (`B♭`, casa 1 da 5ª corda e casa 3 da 3ª corda). Use a 6ª corda solta como base e experimente frases curtas com essas 6 notas.',
    preset: {
      tuningId: 'standard',
      frets: 12,
      rootNote: 'E',
      customPresetLabel: 'Blues Scale em Mi (c/ Blue Note B♭)',
      highlightNotes: ['E', 'G', 'A', 'Bb', 'B', 'D'],
      showIntervals: true,
      title: 'Braço Blues • Escala Blues de Mi (1 – ♭3 – 4 – ♭5 – 5 – ♭7)'
    }
  },
  featuredTimeSignature: {
    title: 'Laboratório Blues: Subdivisão Shuffle 12/8',
    description:
      'Sinta os quatro pulsos grandes divididos em tercinas (`3 + 3 + 3 + 3`). Conte **1-2-3, 2-2-3, 3-2-3, 4-2-3** acentuando o ataque principal no `1` e o rebote leve no `3`.',
    defaultBpm: 108,
    timeSignature: {
      presetKey: '12/8',
      numerator: 12,
      denominator: 8,
      accents: [2, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
      label: '12/8 (Shuffle)',
      groupHint: '3 + 3 + 3 + 3'
    }
  },
  progressions: [
    {
      id: 'blues-12-bar-e',
      name: 'Blues de 12 Compassos em Mi (Síntese + Turnaround)',
      subtitle: 'E7 → A7 → E7 → B7 → A7 → E7/B7',
      romanNumerals: 'I7 → IV7 → I7 → V7 → IV7 → I7–V7',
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
        'Todos os três acordes (I, IV e V) levam 7ª menor, anulando a divisão estrita de campo harmônico maior e criando o atrito característico quando combinados à pentatônica menor.',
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
      subtitle: 'Em7 → Am7 → B7 → Em7',
      romanNumerals: 'i7 → iv7 → V7 → i7',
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
        'Emprega i7 e iv7 menores combinados a um V7 dominante forte (ou ♭VI7 → V7), amplificando a carga dramática para solos lentos.',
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
          description: 'Prepara o salto semitom abaixo para B7.',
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
  ],
  chordsToInspect: BLUES_CHORDS,
  trackBreakdowns: [
    {
      artist: 'Robert Johnson',
      track: 'Sweet Home Chicago',
      year: 1936,
      keyAndMeter: 'Mi Maior (blues 12 compassos) • Shuffle 4/4',
      whyItMatters:
        'O molde definitivo do acompanhamento boogie/shuffle no violão e da forma de 12 compassos que moldou todo o rock dos anos 1950–70.',
      musicalAnatomy: [
        'O polegar alterna a 5ª justa e a 6ª maior sobre a tônica (ex: E–B e E–C♯) criando o balanço contínuo de shuffle.',
        'Os compassos 9 e 10 descem de V7 (B7) para IV7 (A7), suavizando a tensão antes da chegada na tônica.',
        'Os compassos 11 e 12 executam um turnaround cromático descendente (G♯ → G → F♯ → F → E/B7) mantendo a 1ª corda solta em pedal.'
      ],
      interactiveConcept: {
        label: 'Ouvir turnaround cromático clássico (E → E7 → A7 → B7)',
        bpm: 90,
        midiChords: [
          { label: 'E (5ª)', midiNotes: [40, 47, 64] },
          { label: 'E6', midiNotes: [40, 49, 64] },
          { label: 'B7', midiNotes: [47, 51, 57, 64] }
        ]
      }
    },
    {
      artist: 'Skip James',
      track: 'Hard Time Killing Floor Blues',
      year: 1931,
      keyAndMeter: 'Ré Menor (Open Dm) • 4/4 livre',
      whyItMatters:
        'Mostra que o blues acústico pode explorar sonoridade menor aberta e melancólica muito além do shuffle padrão.',
      musicalAnatomy: [
        'Com a 3ª corda baixada para Fá (`D–A–D–F–A–D`), tocar cordas soltas já entrega uma tríade menor cheia e sombria.',
        'O polegar marca o pulso quase hipnótico na 6ª/4ª cordas enquanto os dedos agudos respondem com pequenos bends de 1/4 de tom.',
        'A forma abandona a rigidez exata dos 12 compassos para seguir a respiração da frase cantada.'
      ],
      interactiveConcept: {
        label: 'Ouvir acorde aberto em Ré menor (Open Dm)',
        bpm: 72,
        midiChords: [
          { label: 'Dm aberto', midiNotes: [38, 45, 50, 53, 57, 62] },
          { label: 'Gm/D', midiNotes: [38, 43, 50, 55, 58, 62] }
        ]
      }
    },
    {
      artist: 'Eric Clapton',
      track: 'Before You Accuse Me (Unplugged)',
      year: 1992,
      keyAndMeter: 'Mi Maior • Shuffle 12/8',
      whyItMatters:
        'Exemplo limpo e didático da estrutura completa de 12 compassos com pergunta e resposta entre voz e frases acústicas.',
      musicalAnatomy: [
        'Usa o padrão clássico com "quick change": já no compasso 2 vai brevemente ao IV7 (A7) antes de voltar ao I7 (E7).',
        'Cada linha vocal de 2 compassos é respondida nos 2 compassos seguintes por um lick curto na pentatônica de Mi + blue note.',
        'O turnaround final na 1ª e 4ª cordas prepara com clareza o início de cada novo solo.'
      ],
      interactiveConcept: {
        label: 'Ouvir Quick Change (E7 → A7 → E7)',
        bpm: 96,
        midiChords: [
          { label: 'E7', midiNotes: [40, 47, 50, 56, 59, 64] },
          { label: 'A7', midiNotes: [45, 52, 55, 61, 64] },
          { label: 'E7', midiNotes: [40, 47, 50, 56, 59, 64] }
        ]
      }
    }
  ],
  idiomaticTechniques: [
    {
      name: 'Boogie Shuffle nos Bordões (5ª ↔ 6ª)',
      description:
        'Alternar a 5ª justa e a 6ª maior sobre a fundamental grave (ex: casa 2 ↔ casa 4 na 5ª corda sobre E2 solto) em subdivisão ternária.',
      linkedChapterId: 'vol-02-core'
    },
    {
      name: 'Turnaround Cromático com Pedal Agudo',
      description:
        'Descer cromaticamente uma voz intermediária (D → C♯ → C → B) mantendo E4 solto vibrante até B7.',
      linkedChapterId: 'vol-07-core'
    },
    {
      name: 'Fraseado Pentatônico + Blue Note (♭5)',
      description:
        'Inserir micro-bends na ♭3 e deslizamentos pela ♭5 sobre acordes dominantes maiores.',
      linkedChapterId: 'vol-06-core'
    },
    {
      name: 'Slide & Afinações Abertas (Open D / Open G)',
      description:
        'Explorar glissandos expressivos aproximando o violão da entonação da voz humana.',
      linkedChapterId: 'vol-01-timbre-afinacoes'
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
