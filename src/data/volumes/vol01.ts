import type { ChordDiagramData, CrossReferenceExercise, Volume } from '../../types/curriculum';

export const VOL_01_CHORDS: ChordDiagramData[] = [
  {
    id: 'em-open',
    name: 'Em',
    fullName: 'Mi Menor (aberto)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '2', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 2, finger: '3', role: 'T', noteLabel: 'E' },
      { string: 3, fret: 0, role: '♭3', noteLabel: 'G' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 52, 55, 59, 64],
    description:
      'Mesmo usando todas as 6 cordas, o Em contém apenas três notas diferentes: E (Tônica), G (Terça menor) e B (Quinta justa).'
  },
  {
    id: 'c-open',
    name: 'C',
    fullName: 'Dó Maior (aberto)',
    rootNote: 'C',
    positions: [
      { string: 6, fret: 'x' },
      { string: 5, fret: 3, finger: '3', role: 'T', noteLabel: 'C' },
      { string: 4, fret: 2, finger: '2', role: '3M', noteLabel: 'E' },
      { string: 3, fret: 0, role: '5J', noteLabel: 'G' },
      { string: 2, fret: 1, finger: '1', role: 'T', noteLabel: 'C' },
      { string: 1, fret: 0, role: '3M', noteLabel: 'E' }
    ],
    midiNotes: [48, 52, 55, 60, 64],
    description:
      'A 6ª corda (Mi grave) fica abafada/omitida para que o baixo comece na Tônica Dó (5ª corda, 3ª casa).'
  },
  {
    id: 'e-open',
    name: 'E',
    fullName: 'Mi Maior (aberto)',
    rootNote: 'E',
    positions: [
      { string: 6, fret: 0, role: 'T', noteLabel: 'E' },
      { string: 5, fret: 2, finger: '2', role: '5J', noteLabel: 'B' },
      { string: 4, fret: 2, finger: '3', role: 'T', noteLabel: 'E' },
      { string: 3, fret: 1, finger: '1', role: '3M', noteLabel: 'G♯' },
      { string: 2, fret: 0, role: '5J', noteLabel: 'B' },
      { string: 1, fret: 0, role: 'T', noteLabel: 'E' }
    ],
    midiNotes: [40, 47, 52, 56, 59, 64],
    description:
      'Compare diretamente com o Em: mover apenas 1 semitom na 3ª corda (G → G♯) transforma todo o caráter do acorde de menor para maior.'
  }
];

const CHROMATIC_EXERCISE: CrossReferenceExercise = {
  id: 'cap01-ex-chromatic-1234',
  title: 'Exercício 1: Independência Cromática (1–2–3–4)',
  description:
    'Toque uma nota por clique do metrônomo em {{term:compasso}} 4/4, usando um dedo da mão esquerda para cada casa (indicador na 1, médio na 2, anelar na 3, mínimo na 4). Mantenha os dedos próximos às cordas ao subir da 6ª para a 1ª corda.',
  difficulty: 'iniciante',
  linkedChapterIds: ['vol-01-core'],
  bpmRange: [60, 90],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    'e|-----------------------------------------1-2-3-4-|',
    'B|---------------------------------1-2-3-4---------|',
    'G|-------------------------1-2-3-4-----------------|',
    'D|-----------------1-2-3-4-------------------------|',
    'A|---------1-2-3-4---------------------------------|',
    'E|-1-2-3-4-----------------------------------------|',
    '   1 2 3 4 1 2 3 4 1 2 3 4 ... (1 nota por tempo)'
  ],
  practiceChecklist: [
    'Polegar esquerdo apoiado no centro da parte traseira do braço, alinhado ao dedo médio.',
    'Dedos pressionam a corda imediatamente atrás de cada traste metálico, sem trastejar.',
    'Suba da 6ª à 1ª corda a 70 BPM mantendo volume uniforme entre os dedos 1, 2, 3 e 4.'
  ]
};

