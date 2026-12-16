import type { RealSongStudy } from '../../types/curriculum';

export const REAL_SONG_STUDIES: RealSongStudy[] = [
  {
    id: 'real-vol-01-nothing-else-matters',
    title: 'Nothing Else Matters',
    artist: 'Metallica',
    year: 1991,
    volumeNumber: 1,
    chapterId: 'vol-01-core',
    linkedChapterIds: ['vol-01-core', 'vol-01-acustica'],
    difficulty: 'iniciante',
    keySignature: 'Mi menor (1♯ — F♯)',
    timeSignatureLabel: '6/8',
    bpm: 46,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol01',
    localMatchKeywords: ['nothing else matters'],
    preferredTrackHint: 'Acoustic',
    analysisStatus: 'preliminary',
    whyThisSong:
      'Os primeiros compassos são literalmente uma aula sobre a {{term:afinacao-padrao}}: tocam-se apenas as cordas 6, 3, 2 e 1 soltas (`E–G–B–E`) antes de caminhar pela 1ª corda mapeando {{term:semitom|semitons}} e {{term:tom|tons}} e usando {{term:harmonico-natural|harmônicos naturais}} na 12ª casa.',
    conceptsApplied: [
      'Ressonância das cordas soltas em Mi menor (E–G–B–E)',
      'Mapeamento melódico de tons e semitons na 1ª corda',
      'Harmônicos naturais na 12ª casa e extensão até o traste 12',
      'Dedilhado P-I-M-A constante em 6/8'
    ],
    practiceSteps: [
      'Carregue seu arquivo `.gp5`/`.gpx` de *Nothing Else Matters* acima e selecione a faixa de violão/guitarra limpa no Mixer.',
      'Treine os primeiros 4 compassos focando apenas na regularidade de `p–i–m–a–m–i` sobre as cordas soltas.',
      'Quando entrar a caminhada na 1ª corda (casas 7, 8, 12, 10, 8, 7), observe a alternância entre intervalos de 1 semitom e 1 tom.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Introdução · Cordas Soltas em Mi Menor',
        chordSymbol: 'Em',
        romanNumeral: 'i',
        conceptFocus: 'Afinação padrão formando tríade aberta sem mão esquerda',
        coachingNote:
          'As cordas 6, 3, 2 e 1 soltas entregam exatamente as notas de Mi menor (`E–G–B–E`). Sinta o timbre natural do instrumento sem pressionar nenhum {{term:traste}}.',
        rightHandTip: 'Polegar na 6ª corda; indicador (3ª), médio (2ª) e anelar (1ª).'
      },
      {
        startBar: 5,
        endBar: 16,
        sectionLabel: 'Tema da 1ª Corda & Harmônicos',
        chordSymbol: 'Em → D → C → Am → B7',
        romanNumeral: 'i → ♭VII → ♭VI → iv → V7',
        conceptFocus: 'Caminhada por semitons/tons e harmônicos da 12ª casa',
        coachingNote:
          'A melodia caminha pela 1ª corda usando a distância de 1 {{term:semitom}} (casas 7–8) e 1 {{term:tom}} (casas 5–7–8–10–12), combinada a {{term:harmonico-natural|harmônicos naturais}} na metade da corda.',
        rightHandTip: 'Toque os harmônicos exatamente acima do traste metálico da casa 12 sem apertar contra a madeira.'
      }
    ]
  },
  {
    id: 'real-vol-02-wish-you-were-here',
    title: 'Wish You Were Here',
    artist: 'Pink Floyd',
    year: 1975,
    volumeNumber: 2,
    chapterId: 'vol-02-core',
    linkedChapterIds: ['vol-02-core'],
    difficulty: 'iniciante',
    keySignature: 'Sol Maior (1♯ — F♯)',
    timeSignatureLabel: '4/4',
    bpm: 64,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol02',
    localMatchKeywords: ['wish you were here'],
    preferredTrackHint: 'Acoustic',
    analysisStatus: 'preliminary',
    whyThisSong:
      'Referência máxima de controle de {{term:pulso}} e {{term:dinamica}} no violão de aço: combina um riff inicial com ligados rítmicos precisos sobre o pêndulo de `4/4` e uma base com {{term:dedo-pivo|dedos-pivô}} na 1ª e 2ª cordas.',
    conceptsApplied: [
      'Pêndulo contínuo de mão direita em 4/4',
      'Ligados rítmicos (hammer-on e slide) dentro do tempo',
      'Contraste entre notas graves isoladas e rasgueios cheios',
      'Ancoragem de dedos 3 e 4 nas casas 3 das primas'
    ],
    practiceSteps: [
      'Ligue o metrônomo do player a 80% da velocidade e conte `1-e-2-e-3-e-4-e` durante o riff de abertura.',
      'Isole em loop A–B os compassos do riff `Em7 → G` até os hammer-ons soarem no tempo exato.',
      'Na entrada do verso (`C → D → Am → G`), mantenha o pêndulo do braço direito fluindo sem interrupção.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 12,
        sectionLabel: 'Introdução · Riff de Abertura (Em7 ↔ G)',
        chordSymbol: 'Em7 ↔ G',
        romanNumeral: 'vi7 ↔ I',
        conceptFocus: 'Riff melódico em 4/4 intercalado com rasgueios de acorde',
        coachingNote:
          'Observe como o violão alterna frases curtas na pentatônica de Sol Maior com ataques abertos do acorde, mantendo o {{term:compasso}} `4/4` estável sem acelerar nos ligados ({{term:hammer-on}}).',
        rightHandTip: 'Mantenha o antebraço solto; destaque a batida para baixo nos tempos 1 e 3.'
      },
      {
        startBar: 13,
        endBar: 32,
        sectionLabel: 'Verso · Cadência Aberta em Pêndulo',
        chordSymbol: 'C → D → Am → G',
        romanNumeral: 'IV → V → ii → I',
        conceptFocus: 'Levada constante em colcheias e controle de dinâmica',
        coachingNote:
          'A base em `C → D/F♯ → Am → G` cria suspense antes de resolver no `I`. Repare na {{term:sincope}} suave da palheta antecipando as trocas de acorde.',
        rightHandTip: 'Não trave o pulso nas pausas: deixe o braço continuar subindo e descendo no ar.'
      }
    ]
  },
  {
    id: 'real-vol-03-dust-in-the-wind',
    title: 'Dust in the Wind',
    artist: 'Kansas',
    year: 1977,
    volumeNumber: 3,
    chapterId: 'vol-03-core',
    linkedChapterIds: ['vol-03-core', 'vol-03-inversoes-triades'],
    difficulty: 'intermediario',
    keySignature: 'Dó Maior / Lá Menor (0♯/0♭)',
    timeSignatureLabel: '4/4',
    bpm: 94,
    tuningLabel: 'Padrão (Faixa 3 do .gp em Nashville Tuning — mesmos shapes)',
    localFilePrefix: 'vol03',
    localMatchKeywords: ['dust in the wind'],
    preferredTrackHint: 'Martin D-28',
    analysisStatus: 'synced',
    whyThisSong:
      'É uma aula viva de {{term:triade|tríades}}, suspensões e {{term:inversao|inversões}}: mantendo exatamente o mesmo padrão de {{term:fingerpicking}} (`Travis picking`), o arranjo altera apenas a 2ª corda (`B` solta, casa 1 `C`, casa 3 `D`) para transformar o caráter de cada tríade. Na Faixa 3 (`Martin D-28`) deste Guitar Pro, você vê o arranjo completo em {{term:arpejo}}; embora a gravação use *Nashville Tuning* (cordas graves uma oitava acima), os desenhos de mão esquerda são idênticos aos da {{term:afinacao-padrao}}.',
    conceptsApplied: [
      'Formação de tríades Maiores e Menores (C vs. Am)',
      'Efeito da suspensão (sus2 e sus4) substituindo a terça',
      'Inversões para linha de baixo descendente (C → G/B → Am → Am/G → D/F♯)',
      'Independência rítmica P-I-M-A contínuo e tríades na região aguda (casas 7–10)'
    ],
    practiceSteps: [
      'No player acima, confirme que a Faixa 3 (`Kerry Livgren | Martin D-28`) está selecionada e treine a Introdução (Comp. 2–9) em loop a 70% da velocidade.',
      'Observe na tablatura como o dedo indicador e o mínimo mudam apenas a 2ª corda (casas 3, 1 e solta) mantendo o Travis picking estável no {{term:pulso}}.',
      'Nos Versos (Comp. 10–17 e 22–29) e Refrões (Comp. 18–21 e 30–36), acompanhe as descidas de baixo (`C → G/B → Am → Am/G` e `D/F♯ → G → Am`).',
      'Na ponte do Solo de Violino (Comp. 33–44), identifique os shapes agudos nas casas 7 a 10 sem perder a continuidade da mão direita.'
    ],
    measureGuides: [
      {
        startBar: 2,
        endBar: 9,
        sectionLabel: 'Introdução · Tríades & Suspensões em C e Am',
        chordSymbol: 'C → Cmaj7 → Cadd9 → C / Asus2 → Asus4 → Am → Asus2',
        romanNumeral: 'I / vi',
        conceptFocus: 'Como uma única nota móvel altera a cor da tríade',
        coachingNote:
          'Logo após a pausa inicial (Comp. 1), os compassos 2 a 9 mantêm o mesmo desenho de `C` e `Am` alterando só a 2ª corda: `D` (casa 3 = `Cadd9`), `C` (casa 1 = `C`), `B` (solta = `Cmaj7` sobre `C`, ou `Asus2` sem terça sobre `Am`). Veja na prática a diferença entre tríade maior, menor e {{term:acorde-suspenso}}.',
        rightHandTip: 'O polegar alterna 5ª e 4ª cordas enquanto indicador (3ª) e médio (2ª) completam o padrão de 8 colcheias por compasso.'
      },
      {
        startBar: 10,
        endBar: 17,
        sectionLabel: 'Verso 1 · Baixo Descendente e Inversão G/B',
        chordSymbol: 'C → G/B → Am → Am/G → Dm7 → Am → G/B',
        romanNumeral: 'I → V6 → vi → vi/♭7 → ii7 → vi → V6',
        conceptFocus: 'Inversões e condução suave de baixos por graus conjuntos',
        coachingNote:
          'Os versos encadeiam duas voltas onde o baixo caminha passo a passo (`C → B → A → G → F → E` via `C → G/B → Am → Am/G → Dm7`). Em vez de saltar pelo braço, o uso da {{term:inversao}} `G/B` garante excelente {{term:conducao-de-vozes}}.',
        rightHandTip: 'Antecipe a troca do dedo no baixo no último semicolcheia/colcheia do compasso, como indicado nas ligações da tablatura.'
      },
      {
        startBar: 18,
        endBar: 21,
        sectionLabel: 'Refrão 1 · Inversão D/F♯ e Tensão Emotiva',
        chordSymbol: 'D/F♯ → G → Am → Am/G → D/F♯ → G → Am → G/B',
        romanNumeral: 'II6 → V → vi → vi/♭7',
        conceptFocus: 'Terça maior no baixo (D/F♯) conectando à subdominante/relativa',
        coachingNote:
          'O refrão rompe o ciclo do verso atacando `D/F♯` (tríade de Ré maior com a terça F♯ na 6ª corda casa 2) resolvendo em `G` e `Am`. Esse acorde emprestado do modo Dórico/Sol Maior injeta luminosidade dramática antes de retornar à melodia principal.',
        rightHandTip: 'Para `D/F♯`, use o polegar da mão esquerda por cima do braço na 6ª corda casa 2 ou faça pestana parcial com o indicador.'
      },
      {
        startBar: 22,
        endBar: 29,
        sectionLabel: 'Verso 2 · Consolidação do Travis Picking',
        chordSymbol: 'C → G/B → Am → Am/G → Dm7 → Am',
        romanNumeral: 'I → V6 → vi → vi/♭7 → ii7 → vi',
        conceptFocus: 'Manutenção do padrão contínuo entre voz e violão',
        coachingNote:
          'O Verso 2 repete a arquitetura harmônica de `I → V6 → vi → ii7` (compassos 22 a 29). Use este trecho para testar se o dedilhado já acontece no piloto automático enquanto você lê apenas o nome dos acordes e a relação intervalar.',
        rightHandTip: 'Controle a {{term:dinamica}} mantendo o polegar presente, mas sem encobrir as notas cantadas nas cordas 2 e 1.'
      },
      {
        startBar: 30,
        endBar: 36,
        sectionLabel: 'Refrão 2 & Ponte Aguda · Tríades no Braço (Casas 7–10)',
        chordSymbol: 'D/F♯ → G → Am → Am(casa 8) → Am/G → Fmaj7 → Dm9/F',
        romanNumeral: 'II6 → V → vi → ♭VI → iv',
        conceptFocus: 'Transportando inversões de tríades para regiões agudas',
        coachingNote:
          'Após repetir `D/F♯ → G → Am` (Comp. 30–32), o compasso 33 sobe o violão para a região das casas 7 a 10 mantendo a 2ª corda solta (`B` como nota-pedal em {{term:intervalo}} de 9ª). Observe o baixo descendo `A → G → F` com sonoridade orquestral antes do solo.',
        rightHandTip: 'Deixe a corda solta soar livre enquanto desliza os dedos pelas casas 7, 8 e 10 nas cordas médias.'
      },
      {
        startBar: 37,
        endBar: 52,
        sectionLabel: 'Solo de Violino · Acompanhamento Agudo & Retorno à Intro',
        chordSymbol: 'Am → Am/G → Fmaj7 → Dm9/F → [Retorno Intro C/Am]',
        romanNumeral: 'vi → vi/♭7 → ♭VI → I',
        conceptFocus: 'Sustentação rítmica em seção instrumental longa',
        coachingNote:
          'Nos compassos 37 a 44 o violão sustenta a cama harmônica aguda sob o solo de violino e cello; a partir do compasso 45 volta integralmente ao ciclo de suspensões da Introdução (`C ↔ Am`) preparando a reentrada da voz.',
        rightHandTip: 'Evite acelerar nos compassos 45–52 ao voltar para a região grave; confira com o metrônomo em 94 BPM.'
      },
      {
        startBar: 53,
        endBar: 68,
        sectionLabel: 'Verso 3 & Refrão Final · Resistência e Dinâmica',
        chordSymbol: 'C → G/B → Am → Dm7 / D/F♯ → G → Am',
        romanNumeral: 'I → V6 → vi → ii7 / II6 → V → vi',
        conceptFocus: 'Resistência muscular com regularidade de colcheias',
        coachingNote:
          'Compasso 53 a 60 fecham o último verso e 61 a 68 duplicam a energia do refrão antes da cadência final. Repare como todas as tensões construídas até aqui continuam usando os mesmos blocos fundamentais de {{term:triade|tríades}} e inversões do Volume 3.',
        rightHandTip: 'Relaxe o antebraço direito a cada troca para não tencionar o polegar no terço final da música.'
      },
      {
        startBar: 69,
        endBar: 80,
        sectionLabel: 'Outro · Suspensões Finais em Lá Menor',
        chordSymbol: 'Am → Asus4 → Asus2 → Am',
        romanNumeral: 'vi → visus4 → visus2 → vi',
        conceptFocus: 'Resolução aberta alternando terça menor, quarta e segunda',
        coachingNote:
          'Os compassos finais (69 a 80) retomam o motivo em Lá menor oscilando continuamente entre `Am`, `Asus4` e `Asus2` até o rasgueio lento de encerramento em `Am` no compasso 80.',
        rightHandTip: 'Diminua gradualmente a força de ataque nos últimos 4 compassos até o acorde final aberto.'
      }
    ]
  },
  {
    id: 'real-vol-04-under-the-bridge',
    title: 'Under the Bridge',
    artist: 'Red Hot Chili Peppers',
    year: 1991,
    volumeNumber: 4,
    chapterId: 'vol-04-core',
    linkedChapterIds: ['vol-04-core'],
    difficulty: 'intermediario',
    keySignature: 'Mi Maior (4♯ — F♯, C♯, G♯, D♯)',
    timeSignatureLabel: '4/4',
    bpm: 84,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol04',
    localMatchKeywords: ['under the bridge'],
    preferredTrackHint: 'Stratocaster',
    analysisStatus: 'preliminary',
    whyThisSong:
      'Um dos melhores exemplos de música real para enxergar o {{term:caged|Sistema CAGED}} em funcionamento: John Frusciante toca `D` no molde de `C` (casa 2–5), `F♯` no molde de `E`, e no verso encadeia acordes de Mi Maior ornamentando notas da {{term:escala-maior}} dentro de cada molde.',
    conceptsApplied: [
      'Sistema CAGED conectando moldes de C, E e A no braço',
      'Armadura de Mi Maior (4♯) e Fá♯ menor',
      'Ornamentações (hammer-ons/pull-offs) dentro de formas CAGED',
      'Transição entre arpejo de abertura e levada de verso'
    ],
    practiceSteps: [
      'Na introdução, identifique o shape de `C` deslocado 2 casas à frente para formar `D` (com F♯ na 5ª corda casa 9? não, casas 2–5).',
      'Pratique o verso (`E → B → C♯m → G♯m → A`) observando os ornamentos na 3ª e 4ª cordas dentro das formas de E e A.',
      'Use o loop A–B para estabilizar as trocas rápidas com o polegar por cima do braço ou pestana limpa.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 12,
        sectionLabel: 'Introdução · Moldes CAGED de C e E',
        chordSymbol: 'D (molde C) → F♯ (molde E)',
        romanNumeral: 'I → III (em Ré/F♯)',
        conceptFocus: 'Visualizando formas móveis de C e E fora da 1ª região',
        coachingNote:
          'A abertura prova na hora por que o {{term:caged}} existe: em vez de tocar um `D` comum na casa 2, Frusciante usa o molde de `C` na 5ª casa e o molde de `E` na 2ª casa (`F♯`), conseguindo ligar baixos e notas agudas em arpejo fluido.',
        rightHandTip: 'Arpeje com clareza destacando a caminhada de baixo entre as frases.'
      },
      {
        startBar: 13,
        endBar: 32,
        sectionLabel: 'Verso · Mi Maior (4♯) e Ornamentos no Braço',
        chordSymbol: 'E → B → C♯m → G♯m → A',
        romanNumeral: 'I → V → vi → iii → IV',
        conceptFocus: 'Campo harmônico de Mi Maior com hammer-ons escala acima',
        coachingNote:
          'Todos os acordes pertencem à {{term:armadura-de-clave}} de Mi Maior (4♯). Repare como os pequenos preenchimentos usam exatamente a {{term:escala-maior}} de Mi em torno de cada desenho CAGED.',
        rightHandTip: 'Evite abafar as cordas vizinhas ao executar os ligados dentro do acorde.'
      }
    ]
  },
  {
    id: 'real-vol-05-dont-look-back-in-anger',
    title: "Don't Look Back in Anger",
    artist: 'Oasis',
    year: 1995,
    volumeNumber: 5,
    chapterId: 'vol-05-core',
    linkedChapterIds: ['vol-05-core', 'vol-09-core'],
    difficulty: 'iniciante',
    keySignature: 'Dó Maior (0♯/0♭)',
    timeSignatureLabel: '4/4',
    bpm: 82,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol05',
    localMatchKeywords: ['dont look back in anger', "don't look back in anger"],
    analysisStatus: 'preliminary',
    whyThisSong:
      'Construída diretamente sobre o {{term:campo-harmonico}} de Dó Maior com baixo descendente (`C → G/B → Am → E7 → F → G → C`) — a ponte perfeita para ouvir as três {{term:funcao-harmonica|funções harmônicas}} (Tônica, Subdominante e Dominante) mais um toque de dominante secundário (`E7`) e `iv` menor (`Fm`).',
    conceptsApplied: [
      'Campo Harmônico completo de Dó Maior (I – V – vi – IV)',
      'Funções Tônica, Subdominante e Dominante na prática',
      'Dominante secundário E7 (V/vi) substituindo Em antes de F',
      'Empréstimo modal clássico F → Fm → C no pré-refrão/final'
    ],
    practiceSteps: [
      'Toque a sequência do verso (`C → G → Am → E7 → F → G → C`) cantando mentalmente o grau de cada acorde.',
      'Preste atenção ao choque dramático no compasso de `E7` (nota Sol♯) e depois no `Fm` (nota Lá♭) antes de voltar a `C`.',
      'Combine com o Ciclo das Quintas do Volume 5 para transpor a mesma progressão para Sol Maior.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 16,
        sectionLabel: 'Verso · A Sequência Cânone com E7',
        chordSymbol: 'C → G → Am → E7 → F → G → C',
        romanNumeral: 'I → V → vi → V/vi → IV → V → I',
        conceptFocus: 'Funções harmônicas + saída elegante via E7',
        coachingNote:
          'A espinha dorsal segue o {{term:campo-harmonico}} de Dó (`I–V–vi–IV–V–I`), mas coloca `E7` ({{term:dominante-secundario}} de `Am`) no lugar de `Em`, injetando tensão antes de cair em `F`.',
        rightHandTip: 'Mantenha batida firme em 4/4 alternando ataques secos e abertos.'
      },
      {
        startBar: 17,
        endBar: 36,
        sectionLabel: 'Pré-Refrão & Refrão · F → Fm → C',
        chordSymbol: 'F → Fm → C → G → Am',
        romanNumeral: 'IV → iv → I → V → vi',
        conceptFocus: 'Empréstimo modal no IV grau e retorno à Tônica',
        coachingNote:
          'O momento `F → Fm → C` aplica o {{term:emprestimo-modal}} do quarto grau menor: a terça desce de Lá para Lá♭ criando nostalgia imediata antes do refrão em `C`.',
        rightHandTip: 'Se `Fm` em pestana cansar no início, apoie o polegar firme atrás do braço na 1ª casa.'
      }
    ]
  },
  {
    id: 'real-vol-06-stairway-to-heaven',
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    year: 1971,
    volumeNumber: 6,
    chapterId: 'vol-06-core',
    linkedChapterIds: ['vol-06-core', 'vol-03-inversoes-triades'],
    difficulty: 'intermediario',
    keySignature: 'Lá Menor (0♯/0♭)',
    timeSignatureLabel: '4/4',
    bpm: 72,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol06',
    localMatchKeywords: ['stairway to heaven'],
    analysisStatus: 'preliminary',
    whyThisSong:
      'Reúne quase todo o Volume 6 em uma única obra: a abertura no violão usa um clichê cromático descendente que cruza Lá menor natural e {{term:menor-harmonica}} (`A → G♯ → G → F♯ → F`), e o clímax final apresenta um dos solos mais célebres da {{term:pentatonica}} menor de Lá.',
    conceptsApplied: [
      'Clichê cromático menor (Am → Am/G♯ → Am/G → D/F♯ → Fmaj7)',
      'Interação entre menor natural, harmônica (G♯) e dórica (F♯)',
      'Condução de vozes no violão com dedilhado P-I-M-A',
      'Fraseado na Pentatônica Menor de Lá + bends expressivos'
    ],
    practiceSteps: [
      'Pratique apenas a introdução lenta (`Am → Am/G♯ → Am/G → D/F♯ → Fmaj7`) ouvindo a linha descendente na 4ª corda (casas 7 → 6 → 5 → 4 → 3).',
      'Observe a mudança de cor do `G♯` (sensível da menor harmônica) para o `G` natural (menor natural) e `F♯` (dórico).',
      'Avance até a seção do solo para identificar a caixa 1 da pentatônica de Lá menor na 5ª casa.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 16,
        sectionLabel: 'Introdução Acústica · Linha Cromática Menor',
        chordSymbol: 'Am → Am/G♯ → Am/G → D/F♯ → Fmaj7 → G → Am',
        romanNumeral: 'i → i(maj7)/7M → i7/♭7 → IV/3 → ♭VImaj7 → ♭VII → i',
        conceptFocus: 'Descida cromática misturando as três escalas menores',
        coachingNote:
          'A 4ª corda desce semitom a semitom (`A → G♯ → G → F♯ → F`), enquanto as primas desenham arpejos delicados. Essa única linha sintetiza {{term:menor-harmonica}}, menor natural e {{term:modo-dorico}}.',
        rightHandTip: 'Toque a nota mais grave e a mais aguda juntas no início de cada acorde com polegar e anelar.'
      },
      {
        startBar: 17,
        endBar: 48,
        sectionLabel: 'Desenvolvimento & Solo · Pentatônica de Lá Menor',
        chordSymbol: 'Am → G → F',
        romanNumeral: 'i → ♭VII → ♭VI',
        conceptFocus: 'Fraseado pentatônico sobre cadência eólia',
        coachingNote:
          'Na reta final, a base gira em torno da cadência eólia `Am → G → F`, abrindo espaço perfeito para frases na {{term:pentatonica}} menor de Lá (`A–C–D–E–G`).',
        rightHandTip: 'Cuide da afinação dos bends de 1 tom ao atingir o clímax da frase.'
      }
    ]
  },
  {
    id: 'real-vol-07-garota-de-ipanema',
    title: 'Garota de Ipanema',
    artist: 'Tom Jobim & João Gilberto',
    year: 1962,
    volumeNumber: 7,
    chapterId: 'vol-07-core',
    linkedChapterIds: ['vol-07-core', 'vol-09-core'],
    difficulty: 'avancado',
    keySignature: 'Fá Maior (1♭ — B♭)',
    timeSignatureLabel: '4/4 (Bossa Nova)',
    bpm: 128,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol07',
    localMatchKeywords: ['garota de ipanema', 'girl from ipanema'],
    analysisStatus: 'preliminary',
    whyThisSong:
      'O laboratório definitivo do Volume 7: quase não usa tríades simples, construindo todo o discurso sobre {{term:tetrade|tétrades}} (`7M`, `m7`, `7`), {{term:shell-voicing|shell voicings}}, {{term:conducao-de-vozes}} mínima (`F7M → G7 → Gm7 → G♭7(♯11) → F7M`) e a {{term:batida-bossa}}.',
    conceptsApplied: [
      'Tétrades maj7, m7 e 7 dominante com tensões (9ª, 13ª, ♯11)',
      'Condução econômica de vozes (3ªs e 7ªs deslizando por semitom)',
      'Substituto trítono (SubV7 = G♭7) resolvendo meio tom abaixo',
      'Forma AABA e modulação súbita na ponte'
    ],
    practiceSteps: [
      'Comece apenas tocando os blocos da parte A devagar, sem batida, para mapear os {{term:shell-voicing|shell voicings}}.',
      'Observe como `Gm7 → G♭7 → F7M` move o baixo cromaticamente (`G → G♭ → F`) mantendo notas-guia quase imóveis.',
      'Adicione a batida de Bossa Nova em 2 compassos usando o controle de velocidade em 70%.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 16,
        sectionLabel: 'Seção A · Tétrades, II7 Lídio e SubV7',
        chordSymbol: 'F7M → G7(13) → Gm7 → G♭7(♯11) → F7M',
        romanNumeral: 'Imaj7 → II7 → ii7 → SubV7 → Imaj7',
        conceptFocus: 'Tétrades com tensões e condução cromática',
        coachingNote:
          'A peça abre em `F7M`, surpreende com `G7(13)` ({{term:modo-lidio|Lídio}} com nota `B` natural) e desce por `Gm7 → G♭7` ({{term:subv7}}) até `F7M`, mostrando a máxima economia de {{term:conducao-de-vozes}}.',
        rightHandTip: 'Omita a 5ª justa nos voicings e ataque com a polpa perto da escala ({{term:sul-tasto}}).'
      },
      {
        startBar: 17,
        endBar: 32,
        sectionLabel: 'Seção B (Ponte) · Modulação Meio Tom Acima',
        chordSymbol: 'F♯7M → B7 → F♯m7 → D7 → Gm7 → E♭7 → Am7 → D7 → Gm7 → C7',
        romanNumeral: '♭II → II–V em centros distantes → retorno a F',
        conceptFocus: 'Forma AABA e modulações encadeadas por ii–V',
        coachingNote:
          'Na ponte da {{term:forma-aaba}}, Tom modula abruptamente para F♯7M (meio tom acima!) e volta à tonalidade original por cadeias `ii–V` encadeadas até retornar à seção A.',
        rightHandTip: 'Mantenha o polegar nos tempos 1 e 3 sem perder o balanço durante as trocas rápidas.'
      }
    ]
  },
  {
    id: 'real-vol-08-breathe',
    title: 'Breathe (In the Air)',
    artist: 'Pink Floyd',
    year: 1973,
    volumeNumber: 8,
    chapterId: 'vol-08-core',
    linkedChapterIds: ['vol-08-core', 'vol-09-core'],
    difficulty: 'intermediario',
    keySignature: 'Mi Dórico (2♯ — F♯, C♯)',
    timeSignatureLabel: '4/4',
    bpm: 64,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol08',
    localMatchKeywords: ['breathe'],
    analysisStatus: 'preliminary',
    whyThisSong:
      'A demonstração mais elegante do {{term:modo-dorico}} na música popular: o verso oscila longamente entre `Em9` e `A7/A13` — revelando exatamente o brilho da 6ª maior (`C♯`) sobre o centro menor — antes de o refrão quebrar a atmosfera com acordes emprestados.',
    conceptsApplied: [
      'Modo Mi Dórico (i9 ↔ IV7: Em9 ↔ A13)',
      'A 6ª maior (C♯) como nota característica do Dórico',
      'Voicings com cordas soltas e cluster suave (F♯ + G em Em9)',
      'Desvio dramático no refrão (Cmaj7 → Bm7 → Fmaj7 → G → D7♯9)'
    ],
    practiceSteps: [
      'Toque o voicing de `Em9` (0-2-4-0-0-0) observando o choque suave entre F♯ (4ª corda) e Sol solto (3ª corda).',
      'Alterne apenas `Em9 ↔ A7` em loop para educar o ouvido a reconhecer o {{term:modo-dorico}}.',
      'No refrão, sinta o impacto do acorde `Fmaj7` (`♭II` frígio) preparando o retorno para `Em9`.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 16,
        sectionLabel: 'Verso · Estase Dórica (Em9 ↔ A7)',
        chordSymbol: 'Em9 → A7(13)',
        romanNumeral: 'i9 → IV7',
        conceptFocus: 'O som flutuante do Modo Dórico em Mi',
        coachingNote:
          'Enquanto Mi menor natural teria `Am` (com Dó natural), aqui o quarto grau é `A7` com `Dó♯` — exatamente a 6ª maior que define o {{term:modo-dorico}}.',
        rightHandTip: 'Deixe as cordas 1 e 2 soltas respirarem durante o dedilhado lento.'
      },
      {
        startBar: 17,
        endBar: 28,
        sectionLabel: 'Refrão · Ruptura Cromática',
        chordSymbol: 'Cmaj7 → Bm7 → Fmaj7 → G → D7(♯9)',
        romanNumeral: '♭VImaj7 → v7 → ♭IImaj7 → ♭III → ♭VII7',
        conceptFocus: 'Contraste entre estase modal e acordes emprestados',
        coachingNote:
          'O refrão sai do Dórico trazendo `Cmaj7` (`♭VI`) e `Fmaj7` (sabor do {{term:modo-frigio}}) antes de retornar ao repouso em `Em9`.',
        rightHandTip: 'Valorize o decaimento natural de cada acorde sem pressa.'
      }
    ]
  },
  {
    id: 'real-vol-09-something',
    title: 'Something',
    artist: 'The Beatles',
    year: 1969,
    volumeNumber: 9,
    chapterId: 'vol-09-core',
    linkedChapterIds: ['vol-09-core', 'vol-07-core'],
    difficulty: 'intermediario',
    keySignature: 'Dó Maior (0♯/0♭) + Ponte em Lá Maior',
    timeSignatureLabel: '4/4',
    bpm: 66,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol09',
    localMatchKeywords: ['something'],
    analysisStatus: 'preliminary',
    whyThisSong:
      'Uma aula completa do Volume 9: tem linha cromática descendente a partir da tônica (`C → Cmaj7 → C7 → F`), {{term:dominante-secundario}} (`D7 → G`), condução em modo menor (`Am → Am/G♯ → Am/G → D9/F♯`) e {{term:modulacao}} direta para a homônima maior na ponte (`A`).',
    conceptsApplied: [
      'Clichê cromático sobre a tônica (C → Cmaj7 → C7 → F = V/IV)',
      'Dominante secundário D7 (V/V) resolvendo em G',
      'Baixo cromático descendente em Lá menor (A → G♯ → G → F♯ → F)',
      'Modulação direta para Lá Maior na ponte'
    ],
    practiceSteps: [
      'Isole os 4 primeiros compassos e ouça a nota `C` descendo para `B` (`Cmaj7`) e `B♭` (`C7`) até puxar `F`.',
      'Compare o `C7` (V/IV) e o `D7` (V/V) como motores de {{term:dominante-secundario}}.',
      'Na ponte em Lá Maior (`A → C♯m/G♯ → F♯m → A/E → D → G → A`), sinta o brilho súbito da troca de tonalidade.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 12,
        sectionLabel: 'Verso · Clichê Cromático e Dominantes Secundários',
        chordSymbol: 'C → Cmaj7 → C7 → F → D7 → G',
        romanNumeral: 'I → Imaj7 → V7/IV → IV → V7/V → V',
        conceptFocus: 'Cromatismo funcional apontando para IV e V',
        coachingNote:
          'Ao transformar `C` em `C7` no compasso 3, George Harrison usa um {{term:dominante-secundario}} (`V/IV`) para fazer `F` soar inevitável; em seguida `D7` (`V/V`) prepara `G`.',
        rightHandTip: 'Arpeje ou destaque suavemente a voz que desce (`C → B → B♭ → A`).'
      },
      {
        startBar: 13,
        endBar: 28,
        sectionLabel: 'Ponte · Modulação Direta para Lá Maior',
        chordSymbol: 'A → C♯m/G♯ → F♯m → A/E → D → G → A',
        romanNumeral: 'I → iii6 → vi → I/5 → IV → ♭VII → I (em Lá)',
        conceptFocus: 'Modulação súbita de Dó/Lá menor para Lá Maior',
        coachingNote:
          'Após o clichê em Lá menor (`Am → Am/G♯ → Am/G → D/F♯ → F`), a ponte realiza uma {{term:modulacao}} brilhante para a tonalidade homônima de Lá Maior (3♯), antes de retornar a Dó via `C` no refrão.',
        rightHandTip: 'Conecte os baixos descendentes (`A → G♯ → F♯ → E`) com fluidez na ponte.'
      }
    ]
  },
  {
    id: 'real-vol-10-blackbird',
    title: 'Blackbird',
    artist: 'The Beatles',
    year: 1968,
    volumeNumber: 10,
    chapterId: 'vol-10-core',
    linkedChapterIds: ['vol-10-core', 'vol-10-ritmo-avancado', 'vol-10-contraponto-chord-melody'],
    difficulty: 'avancado',
    keySignature: 'Sol Maior (1♯ — F♯)',
    timeSignatureLabel: '4/4, 3/4 e 2/4 (Misto)',
    bpm: 94,
    tuningLabel: 'Padrão (E A D G B E)',
    localFilePrefix: 'vol10',
    localMatchKeywords: ['blackbird'],
    analysisStatus: 'preliminary',
    whyThisSong:
      'Síntese absoluta do Volume 10 no violão solo: aplica {{term:contraponto}} real a duas vozes (baixo + melodia na 2ª corda com a 3ª corda `G` solta em {{term:drone}}), {{term:chord-melody}} econômico e alternância orgânica de compassos (`3/4`, `4/4`, `2/4`).',
    conceptsApplied: [
      'Contraponto a duas vozes (movimento paralelo e contrário)',
      '3ª corda solta (G) como pedal contínuo no meio do arranjo',
      'Mudanças orgânicas de fórmula de compasso (3/4, 2/4, 4/4)',
      'Acordes implícitos sem tocar pestanas ou shapes cheios'
    ],
    practiceSteps: [
      'Treine os 4 primeiros compassos em loop (`G → Am7 → G/B → G`) alternando polegar+indicador/médio com a 3ª corda solta.',
      'Na subida cromática (`C → C♯° → D → D♯° → Em → E♭`), observe a alternância entre terças maiores (casas juntas) e menores (1 casa de distância).',
      'Preste atenção nas quebras naturais para `2/4` e `3/4` no final das frases vocais.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 8,
        sectionLabel: 'Introdução & Verso · Décimas e Pedal em Sol',
        chordSymbol: 'G → Am7 → G/B → G → C → A7/C♯ → D → B7/D♯ → Em → E♭',
        romanNumeral: 'I → ii7 → I6 → I → IV → V/V → V → V/vi → vi → ♭VI',
        conceptFocus: 'Contraponto em movimento paralelo e contrário com 2 dedos',
        coachingNote:
          'McCartney escreve um {{term:contraponto}} completo usando apenas duas notas presas simultaneamente enquanto a 3ª corda solta (`G`) preenche a harmonia. Note como `C♯°` e `D♯°` conduzem cromaticamente até `Em`.',
        rightHandTip: 'Mantenha o toque percussivo leve do indicador/polegar sem travar o movimento contínuo.'
      },
      {
        startBar: 9,
        endBar: 24,
        sectionLabel: 'Refrão · Empréstimo Modal e Métrica Mista',
        chordSymbol: 'F → Em → Dm → C → B♭ → A7 → D7 → G',
        romanNumeral: '♭VII → vi → v → IV → ♭III → V/V → V7 → I',
        conceptFocus: 'Baixo descendente misto e compassos 3/4 + 2/4 + 4/4',
        coachingNote:
          'O refrão desce por {{term:emprestimo-modal}} (`F → Em → Dm → C → B♭`) e ajusta a duração dos compassos (`3/4`, `2/4`) para acompanhar a prosódia natural da frase cantada.',
        rightHandTip: 'Conte os pulsos em voz alta nas viradas de 2/4 e 3/4 até internalizar a respiração da frase.'
      }
    ]
  }
];
