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
    'Como transformar tríades simples, dedos-pivô, baixos caminhantes e ligados sutis em canções inteiras com apenas um violão.',
  era: 'Anos 1960 – Presente',
  difficultyRange: 'Iniciante → Intermediário',
  prerequisiteChapterIds: [
    'vol-01-core',
    'vol-02-core',
    'vol-03-core',
    'vol-04-core',
    'vol-05-core'
  ],
  definingTraits: [
    'Privilegia {{term:triade|tríades}} abertas ornamentadas (add9, sus2, sus4) em vez de pestanas fechadas ou extensões de jazz.',
    'Trata o braço direito em pêndulo contínuo ou {{term:fingerpicking}} alternado como o "baterista" invisível da canção.',
    'Usa {{term:inversao|inversões}} simples (`G/B`, `D/F♯`) para que o polegar desenhe uma linha melódica contínua entre os acordes.',
    'Emprega o capotraste e {{term:afinacao-aberta|afinações abertas}} (`DADGAD`, `Drop D`) para manter cordas soltas ressoando em qualquer tonalidade.'
  ],
  blocks: [
    {
      type: 'section-heading',
      eraTag: 'Ato I · Início dos anos 1960',
      title: 'Da Orquestra de Estúdio para a Palavra Nua e o Violão',
      subtitle:
        'Por que três acordes abertos bem pulsados bastaram para tirar a canção popular da sala de baile.'
    },
    {
      type: 'prose',
      paragraphs: [
        'No final dos anos 1950, a música pop norte-americana era produzida de cima para baixo: grandes estúdios, arranjos de cordas, cantores de *crooner* e compositores profissionais trabalhando em escritórios. O ressurgimento folk de Greenwich Village rompeu exatamente com essa opulência artificial. Jovens como Bob Dylan não queriam esconder a letra atrás de uma orquestra; precisavam de um instrumento portátil que sustentasse minutos inteiros de narrativa poética sem soar monótono.',
        'Musicalmente, isso gerou um paradoxo fértil que consolida tudo o que vemos nos Volumes 1 a 5: como segurar a atenção do ouvinte usando apenas {{term:campo-harmonico|I, IV, V e vi}}? A resposta veio da mão direita e dos micro-movimentos internos da mão esquerda. Em vez de bater blocos estáticos, Bob Dylan e Neil Young usavam um pêndulo contínuo em `4/4`, alternando um ataque isolado no bordão (o baixo do acorde) com o rasgueio aberto nas primas — e inserindo {{term:hammer-on|hammer-ons}} rítmicos na 4ª e 3ª cordas dentro de `G`, `C` e `D` para criar a ilusão de contraponto.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'Neil Young',
      track: 'Harvest Moon',
      year: 1992,
      keyAndMeter: 'Ré Maior (Drop D) · 4/4 fluido',
      whatToNotice:
        'Abaixe apenas a 6ª corda para Ré ({{term:afinacao-aberta|Drop D}}). Ao manter o bordão `D2` solto ressoando sob `Em7/D → A7sus4/D → D`, três acordes simples ganham peso quase sinfônico sem exigir uma única pestana difícil.',
      linkedChapterId: 'vol-01-timbre-afinacoes',
      audioConcept: {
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
      type: 'prose',
      paragraphs: [
        'Para que o pêndulo da mão direita respire com naturalidade, o braço precisa oscilar como um metrônomo mecânico em colcheias (baixo–cima), acentuando o tempo 1 e deixando o ataque mais leve nos tempos intermediários. Experimente ajustar o metrônomo abaixo entre 84 e 96 BPM e mantenha o antebraço constante mesmo quando alguma colcheia não encostar nas cordas.'
      ]
    },
    {
      type: 'metronome',
      title: 'Laboratório Folk · Pêndulo Contínuo em 4/4',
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
    {
      type: 'section-heading',
      eraTag: 'Ato II · 1965–1972',
      title: 'A Revolução do Fingerpicking Britânico e das Afinações Abertas',
      subtitle:
        'Quando Bert Jansch, Nick Drake e Joni Mitchell abandonaram a afinação padrão para fazer o violão soar como harpa ou alaúde.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Do outro lado do Atlântico, o violonista escocês Bert Jansch e, logo depois, Nick Drake perceberam que o violão padrão (`E–A–D–G–B–E`) empurrava quase toda música folk para os mesmos três ou quatro desenhos de mão esquerda. Ao adotar {{term:afinacao-aberta|afinações alternativas}} como `DADGAD` (`D–A–D–G–A–D`), o instrumento passava a entregar um acorde suspenso (`Dsus4`) apenas ao tocar as cordas soltas. O polegar podia manter um {{term:drone}} grave pulsante em Ré enquanto indicador e médio desenhavam melodias modais fluidas nas primas.',
        'Joni Mitchell levou essa liberdade ao extremo ao explorar mais de cinquenta afinações ao longo da carreira. Sem saber os nomes acadêmicos de cada extensão, ela afinava o violão até ouvir o clima emocional que buscava — criando {{term:acorde-suspenso|acordes suspensos}}, quartas abertas e nonas adicionadas com pestanas simples de um único dedo. No braço interativo abaixo, explore `DADGAD` e perceba como as notas da escala de Ré Maior/Mixolídio se organizam de forma quase simétrica ao longo do braço.'
      ]
    },
    {
      type: 'fretboard',
      preset: {
        tuningId: 'dadgad',
        frets: 12,
        rootNote: 'D',
        customPresetLabel: 'Notas de Ré Maior em DADGAD',
        highlightNotes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
        showIntervals: false,
        title: 'Laboratório Folk · Afinação DADGAD (Cordas Soltas = Dsus4)'
      }
    },
    {
      type: 'listening-cue',
      artist: 'Nick Drake',
      track: 'Pink Moon',
      year: 1972,
      keyAndMeter: 'Afinação aberta CGCFCE · 4/4 íntimo',
      whatToNotice:
        'Observe como a afinação rebaixada favorece ressonância profunda nos bordões e intervalos abertos de 4ª e 5ª sem nenhum esforço de pestana, enquanto o ataque com polpa ({{term:sul-tasto}}) produz intimidade quase camerística.',
      linkedChapterId: 'vol-01-timbre-afinacoes',
      audioConcept: {
        label: 'Ouvir atmosfera suspensa com cordas abertas',
        bpm: 74,
        midiChords: [
          { label: 'Cadd9', midiNotes: [48, 52, 55, 62, 67] },
          { label: 'Fmaj7', midiNotes: [41, 48, 53, 57, 64] }
        ]
      }
    },
    {
      type: 'section-heading',
      eraTag: 'Ato III · 1965–Presente',
      title: 'O Pop Sofisticado: Baixos Caminhantes, Dedos-Pivô e Empréstimo Modal',
      subtitle:
        'Como os Beatles e o pop acústico moderno transformaram condução de vozes e cor emocional em refrões memoráveis.'
    },
    {
      type: 'prose',
      paragraphs: [
        'Se o folk de protesto trouxe economia e o folk britânico trouxe o brilho das cordas soltas, foram os Beatles — e depois gerações de compositores pop acústicos — que consolidaram duas ferramentas harmônicas centrais ao violão moderno. A primeira é o uso constante de {{term:dedo-pivo|dedos-pivô}} e acordes `add9`/`sus4`: ao fixar os dedos 3 e 4 na 3ª casa das cordas 1 e 2 (`D` e `G`), você transita entre `G`, `Cadd9`, `Em7` e `Dsus4` em frações de segundo, mantendo duas notas agudas como "cola" sonora no topo do arranjo.',
        'A segunda ferramenta é o {{term:inversao|baixo melódico descendente}}: em vez de pular de `C` para `Am`, você passa por `G/B` no meio. Essa única nota de passagem (`Si` na 5ª corda, casa 2) faz o polegar descer em escala (`C → B → A → G → F`), dando à harmonia um senso de narrativa inevitável — algo que também aparece na linha contrária em duas vozes de *Blackbird*.'
      ]
    },
    {
      type: 'listening-cue',
      artist: 'The Beatles',
      track: 'Blackbird',
      year: 1968,
      keyAndMeter: 'Sol Maior · 4/4 com compassos mistos',
      whatToNotice:
        'Todo o arranjo usa apenas duas notas móveis simultâneas (baixo na 5ª/6ª corda + melodia na 2ª corda) enquanto a 3ª corda solta (`G`) atua como {{term:drone}} constante preenchendo o meio.',
      linkedChapterId: 'vol-03-inversoes-triades',
      audioConcept: {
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
      type: 'prose',
      paragraphs: [
        'Ouça e toque as duas engrenagens clássicas do Folk/Pop logo abaixo. Na primeira progressão, sinta o baixo descendente passo a passo (`C → G/B → Am → F`) conduzido pelo polegar; na segunda, mantenha os dedos 3 e 4 ancorados na 3ª casa para ouvir como `G → Cadd9 → Em7 → Dsus4` soa amplo e contemporâneo sem perder a leveza acústica.'
      ]
    },
    {
      type: 'progression',
      title: 'Progressões Essenciais do Folk & Pop Acústico',
      progressions: [
        {
          id: 'folk-descending-bass',
          name: 'Baixo Descendente Clássico do Folk/Pop',
          subtitle: 'C → G/B → Am → F',
          romanNumerals: 'I → V6 → vi → IV',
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
            'O baixo caminha passo a passo pela escala de Dó Maior (`C → B → A → F`), transformando uma sequência simples de tríades em linha melódica fluida.',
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
              description: 'Apoio subdominante pronto para resolver via G ou Fm.',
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
            'As notas `D` e `G` nas cordas agudas atuam como cola harmônica entre todos os quatro acordes, garantindo trocas velozes e sonoridade aberta.',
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
      ]
    },
    {
      type: 'prose',
      paragraphs: [
        'Por fim, o segredo emocional mais famoso do pop acústico (de *In My Life* dos Beatles ao pop contemporâneo) é o {{term:emprestimo-modal}} no quarto grau: tocar `F → Fm → C` (`IV → iv → I`). A terça maior de Fá (`Lá` natural) cai apenas um semitom para `Lá♭`, injetando nostalgia instantânea sem tirar a música do alcance de qualquer iniciante. Inspecione os diagramas desses voicings no Raio-X abaixo.'
      ]
    },
    {
      type: 'chord-xray',
      title: 'Raio-X dos Voicings Essenciais do Folk & Pop',
      chords: FOLK_CHORDS
    },
    {
      type: 'contrast-callout',
      title: 'Por que o Folk/Pop soa tão diferente do Jazz/Bossa ou do Rock Pesado?',
      vsGenre: 'Bossa Nova & Rock Clássico',
      explanation:
        'Enquanto a Bossa Nova suprime cordas soltas para controlar {{term:tetrade|tétrades}} com tensões (`9`, `13`, `♯11`) em blocos compactos e o Rock Clássico apoia riffs em {{term:power-chord|power chords}} e {{term:modo-mixolidio|Mixolídio}}, o Folk/Pop vive da ressonância das cordas soltas combinada a {{term:triade|tríades}} diatônicas, inversões melódicas no baixo e ornamentação sutil (`add9`, `sus4`, `iv` emprestado) para deixar a voz humana brilhar no centro.',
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