const DADGAD_DRONE_EXERCISE: CrossReferenceExercise = {
  id: 'vol01-ex-dadgad-drone',
  title: 'Exploração Modal em DADGAD (Cordas Soltas + Bordão)',
  description:
    'Mantenha as cordas 6, 4, 2 e 1 livres para ressoar enquanto desliza uma melodia simples na 3ª corda (casas 0, 2, 4, 5 e 7) controlando o ataque entre {{term:sul-tasto}} e {{term:sul-ponticello}}.',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-01-timbre-afinacoes', 'vol-08-core'],
  bpmRange: [64, 88],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    'd|-------0-----------0-----------0-----------0-------|',
    'A|-----0-----------0-----------0-----------0---------|',
    'G|---0-----------2-----------4-----------7-----------|',
    'D|-0-----------0-----------0-----------0-------------|',
    'A|---------------------------------------------------|',
    'D|-0-------------------------------------------------|',
    '   Dsus4       Dadd9       D6/9        D5'
  ],
  practiceChecklist: [
    'Verifique se a 6ª corda afinada em D2 não abafa as cordas vizinhas ao vibrar.',
    'Toque uma vez perto da escala (som doce) e repita perto do cavalete (som brilhante).',
    'Deixe as cordas soltas agudas soarem continuamente durante as trocas da 3ª corda.'
  ]
};

export const VOLUME_01: Volume = {
  id: 'vol-01',
  number: 1,
  part: 1,
  partTitle: 'Parte I • Fundamentos e Mecânica',
  title: 'Som, Braço e Afinação',
  subtitle:
    'Domine o mapa físico do violão, entenda a lógica geométrica das seis cordas e descubra os fundamentos acústicos por trás da afinação e do timbre.',
  chapters: [
    {
      id: 'vol-01-core',
      volumeId: 'vol-01',
      code: '1.1',
      kind: 'core',
      title: 'Som, Braço e Afinação',
      subtitle:
        'Antes de decorar dezenas de desenhos isolados, precisamos enxergar o braço do violão como uma grade previsível de distâncias — feita para caber na anatomia da sua mão.',
      estimatedStudyDays: '5 a 7 dias',
      categories: ['acustica', 'braco', 'tecnica'],
      whyItMatters:
        'Quem decora músicas casa por casa ("aperta na casa 3 aqui, casa 5 ali") trava sempre que precisa trocar o tom ou encontrar uma nota nova no braço. Entender que cada casa vale 1 semitom e por que as cordas seguem a afinação padrão transforma 120 casas aparentemente aleatórias em um mapa lógico que você deduz em segundos.',
      whenToUse: [
        {
          context: 'Encontrar qualquer acorde com pestana ou nota no baixo',
          example:
            'Sabendo localizar as notas naturais nas cordas 6 e 5, você acha instantaneamente qualquer tônica sem consultar tabelas.'
        },
        {
          context: 'Afinar o instrumento de ouvido ou conferindo trastes',
          example:
            'A regra da 5ª casa (e 4ª casa entre Sol e Si) permite checar se o violão está afinado em qualquer lugar, mesmo sem afinador.'
        },
        {
          context: 'Ler cifras e trocar de posição com segurança',
          example:
            'Compreender o papel de ♯/♭ e da enarmonia evita confusão ao ler cifras em diferentes tonalidades.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '1.1 Do som físico à grade de 12 notas',
          paragraphs: [
            'Se você já tentou memorizar um diagrama completo do braço do violão, sabe por que a abordagem puramente visual falha: decorar 120 pontos isolados cansa a memória e não explica nada sobre como o som funciona. O atalho real está na física da corda: ao dedilhar, ela vibra em uma {{term:frequencia|frequência}} específica medida em Hertz (Hz). Quando você pressiona a corda contra um {{term:traste}}, não está apenas "apertando madeira" — está criando um novo ponto de apoio que encurta o trecho vibrante e acelera a vibração. Na 12ª casa (exatamente a metade geométrica da corda entre o rastilho e a pestana), a frequência dobra e o ouvido humano reconhece a mesma nota uma {{term:oitava}} acima.',
            'Para transformar esse espaço contínuo em um mapa navegável, a música ocidental divide cada oitava em 12 passos proporcionais chamados {{term:semitom|semitons}}. No violão, essa matemática vira régua imediata: **cada casa avançada em direção à boca equivale a subir 1 semitom**, e saltar duas casas equivale a 1 {{term:tom}}. Dessas 12 alturas, 7 são chamadas de naturais e recebem letras em {{term:cifra}} (`C D E F G A B`), enquanto as outras 5 preenchem os degraus intermediários como sustenidos (`♯`) ou bemóis (`♭`), dando origem à {{term:enarmonia}} — nomes distintos para a mesma casa dependendo da direção harmônica da música.',
            'O erro mais comum de quem começa é acreditar que existe uma casa vazia entre *todas* as notas naturais. Na verdade, dois pares naturais já são vizinhos diretos separados por apenas 1 semitom: **Mi–Fá (`E–F`)** e **Si–Dó (`B–C`)**. Guarde essa exceção desde o primeiro dia: é ela que explica por que, na 6ª corda, o Fá mora logo na 1ª casa e, na 5ª corda, o Dó mora colado no Si entre as casas 2 e 3.'
          ]
        },
        {
          type: 'interval-comparator',
          title: 'Laboratório 1 • Comparador Auditivo de Distâncias',
          items: [
            {
              id: 'semitom',
              label: 'Semitom (1 casa)',
              notesLabel: 'E2 → F2',
              detail: 'Casa 0 → Casa 1 (6ª corda)',
              semitones: 1,
              midiNotes: [40, 41]
            },
            {
              id: 'tom',
              label: 'Tom (2 casas)',
              notesLabel: 'E2 → F♯2',
              detail: 'Casa 0 → Casa 2 (6ª corda)',
              semitones: 2,
              midiNotes: [40, 42]
            },
            {
              id: 'oitava',
              label: 'Oitava (12 casas)',
              notesLabel: 'E2 → E3',
              detail: '82.4 Hz → 164.8 Hz (razão 2:1)',
              semitones: 12,
              midiNotes: [40, 52]
            }
          ]
        },
        {
          type: 'practical-context',
          label: 'Na Prática',
          title: 'Por que Mi–Fá e Si–Dó não têm casa no meio?',
          items: [
            {
              context: 'Mapeamento rápido nas cordas 6 e 5',
              example:
                'Entre E e F (casas 0→1 na 6ª corda) e entre B e C (casas 2→3 na 5ª corda) existe apenas 1 semitom. Todas as outras notas naturais saltam uma casa.'
            },
            {
              context: 'Transposição instantânea de riffs',
              example:
                'Se um riff começa em G (casa 3) e você quer tocá-lo 1 tom acima em A, basta deslizar a mesma digitação exatas 2 casas à frente (casa 5).'
            }
          ]
        },
        {
          type: 'deep-dive',
          title: 'A Fórmula por Trás do Espaçamento dos Trastes',
          paragraphs: [
            'Para que um instrumento de trastes fixos possa tocar em qualquer tonalidade sem soar fora de centro, adotamos o {{term:temperamento-igual|Temperamento Igual (12-TET)}}. A frequência de qualquer nota a `n` semitons de uma referência `f₀` cresce em progressão geométrica:',
            'Usando o padrão internacional **A4 = 440 Hz**, cada semitom multiplica a frequência anterior por `2^(1/12) ≈ 1,05946`. É por essa razão matemática que os trastes ficam mais estreitos conforme você se aproxima da boca do violão.'
          ],
          formula: 'f(n) = f₀ × 2^(n / 12)'
        },
        {
          type: 'prose',
          heading: '1.2 A lógica da afinação padrão',
          paragraphs: [
            'Em vez de afinar cada corda em notas arbitrárias, a {{term:afinacao-padrao|afinação padrão}} (`E–A–D–G–B–E`) foi lapidada ao longo de séculos para resolver dois desejos opostos na mesma mão: permitir escalas lineares sem saltos absurdos de dedos e, ao mesmo tempo, acomodar acordes cheios de seis cordas. Entre quase todos os pares vizinhos (6ª→5ª, 5ª→4ª, 4ª→3ª e 2ª→1ª), a distância é um {{term:intervalo}} de **4ª justa** (5 semitons) — é por isso que pressionar a 5ª casa de uma corda grave produz exatamente a mesma nota da corda imediatamente abaixo solta.',
            'A única quebra proposital desse padrão acontece entre a **3ª corda (Sol) e a 2ª corda (Si)**, onde a distância cai de 5 para **4 semitons (uma 3ª maior)**, fazendo a nota Si aparecer na **4ª casa** da corda Sol em vez da 5ª. Longe de ser um capricho chato para atrapalhar sua vida, essa compensação cria toda a mágica ergonômica do instrumento: faz com que as duas cordas extremas sejam Mi (`E2` e `E4`, duas oitavas de distância) e permite que formas simples de tríades e pestanas móveis do futuro **Sistema CAGED (Vol. 4)** caibam confortavelmente em quatro dedos.',
            'Como exercício de conexão imediata, comece sempre mapeando as **cordas 6 (Mi) e 5 (Lá)**: quase todos os acordes com pestana e inversões que veremos nos Volumes 3, 4 e 7 têm sua nota fundamental apoiada justamente nessas duas cordas graves. Clique nas casas do braço abaixo, alterne para **Mapa Cordas 6 e 5** e escute como cada casa sobe 1 semitom.'
          ]
        },
        {
          type: 'deep-dive',
          title: 'O que aconteceria se todas as cordas fossem em 4ªs justas?',
          paragraphs: [
            'Se o violão fosse afinado em 4ªs justas até o fim (`E–A–D–G–C–F`), os desenhos de escalas ficariam totalmente simétricos — ótimo para solos lineares, mas péssimo para formar {{term:triade|tríades}} abertas com seis cordas.',
            'Abaixar as duas cordas agudas em 1 semitom cria uma **3ª maior** entre Sol e Si, alinhando o braço para pestanas móveis e acordes cheios como Mi, Lá, Sol e Dó.'
          ]
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            initialPresetKey: 'open',
            title: 'Laboratório 2 • Braço Interativo (6 Cordas × 12 Trastes)'
          }
        },
        {
          type: 'prose',
          heading: '1.3 Como a grade vira acordes: Raio-X inicial',
          paragraphs: [
            'Veja na prática como a afinação padrão recompensa o violonista: combinando cordas soltas com apenas dois ou três dedos, surgem acordes completos como **Em**, **E** e **C**. No Raio-X abaixo, observe que a diferença entre **Em** e **E** está em mover uma única nota por 1 semitom na 3ª corda (`G → G♯`). Clique em cada corda para ouvir seu papel isolado.'
          ]
        },
        {
          type: 'chord-xray',
          title: 'Laboratório 3 • Raio-X de Primeiros Acordes (Funções & Notas)',
          chords: VOL_01_CHORDS
        },
        {
          type: 'callout',
          label: 'Ponte para o Violão Real',
          title: 'Checklist físico antes de tocar:',
          items: [
            '**Polegar esquerdo:** apoiado atrás do braço (alinhado ao dedo médio), nunca abraçando o topo como um taco.',
            '**Proximidade ao traste:** posicione a ponta do dedo logo atrás do filete metálico para evitar trastejamento.',
            '**Relaxamento:** pressione apenas o suficiente para a nota soar limpa; tensão excessiva trava a velocidade.'
          ]
        },
        {
          type: 'exercise',
          exerciseId: CHROMATIC_EXERCISE.id,
          exercise: CHROMATIC_EXERCISE
        },
        {
          type: 'prose',
          heading: '1.4 Teste seu Mapa Mental no Braço',
          paragraphs: [
            'Agora aplique sem olhar rótulos: use semitons (1 casa) e tons (2 casas) a partir das cordas soltas 6 (E) e 5 (A) para localizar as notas pedidas no braço.'
          ]
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            quizMode: true,
            title: 'Desafio Prático no Braço',
            quizChallenges: [
              {
                id: 'q1-g-6',
                prompt: 'Encontre a nota Sol (G) na 6ª corda (Mi grave).',
                targetString: 6,
                targetPitchClass: 7,
                hint: 'Na 6ª corda: Solta = E, casa 1 = F, casa 2 = F♯, casa 3 = G.'
              },
              {
                id: 'q2-c-5',
                prompt: 'Clique na nota Dó (C) na 5ª corda (Lá).',
                targetString: 5,
                targetPitchClass: 0,
                hint: 'A 5ª corda solta é Lá (A). Avance 1 tom até Si (casa 2) e 1 semitom até Dó (casa 3).'
              },
              {
                id: 'q3-a-plus-tone',
                prompt: 'Clique na nota 1 tom acima de Lá (A) na 5ª corda.',
                targetString: 5,
                targetFret: 2,
                hint: '1 tom = 2 casas. A partir da 5ª corda solta (casa 0), avance para a casa 2 (Si).'
              },
              {
                id: 'q4-octave-6',
                prompt: 'Encontre a oitava da 6ª corda solta (E3).',
                targetString: 6,
                targetFret: 12,
                hint: 'Uma oitava acima de qualquer corda solta está sempre na casa 12.'
              },
              {
                id: 'q5-f-6',
                prompt: 'Encontre a nota Fá (F) na 6ª corda — apenas 1 semitom acima da corda solta.',
                targetString: 6,
                targetFret: 1,
                hint: 'Entre Mi (E) e Fá (F) existe apenas 1 semitom: 1ª casa da 6ª corda.'
              }
            ]
          }
        },
        {
          type: 'linked-dossier-challenge',
          dossierId: 'rock-progressivo',
          title: 'Quer ver como afinação e cordas soltas soam na prática?',
          description:
            'Explore o Dossiê de Rock Progressivo para ouvir drones com cordas soltas, empréstimo modal e o sequenciador assimétrico em 7/8.',
          ctaLabel: 'Abrir Dossiê Prog'
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-01-ear-training',
            title: 'Treino Auditivo: Distâncias & Afinação Padrão',
            subtitle:
              'Ouça os dois sons e reconheça se a distância é de Semitom (1 casa), Tom (2 casas), Terça Maior (4 casas — corda Sol → Si) ou Quarta Justa (5 casas — demais cordas vizinhas).',
            mode: 'interval',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [40, 54],
            defaultPlayback: 'separated',
            pool: [
              {
                id: 'semitom',
                label: 'Semitom',
                shortTag: '1 casa • 1 semitom',
                semitoneOffsets: [0, 1],
                explanation:
                  'O semitom (1 casa no braço) cria tensão imediata de vizinhança, como entre Mi e Fá (casas 0 e 1 na 6ª corda) ou Si e Dó.'
              },
              {
                id: 'tom',
                label: 'Tom',
                shortTag: '2 casas • 2 semitons',
                semitoneOffsets: [0, 2],
                explanation:
                  'O tom inteiro (2 casas de distância) soa como um passo melódico aberto e estável, base do início da escala maior.'
              },
              {
                id: 'terca-maior',
                label: 'Terça Maior',
                shortTag: '4 casas • Sol (3ª) → Si (2ª)',
                semitoneOffsets: [0, 4],
                explanation:
                  'A terça maior (4 semitons) é o intervalo luminoso entre a 3ª corda solta (Sol) e a 2ª corda solta (Si), a única exceção da afinação padrão.'
              },
              {
                id: 'quarta-justa',
                label: 'Quarta Justa',
                shortTag: '5 casas • Afinação entre cordas',
                semitoneOffsets: [0, 5],
                explanation:
                  'A quarta justa (5 semitons, equivalente à 5ª casa) conecta os pares E–A, A–D, D–G e B–E na afinação padrão do violão.'
              }
            ]
          }
        }
      ]
    },

    // =========================================================================
    // 1.2 — DEEP-DIVE: ACÚSTICA APLICADA
    // =========================================================================
    {
      id: 'vol-01-acustica',
      volumeId: 'vol-01',
      code: '1.2',
      kind: 'deep-dive',
      title: 'Acústica Aplicada: Série Harmônica e Temperamento Igual (12-TET)',
      subtitle:
        'Entenda por que nenhum violão com trastes retos afina 100% em todas as tonalidades ao mesmo tempo — e como lidar com isso ao afinar.',
      estimatedStudyDays: '3 a 4 dias',
      categories: ['acustica', 'braco'],
      whyItMatters:
        'Todo violonista já passou pela frustração de afinar perfeitamente um acorde de E ou G e notar que o D ou o C logo depois soa levemente "batendo". Isso não é defeito do seu ouvido nem necessariamente do instrumento: é uma consequência inevitável da matemática da série harmônica colidindo com trastes fixos.',
      whenToUse: [
        {
          context: 'Ao afinar o violão para gravações ou apresentações',
          example:
            'Evite afinar apenas comparando harmônicos naturais das casas 7 e 5 sem conferir acordes reais da música que você vai tocar.'
        },
        {
          context: 'Ao ajustar entonação (oitavas) ou escolher capotraste',
          example:
            'Pressionar com excesso de força estica a corda e soma cents extras em cima do desvio natural do temperamento igual.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '1.2.1 O que realmente soa dentro de uma única corda',
          paragraphs: [
            'Quando você toca a 6ª corda solta (`E2 ≈ 82,4 Hz`), ela não vibra apenas como um único arco inteiro entre a pestana e o cavalete. Ao mesmo tempo, a corda se subdivide em metades, terços, quartos, quintos e sextos — uma cascata física de ondas simultâneas conhecida como {{term:serie-harmonica|série harmônica}}. O 2º parcial vibra a `2f` (oitava `E3`); o 3º parcial vibra a `3f` (oitava + 5ª justa `B3`); o 4º vibra a `4f` (`E4`); e o 5º vibra a `5f` (duas oitavas + 3ª maior `G♯4`). Quanto mais agudos os parciais presentes e mais forte a sua proporção, mais brilhante é o timbre da corda.',
            'É dessa física pura que nasce a {{term:entonacao-justa|Entonação Justa}}: intervalos construídos por razões inteiras simples (`2:1`, `3:2`, `5:4`) alinham suas cristas regularmente e soam absolutamente imóveis, sem nenhuma pulsação incômoda de volume (batimento). Por isso, quando duas pessoas cantam juntas uma 5ª ou uma 3ª à capela, o ouvido busca intuitivamente essas proporções exatas da série harmônica.'
          ]
        },
        {
          type: 'interval-comparator',
          title: 'Laboratório • Razões da Série Harmônica (2:1, 3:2, 5:4)',
          items: [
            {
              id: 'octave-ratio',
              label: 'Oitava (2:1)',
              notesLabel: 'E2 → E3',
              detail: '2º parcial da série (0 cents de desvio)',
              semitones: 12,
              midiNotes: [40, 52]
            },
            {
              id: 'fifth-ratio',
              label: 'Quinta Justa (≈ 3:2)',
              notesLabel: 'E2 → B2',
              detail: '3º parcial: 700 cents (12-TET) vs 702 cents (Justa)',
              semitones: 7,
              midiNotes: [40, 47]
            },
            {
              id: 'm3-ratio',
              label: 'Terça Maior (≈ 5:4)',
              notesLabel: 'E2 → G♯2',
              detail: '5º parcial: 400 cents (12-TET) vs 386 cents (Justa)',
              semitones: 4,
              midiNotes: [40, 44]
            }
          ]
        },
        {
          type: 'prose',
          heading: '1.2.2 Por que 12-TET e harmônicos naturais divergem',
          paragraphs: [
            'Se construíssemos trastes seguindo apenas as razões puras da Entonação Justa a partir de Mi Maior, um acorde de Fá ou Si♭ soaria dramaticamente desafinado. O {{term:temperamento-igual|Temperamento Igual (12-TET)}} resolve o impasse dividindo a oitava em 1200 cents iguais (100 cents por semitom). Nessa divisão, a 5ª justa perde apenas **2 cents** (quase imperceptível), mas a 3ª maior fica **14 cents mais aguda** do que a terça pura `5:4`.',
            'Essa diferença explica por que afinar o violão exclusivamente pelos {{term:harmonico-natural|harmônicos naturais}} das casas 5 e 7 acumula um pequeno erro cumulativo em comparação às casas temperadas: o harmônico da 7ª casa produz uma 5ª pura de 702 cents, e não a 5ª temperada de 700 cents que os trastes exigem.'
          ]
        },
        {
          type: 'deep-dive',
          title: 'A Coma Pitagórica: por que 12 quintas não fecham 7 oitavas',
          paragraphs: [
            'Doze saltos puros de quinta (`(3/2)^12 ≈ 129,746`) não dão o mesmo resultado que sete oitavas puras (`2^7 = 128`). Essa sobra de cerca de 23,5 cents — a **Coma Pitagórica** — obrigou os construtores de instrumentos de trastes fixos a "achatar" cada quinta em ≈ 2 cents para fechar o círculo das 12 tonalidades.'
          ],
          formula: '(3/2)^12 ÷ 2^7 ≈ 1,01364 (+23,46 cents)'
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            customPresetLabel: 'Nós Harmônicos (Casas 5, 7 e 12)',
            lockedPositions: [
              { string: 6, fret: 5 },
              { string: 6, fret: 7 },
              { string: 6, fret: 12 },
              { string: 5, fret: 5 },
              { string: 5, fret: 7 },
              { string: 5, fret: 12 },
              { string: 4, fret: 5 },
              { string: 4, fret: 7 },
              { string: 4, fret: 12 },
              { string: 3, fret: 5 },
              { string: 3, fret: 7 },
              { string: 3, fret: 12 },
              { string: 2, fret: 5 },
              { string: 2, fret: 7 },
              { string: 2, fret: 12 },
              { string: 1, fret: 5 },
              { string: 1, fret: 7 },
              { string: 1, fret: 12 }
            ],
            title: 'Mapa dos Principais Nós da Série Harmônica no Braço'
          }
        },
        {
          type: 'practical-context',
          label: 'Aplicação Real',
          title: 'Como afinar de forma inteligente na prática',
          items: [
            {
              context: 'Afinando para músicas com acordes abertos',
              example:
                'Depois de passar o afinador digital, toque o acorde central da música (ex: G ou D) e faça microajustes na corda que soar "batendo" (especialmente a 3ª do acorde).'
            },
            {
              context: 'Evitando desafinação por pressão excessiva',
              example:
                'Em violões de trastes altos (jumbo), apertar com força exagerada empurra a corda até a madeira e sobe a nota em 10 a 20 cents — mais que o próprio desvio do 12-TET.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 1.3 — DEEP-DIVE: TIMBRE E AFINAÇÕES ALTERNATIVAS
    // =========================================================================
    {
      id: 'vol-01-timbre-afinacoes',
      volumeId: 'vol-01',
      code: '1.3',
      kind: 'deep-dive',
      title: 'Timbre na Mão Direita e Lógica das Afinações Alternativas',
      subtitle:
        'Como mudar completamente a cor sonora do violão alterando o ponto de ataque da mão direita e reconfigurando as cordas soltas.',
      estimatedStudyDays: '4 a 5 dias',
      categories: ['tecnica', 'braco', 'acustica'],
      whyItMatters:
        'Muitos violonistas acreditam que timbre depende apenas do modelo do violão ou do encordoamento, mas duas técnicas simples — onde sua mão direita ataca a corda e como você organiza as cordas soltas — transformam um mesmo instrumento em um cravo brilhante, um violoncelo quente ou uma harpa modal.',
      whenToUse: [
        {
          context: 'Criar contraste entre verso e refrão sem mudar acordes',
          example:
            'Toque o verso em sul tasto (sobre a escala) com polpa dos dedos e abra o refrão mais próximo ao cavalete (sul ponticello).'
        },
        {
          context: 'Arranjos acústicos solo, folk celta e rock progressivo',
          example:
            'Afinações como Drop D, DADGAD, Open D e Open G liberam baixos graves em Ré e cordas soltas ressonantes que sustentam a harmonia sozinhas.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '1.3.1 A física do timbre na mão direita',
          paragraphs: [
            'O ponto onde o dedo ou a palheta coloca a corda em movimento funciona como um filtro acústico mecânico que escolhe quais parciais da {{term:serie-harmonica|série harmônica}} ganham destaque. Atacar perto da boca ou sobre os últimos trastes da escala — técnica chamada {{term:sul-tasto}} — coloca o impulso próximo ao centro da corda, suprimindo os parciais mais agudos e privilegiando a frequência fundamental. O resultado é um som aveludado, redondo e intimista, ideal para dedilhados de {{term:pima|P-I-M-A}} na Bossa Nova e no Folk.',
            'Ao deslizar a mão direita na direção do cavalete — {{term:sul-ponticello}} —, você excita com muito mais energia os harmônicos superiores, deixando a fundamental mais contida e tornando o timbre incisivo, definido e com ataque imediato. Somando a escolha entre **polpa do dedo** (calor e doçura), **unha** (projeção e nitidez para arranjos solo) e **palheta** (ataque uniforme para bases), você ganha um estúdio de timbres no próprio punho direito sem precisar trocar de instrumento.'
          ]
        },
        {
          type: 'prose',
          heading: '1.3.2 A lógica geométrica das afinações alternativas',
          paragraphs: [
            'Uma {{term:afinacao-aberta|afinação alternativa}} não existe para complicar a leitura, mas para reorganizar o violão em função de uma tonalidade ou textura específica. Em **Drop D** (`D–A–D–G–B–E`), basta descer a 6ª corda um tom inteiro para ganhar extensão grave e formar power chords com apenas um dedo transversal nas casas das cordas 6, 5 e 4.',
            'Já em **DADGAD** (`D–A–D–G–A–D`), as cordas soltas formam naturalmente um acorde suspenso (`Dsus4`), eliminando a terça e deixando o campo aberto para linhas melódicas em Ré Maior ou Ré Menor sobre um {{term:drone}} contínuo. Por fim, **Open D** (`D–A–D–F♯–A–D`) e **Open G** (`D–G–D–G–B–D`) transformam todas as cordas soltas em uma tríade maior pronta — bastando uma pestana reta em qualquer casa para transportar o acorde maior inteiro. Selecione essas afinações no braço interativo abaixo para comparar o mapa.'
          ]
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'dadgad',
            frets: 12,
            initialPresetKey: 'open',
            title: 'Laboratório • Braço em DADGAD (Alterne para Drop D, Open D e Open G)'
          }
        },
        {
          type: 'exercise',
          exerciseId: DADGAD_DRONE_EXERCISE.id,
          exercise: DADGAD_DRONE_EXERCISE
        }
      ]
    }
  ]
};
