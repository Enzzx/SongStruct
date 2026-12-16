import type { GlossaryTerm, TheoryCategory } from '../types/curriculum';

export const CATEGORY_LABELS: Record<TheoryCategory, string> = {
  acustica: 'Acústica',
  braco: 'Braço',
  harmonia: 'Harmonia',
  ritmo: 'Ritmo',
  tecnica: 'Técnica'
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // =========================================================================
  // ACÚSTICA
  // =========================================================================
  {
    id: 'frequencia',
    term: 'Frequência',
    symbol: 'Hz (f)',
    category: 'acustica',
    shortDefinition:
      'Número de oscilações completas de uma onda sonora por segundo, medido em Hertz (Hz). Quanto maior a frequência, mais aguda percebemos a nota.',
    fullExplanation:
      'Fisicamente, o som nasce da vibração mecânica de uma corda transmitida ao tampo do violão e ao ar. A quantidade de ciclos completos por segundo determina a altura percebida (grave ou agudo). O padrão moderno de referência fixa o Lá central (A4) em exatamente 440 Hz.',
    guitarTip:
      'A 5ª corda solta (A2) vibra em 110 Hz; ao pressionar a 12ª casa, você divide o comprimento vibrante ao meio e dobra a frequência para 220 Hz.',
    formula: 'f(n) = 440 × 2^((midi - 69) / 12)',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 57, 69],
      label: 'Lá em 3 oitavas (110, 220 e 440 Hz)'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'temperamento-igual',
    term: 'Temperamento Igual (12-TET)',
    symbol: '2^(1/12)',
    category: 'acustica',
    shortDefinition:
      'Sistema de afinação que divide a oitava em 12 semitons matematicamente iguais, multiplicando cada passo pela raiz 12ª de 2 (≈ 1,05946).',
    fullExplanation:
      'Antes do temperamento igual, instrumentos de trastes fixos precisavam comprometer certas tonalidades para soar puros em outras. Ao distribuir a pequena diferença matemática igualmente pelos 12 semitons, o violão consegue tocar em qualquer tonalidade com equilíbrio — ao preço de pequenas concessões como terças maiores 14 cents mais largas.',
    guitarTip:
      'É por causa dessa razão geométrica que a distância entre os trastes diminui progressivamente da pestana até a boca do violão.',
    formula: 'f(n) = f₀ × 2^(n / 12)',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 41, 42, 43, 44, 45, 46, 47],
      label: 'Escala cromática em semitons iguais'
    },
    relatedChapterId: 'vol-01-acustica'
  },
  {
    id: 'serie-harmonica',
    term: 'Série Harmônica',
    symbol: 'f, 2f, 3f, 4f…',
    category: 'acustica',
    shortDefinition:
      'Conjunto natural de frequências múltiplas inteiras (2×, 3×, 4×, 5×…) que vibram simultaneamente dentro de uma única nota tocada na corda.',
    fullExplanation:
      'Uma corda de violão não vibra apenas por inteiro (fundamental f): ela também vibra em metades (2f, oitava), terços (3f, oitava + 5ª justa), quartos (4f, 2 oitavas) e quintos (5f, 2 oitavas + 3ª maior). A proporção entre esses parciais define o timbre único do instrumento e a origem física das consonâncias.',
    guitarTip:
      'Os harmônicos naturais das casas 12 (2f), 7 (3f) e 5 (4f) isolam diretamente os primeiros degraus da série harmônica.',
    formula: 'fₙ = n × f₁ (n = 1, 2, 3, 4, 5…)',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 52, 59, 64, 68],
      label: 'Primeiros 5 parciais sobre E2 (E2, E3, B3, E4, G♯4)'
    },
    relatedChapterId: 'vol-01-acustica'
  },
  {
    id: 'entonacao-justa',
    term: 'Entonação Justa',
    symbol: '3:2, 5:4',
    category: 'acustica',
    shortDefinition:
      'Sistema de afinação baseado em razões exatas de números inteiros extraídas da série harmônica, produzindo intervalos sem batimentos.',
    fullExplanation:
      'Na entonação justa, a 5ª justa vibra em exatos 3:2 (701,96 cents) e a 3ª maior em 5:4 (386,31 cents). No violão com trastes fixos (12-TET), a 5ª tem 700 cents e a 3ª maior tem 400 cents — por isso um acorde afinado perfeitamente "de ouvido" em Mi Maior pode soar levemente tenso em Lá♭ Maior.',
    guitarTip:
      'Ao afinar uma corda usando harmônicos naturais da casa 7 contra a casa 5, você mistura entonação justa com trastes temperados — sempre confira usando acordes reais.',
    formula: 'Oitava 2:1 | 5ª Justa 3:2 | 3ª Maior 5:4',
    audioExample: {
      type: 'interval',
      midiNotes: [40, 47],
      label: 'Quinta justa (aproximação de 3:2)'
    },
    relatedChapterId: 'vol-01-acustica'
  },
  {
    id: 'oitava',
    term: 'Oitava',
    symbol: '8ª / 2:1',
    category: 'acustica',
    shortDefinition:
      'Intervalo entre uma nota e sua repetição com o dobro (ou metade) da frequência. No sistema temperado ocidental, equivale a exatamente 12 semitons.',
    fullExplanation:
      'Quando duas notas estão em razão 2:1 de frequência, suas ondas se alinham a cada dois ciclos da mais aguda, gerando uma fusão acústica quase total — por isso recebem o mesmo nome (ex: E2 e E3).',
    guitarTip:
      'No violão, a casa 12 (geralmente marcada com dois pontos) sempre produz a mesma nota da corda solta, exatamente uma oitava acima.',
    formula: '12 semitons = razão 2:1',
    audioExample: {
      type: 'interval',
      midiNotes: [40, 52],
      label: 'E2 → E3 (82,4 Hz → 164,8 Hz)'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'consonancia',
    term: 'Consonância',
    symbol: '2:1, 3:2, 5:4',
    category: 'acustica',
    shortDefinition:
      'Sensação acústica de estabilidade e fusão quando duas ou mais notas possuem razões de frequência simples e poucos batimentos.',
    fullExplanation:
      'Intervalos como oitava (2:1), quinta justa (3:2) e quarta justa (4:3) alinham seus picos de onda com alta regularidade, gerando repouso. Terças e sextas (5:4, 6:5) oferecem consonância imperfeita — estáveis, porém ricas e emotivas.',
    guitarTip:
      'Power chords (1–5) usam apenas consonâncias perfeitas, por isso funcionam limpos até com muita distorção ou grave carregado.',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 52],
      label: 'Consonância perfeita (E2–B2–E3)'
    },
    relatedChapterId: 'vol-03-consonancia'
  },
  {
    id: 'dissonancia',
    term: 'Dissonância',
    symbol: '2m, Trítono',
    category: 'acustica',
    shortDefinition:
      'Sensação de atrito e movimento gerada quando frequências próximas produzem batimentos rápidos na cóclea ou dividem a oitava em razões complexas.',
    fullExplanation:
      'Longe de ser um "erro", a dissonância é o motor dramático da música tonal: intervalos como a 2ª menor (16:15), a 7ª maior e o trítono criam energia potencial que pede direção ou resolução.',
    guitarTip:
      'O segredo de um acorde bonito com 7M ou 9ª é posicionar as notas dissonantes em oitavas diferentes ou com cordas abertas para suavizar o atrito.',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 55, 59],
      label: 'Cmaj7 (tensão doce da 7ª maior)'
    },
    relatedChapterId: 'vol-03-consonancia'
  },

  // =========================================================================
  // BRAÇO E AFINAÇÕES
  // =========================================================================
  {
    id: 'afinacao-padrao',
    term: 'Afinação Padrão',
    symbol: 'E–A–D–G–B–E',
    category: 'braco',
    shortDefinition:
      'Configuração padrão das 6 cordas soltas do violão, da mais grave (6ª) para a mais aguda (1ª): E2, A2, D3, G3, B3 e E4.',
    fullExplanation:
      'Equilibra conforto anatômico para formar acordes cheios com fluência para tocar escalas lineares. A assimetria intencional entre a 3ª e a 2ª corda define toda a geometria dos desenhos no braço.',
    guitarTip:
      'Todas as cordas vizinhas distam 5 semitons (4ª justa), exceto entre Sol (3ª) e Si (2ª), que distam 4 semitons (3ª maior).',
    formula: 'E2 (40) - A2 (45) - D3 (50) - G3 (55) - B3 (59) - E4 (64)',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 45, 50, 55, 59, 64],
      label: 'Cordas soltas E–A–D–G–B–E'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'afinacao-aberta',
    term: 'Afinação Alternativa / Aberta',
    symbol: 'DADGAD, Open D/G',
    category: 'braco',
    shortDefinition:
      'Qualquer alteração nas cordas soltas em relação ao padrão E–A–D–G–B–E para facilitar pedais modais, graves estendidos ou acordes completos soltos.',
    fullExplanation:
      'Afinações como Drop D ampliam a extensão grave em um tom; já afinações abertas (Open D, Open G) afinam as 6 cordas em um acorde pronto, permitindo pestanas retas e sonoridades orquestrais no fingerstyle.',
    guitarTip:
      'Em DADGAD, as cordas soltas formam um acorde de Dsus4 sem nenhum dedo esquerdo — basta mover notas graves e melodias em volta desse drone.',
    audioExample: {
      type: 'chord',
      midiNotes: [38, 45, 50, 55, 57, 62],
      label: 'Cordas soltas em DADGAD (Dsus4)'
    },
    relatedChapterId: 'vol-01-timbre-afinacoes'
  },
  {
    id: 'traste',
    term: 'Traste',
    symbol: 'Fret |',
    category: 'braco',
    shortDefinition:
      'Filete metálico incrustado na escala do violão que delimita o comprimento vibrante da corda quando pressionada, garantindo afinação temperada.',
    fullExplanation:
      'Ao contrário do violino, onde o dedo define a entonação diretamente sobre a madeira, no violão é o contato da corda com a crista do traste metálico imediatamente à frente do dedo que determina a altura exata.',
    guitarTip:
      'Pressione a corda logo atrás do traste metálico (e não no meio da casa) para obter som limpo com metade do esforço.',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 41, 42, 43],
      label: 'Casas 0, 1, 2 e 3 na 6ª corda'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'drone',
    term: 'Pedal / Drone',
    symbol: 'Pedal Tone',
    category: 'braco',
    shortDefinition:
      'Nota sustentada ou repetida continuamente (geralmente no baixo ou em cordas soltas agudas) enquanto a harmonia muda ao redor dela.',
    fullExplanation:
      'O efeito pedal cria um eixo gravitacional fixo. Quando as cordas soltas agudas (E4 e B3) continuam soando sobre diferentes baixos no braço, formam automaticamente tensões de 9ª, 11ª e 7ª maior com sonoridade orquestral.',
    guitarTip:
      'Mova desenhos simples nas cordas 5, 4 e 3 mantendo as cordas 1 (E) e 2 (B) soltas vibrando — técnica marca registrada de Alex Lifeson (Rush) e Steve Howe (Yes).',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 54, 55, 59, 64],
      label: 'Em9 com cordas 1 e 2 soltas em drone'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'caged',
    term: 'Sistema CAGED',
    symbol: 'C–A–G–E–D',
    category: 'braco',
    shortDefinition:
      'Método que mapeia todo o braço do violão conectando as 5 formas de acordes abertos (C, A, G, E, D) como moldes móveis em cadeia.',
    fullExplanation:
      'Em vez de decorar centenas de posições desconexas, o CAGED mostra que qualquer acorde ou escala maior se repete em exatamente 5 regiões encaixadas ao longo das 12 casas, sempre na ordem C–A–G–E–D.',
    guitarTip:
      'Um acorde de D na casa 2 (formato D) é seguido pelo formato C na casa 5, formato A na casa 5, formato G na casa 7 e formato E na casa 10.',
    formula: 'Ordem fixa pelo braço: C → A → G → E → D',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 55, 60, 64],
      label: 'Molde aberto de C (base do sistema CAGED)'
    },
    relatedChapterId: 'vol-04-core'
  },

  // =========================================================================
  // TÉCNICA
  // =========================================================================
  {
    id: 'sul-ponticello',
    term: 'Sul Ponticello',
    symbol: 'Timbre Cavalete',
    category: 'tecnica',
    shortDefinition:
      'Técnica de ataque da mão direita próxima ao cavalete (ponte), realçando harmônicos agudos para um timbre brilhante, definido e metálico.',
    fullExplanation:
      'Ao dedilhar ou palhetar perto do ponto de apoio da corda no cavalete, os harmônicos superiores ganham amplitude em relação à fundamental, aumentando a clareza de notas graves e ritmos articulados.',
    guitarTip:
      'Use ataque próximo ao cavalete quando quiser cortar uma mixagem densa ou dar definição a arpejos rápidos com palheta.',
    audioExample: {
      type: 'note',
      midiNotes: [52],
      label: 'Nota brilhante de referência'
    },
    relatedChapterId: 'vol-01-timbre-afinacoes'
  },
  {
    id: 'sul-tasto',
    term: 'Sul Tasto / Dolce',
    symbol: 'Timbre Escala',
    category: 'tecnica',
    shortDefinition:
      'Ataque da mão direita sobre a boca ou início da escala, privilegiando a frequência fundamental para um som redondo, aveludado e doce.',
    fullExplanation:
      'Perto do centro geométrico da corda vibrante (próximo ao traste 12–19), a fundamental ressoa com máxima energia e os harmônicos agudos ficam atenuados, produzindo o timbre quente típico da bossa nova e de passagens líricas.',
    guitarTip:
      'Alterne entre sul tasto nos versos calmos e ponticello nos refrões para multiplicar suas cores sonoras sem tocar uma nota diferente.',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 52, 55, 59, 64],
      label: 'Timbre suave em bloco aberto'
    },
    relatedChapterId: 'vol-01-timbre-afinacoes'
  },
  {
    id: 'pima',
    term: 'Dedilhado P-I-M-A',
    symbol: 'P • I • M • A',
    category: 'tecnica',
    shortDefinition:
      'Nomenclatura padrão da mão direita no violão: Polegar (P) nos bordões (6ª, 5ª, 4ª) e Indicador (I), Médio (M), Anelar (A) nas primas (3ª, 2ª, 1ª).',
    fullExplanation:
      'Distribuir cada corda a um dedo dedicado evita saltos desnecessários da mão direita, garante independência entre linha de baixo e melodia e permite controlar com precisão o volume de cada voz do acorde.',
    guitarTip:
      'Mantenha o polegar ligeiramente à frente dos dedos I-M-A para que nunca colidam durante o movimento.',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 55, 59, 64, 59, 55],
      label: 'Padrão P-I-M-A-M-I sobre Em'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'dedo-pivo',
    term: 'Dedo-Pivô',
    symbol: 'Pivot Finger',
    category: 'tecnica',
    shortDefinition:
      'Dedo da mão esquerda que permanece apoiado na mesma corda e casa durante a troca entre dois acordes, servindo de âncora mecânica.',
    fullExplanation:
      'Identificar notas em comum mantidas na mesma posição elimina o movimento de "levantar toda a mão" entre acordes, cortando pela metade o tempo de troca e eliminando buracos no ritmo.',
    guitarTip:
      'Ao trocar de Am para C, mantenha os dedos 1 (casa 1 da 2ª corda) e 2 (casa 2 da 4ª corda) imóveis e mova apenas o dedo 3.',
    audioExample: {
      type: 'chord',
      midiNotes: [45, 52, 57, 60, 64],
      label: 'Am compartilhando duas notas-pivô com C'
    },
    relatedChapterId: 'vol-03-core'
  },
  {
    id: 'arpejo',
    term: 'Arpejo',
    symbol: 'P–I–M–A',
    category: 'tecnica',
    shortDefinition:
      'Execução das notas de um acorde uma após a outra em sequência, em vez de todas simultaneamente em bloco.',
    fullExplanation:
      'Derivado do italiano arpeggiare ("tocar como harpa"), o arpejo permite ouvir com clareza a condução de vozes e criar texturas rítmicas complexas apenas alternando polegar (P) e dedos indicador, médio e anelar (I-M-A).',
    guitarTip:
      'No rock progressivo, arpejar um acorde de 6 cordas em padrões de 7 colcheias gera desenhos hipnóticos sem precisar mudar de acorde a cada tempo.',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 47, 52, 54, 59, 64, 59],
      label: 'Arpejo de Em9 em 7 notas'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'pestana',
    term: 'Pestana',
    symbol: 'Barre (1)',
    category: 'tecnica',
    shortDefinition:
      'Técnica em que o dedo indicador pressiona várias cordas simultaneamente na mesma casa, funcionando como um capotraste móvel.',
    fullExplanation:
      'A pestana libera os desenhos abertos de E e A para viajarem por todo o braço do violão, permitindo tocar qualquer acorde maior ou menor apenas deslizando a mesma forma.',
    guitarTip:
      'Use a lateral externa (mais ossuda) do indicador em vez da polpa macia e puxe levemente o braço com o peso do braço direito para economizar força no polegar.',
    audioExample: {
      type: 'chord',
      midiNotes: [41, 48, 53, 57, 60, 65],
      label: 'Acorde F (pestana na 1ª casa)'
    },
    relatedChapterId: 'vol-04-core'
  },
  {
    id: 'harmonico-natural',
    term: 'Harmônico Natural',
    symbol: 'Harm. 12 / 7 / 5',
    category: 'tecnica',
    shortDefinition:
      'Som cristalino semelhante a um sino produzido ao encostar suavemente o dedo exatamente sobre os nós de vibração (casas 12, 7 e 5) sem apertar a madeira.',
    fullExplanation:
      'Ao tocar levemente sobre o traste 12, você anula a frequência fundamental e isola o 2º harmônico (uma oitava acima). Na casa 7 surge o 3º harmônico (oitava + 5ª justa); na casa 5, o 4º harmônico (duas oitavas acima).',
    guitarTip:
      'Encoste o dedo exatamente em cima do filete metálico do traste 12 e retire-o imediatamente após o ataque da mão direita.',
    formula: 'Casa 12 = 2×f₀ | Casa 7 = 3×f₀ | Casa 5 = 4×f₀',
    audioExample: {
      type: 'scale',
      midiNotes: [52, 59, 64],
      label: 'Harmônicos da 6ª corda (casas 12, 7 e 5)'
    },
    relatedChapterId: 'vol-01-timbre-afinacoes'
  },
  {
    id: 'dinamica',
    term: 'Dinâmica',
    symbol: 'pp → ff',
    category: 'tecnica',
    shortDefinition:
      'Variação intencional de volume, ataque e timbre ao longo de uma frase musical para criar contraste expressivo.',
    fullExplanation:
      'Sem controle dinâmico, até a progressão mais sofisticada soa mecânica. Alternar entre dedilhados suaves perto do braço (dolce) e rasgueios firmes perto do cavalete (ponticello) dá dimensão sinfônica ao violão solo.',
    guitarTip:
      'Treine o mesmo arpejo em 4 níveis de intensidade sem mudar o andamento do metrônomo.',
    audioExample: {
      type: 'interval',
      midiNotes: [40, 52],
      label: 'Contraste de ataque grave e agudo'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'chord-melody',
    term: 'Chord Melody',
    symbol: 'Acorde + Melodia',
    category: 'tecnica',
    shortDefinition:
      'Técnica de violão solo onde a melodia principal é mantida na nota mais aguda enquanto o restante dos dedos sustenta a harmonia e o baixo.',
    fullExplanation:
      'No chord melody, o violonista atua como uma pequena orquestra: a ponta aguda do acorde (cordas 1 e 2) canta a linha melódica enquanto polegar e dedos internos fornecem suporte funcional com inversões e drop voicings.',
    guitarTip:
      'Sempre garanta que a nota da melodia seja a mais aguda do voicing e receba um toque ligeiramente mais firme do dedo anelar.',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 55, 59, 64],
      label: 'Voicing aberto destacando a melodia no agudo'
    },
    relatedChapterId: 'vol-10-contraponto-chord-melody'
  },

  // =========================================================================
  // HARMONIA
  // =========================================================================
  {
    id: 'semitom',
    term: 'Semitom',
    symbol: '½ T (S)',
    category: 'harmonia',
    shortDefinition:
      'A menor distância entre duas notas no sistema temperado padrão. Cada casa avançada ou recuada no braço do violão representa exatamente 1 semitom.',
    fullExplanation:
      'O semitom é a unidade atômica de distância melódica e harmônica do violão. É a partir da soma de semitons que definimos todos os intervalos, acordes e escalas.',
    guitarTip:
      'Memorize os dois pares naturais que já têm apenas 1 semitom entre si sem nenhum acidente no meio: Mi–Fá (E–F) e Si–Dó (B–C).',
    formula: '1 casa no braço = 1 semitom',
    audioExample: {
      type: 'interval',
      midiNotes: [40, 41],
      label: 'E2 → F2 (1 semitom)'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'tom',
    term: 'Tom',
    symbol: '1 T',
    category: 'harmonia',
    shortDefinition:
      'Distância equivalente a 2 semitons. No braço do violão, significa saltar uma casa (avançar 2 trastes na mesma corda).',
    fullExplanation:
      'Entre a maioria das notas naturais consecutivas (C–D, D–E, F–G, G–A, A–B) existe 1 tom inteiro, deixando espaço intermediário para as notas alteradas (sustenidos/bemóis).',
    guitarTip:
      'Entre Dó e Ré (casa 3 para casa 5 na 5ª corda) existe 1 tom inteiro — repare que há uma casa vazia entre elas.',
    formula: '1 tom = 2 semitons = 2 casas',
    audioExample: {
      type: 'interval',
      midiNotes: [48, 50],
      label: 'C3 → D3 (1 tom)'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'enarmonia',
    term: 'Enarmonia',
    symbol: '♯ = ♭',
    category: 'harmonia',
    shortDefinition:
      'Fenômeno em que a mesma altura sonora (mesma casa no violão) recebe dois nomes diferentes dependendo do contexto harmônico, como Fá♯ e Sol♭.',
    fullExplanation:
      'Embora soem idênticas no violão temperado, a grafia correta preserva a gramática da escala: em Sol Maior usamos Fá♯ (para não repetir a letra G duas vezes como Sol e Sol♭).',
    guitarTip:
      'A 2ª casa da 6ª corda soa idêntica sendo chamada de F♯ (em Sol Maior) ou G♭ (em Ré♭ Maior).',
    audioExample: {
      type: 'note',
      midiNotes: [42],
      label: 'F♯2 / G♭2 (92,5 Hz)'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'cifra',
    term: 'Cifra',
    symbol: 'C, Am7, G/B',
    category: 'harmonia',
    shortDefinition:
      'Sistema universal de notação alfabética que representa notas e acordes usando as letras A (Lá) até G (Sol), acrescidas de símbolos de qualidade e tensões.',
    fullExplanation:
      'Originada da notação anglo-saxônica, a cifra permite ler rapidamente a estrutura de qualquer acorde. A letra maiúscula indica a fundamental; sufixos como m, 7, 7M ou dim especificam a terça, a quinta e as extensões.',
    guitarTip:
      'C = Dó, D = Ré, E = Mi, F = Fá, G = Sol, A = Lá, B = Si. A letra sozinha sempre representa uma tríade maior.',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 55, 60, 64],
      label: 'Acorde C (Dó Maior)'
    },
    relatedChapterId: 'vol-01-core'
  },
  {
    id: 'intervalo',
    term: 'Intervalo',
    symbol: '3M, 5J, ♭7',
    category: 'harmonia',
    shortDefinition:
      'Medida da distância entre duas notas. Classificado por número (2ª, 3ª, 5ª...) e qualidade (justo, maior, menor, aumentado ou diminuto).',
    fullExplanation:
      'Intervalos podem soar em sequência (melódicos) ou juntos (harmônicos). São os tijolos básicos de toda escala e acorde: reconhecer sua cor auditiva e seu formato geométrico no braço transforma a forma como você entende o instrumento.',
    guitarTip:
      'No violão, uma 5ª justa (power chord) está sempre 1 corda abaixo e 2 casas à frente (exceto da 3ª para a 2ª corda, onde fica 3 casas à frente).',
    audioExample: {
      type: 'interval',
      midiNotes: [40, 47],
      label: 'E2 → B2 (5ª Justa • 7 semitons)'
    },
    relatedChapterId: 'vol-03-core'
  },
  {
    id: 'tritono',
    term: 'Trítono',
    symbol: '♯4 / ♭5',
    category: 'harmonia',
    shortDefinition:
      'Intervalo tenso de exatos 6 semitons (3 tons inteiros) que divide a oitava ao meio, responsável pela força de resolução dos acordes dominantes (V7).',
    fullExplanation:
      'O trítono ocorre naturalmente entre a 3ª maior e a 7ª menor de qualquer acorde dominante (ex: entre B e F em G7). Essa instabilidade acústica cria o impulso que pede resolução na tônica.',
    guitarTip:
      'No braço, o trítono forma uma diagonal direta de 1 corda abaixo e 1 casa à frente (entre as cordas 6–5 ou 4–3).',
    formula: '6 semitons (3 tons)',
    audioExample: {
      type: 'interval',
      midiNotes: [47, 53],
      label: 'B2 → F3 (Trítono • 6 semitons)'
    },
    relatedChapterId: 'vol-07-core'
  },
  {
    id: 'triade',
    term: 'Tríade',
    symbol: '1–3–5',
    category: 'harmonia',
    shortDefinition:
      'Acorde fundamental de três notas empilhadas em terças: Tônica (1), Terça (3M ou ♭3) e Quinta (5J). A terça define se o acorde é maior ou menor.',
    fullExplanation:
      'Quase toda harmonia tonal nasce da tríade. Ao empilhar uma terça maior + terça menor obtemos uma tríade maior (luminosa); invertendo para terça menor + terça maior obtemos uma tríade menor (introspectiva).',
    guitarTip:
      'Mesmo quando você rasgueia 6 cordas em um acorde aberto de Em, está ouvindo apenas 3 notas (E, G e B) dobradas em oitavas.',
    formula: 'Maior: 1-3-5 | Menor: 1-♭3-5',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 52, 55, 59, 64],
      label: 'Tríade de Mi Menor (Em) em 6 cordas'
    },
    relatedChapterId: 'vol-03-core'
  },
  {
    id: 'inversao',
    term: 'Inversão de Acorde',
    symbol: 'C/E, C/G',
    category: 'harmonia',
    shortDefinition:
      'Disposição do acorde em que uma nota diferente da fundamental (3ª, 5ª ou 7ª) ocupa o baixo mais grave.',
    fullExplanation:
      'Usar a 3ª no baixo (1ª inversão, ex: C/E) ou a 5ª no baixo (2ª inversão, ex: C/G) permite conectar acordes mantendo linhas de baixo em grau conjunto sem precisar saltar pelo braço inteiro.',
    guitarTip:
      'Em conjuntos de 3 cordas agudas (1-2-3), alternar as três inversões da tríade de D mantém o acompanhamento leve sem disputar espaço com o contrabaixo.',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 48, 52, 55, 60],
      label: 'C/E (1ª inversão com Mi no baixo)'
    },
    relatedChapterId: 'vol-03-inversoes-triades'
  },
  {
    id: 'escala-maior',
    term: 'Escala Maior',
    symbol: 'T-T-S-T-T-T-S',
    category: 'harmonia',
    shortDefinition:
      'Sequência de sete notas organizada pelos intervalos de Tom-Tom-Semitom-Tom-Tom-Tom-Semitom, base de todo o sistema tonal ocidental.',
    fullExplanation:
      'A escala maior serve como régua universal de referência: todos os intervalos, modos gregos e acordes são comparados a ela (ex: chamar uma nota de ♭3 significa rebaixar a 3ª nota da escala maior em 1 semitom).',
    guitarTip:
      'Em Dó Maior (C–D–E–F–G–A–B), todas as 7 notas são naturais, sem nenhum sustenido ou bemol.',
    formula: '0 - 2 - 4 - 5 - 7 - 9 - 11 semitons',
    audioExample: {
      type: 'scale',
      midiNotes: [48, 50, 52, 53, 55, 57, 59, 60],
      label: 'Escala de Dó Maior (C4 a C5)'
    },
    relatedChapterId: 'vol-04-core'
  },
  {
    id: 'armadura-de-clave',
    term: 'Armadura de Clave',
    symbol: '♯ / ♭',
    category: 'harmonia',
    shortDefinition:
      'Conjunto fixo de sustenidos ou bemóis de uma tonalidade que aparece logo após a clave, evitando repetir acidentes ao longo da música.',
    fullExplanation:
      'Os acidentes surgem sempre em ordem imutável: sustenidos seguem F♯–C♯–G♯–D♯–A♯–E♯–B♯ (saltos de 5ª justa) e bemóis seguem exatamente a ordem inversa B♭–E♭–A♭–D♭–G♭–C♭–F♭.',
    guitarTip:
      'Basta olhar a quantidade de acidentes para saber imediatamente a tonalidade maior e sua relativa menor no Ciclo das Quintas.',
    formula: '♯: F-C-G-D-A-E-B | ♭: B-E-A-D-G-C-F',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 47, 49, 50, 52, 54, 56, 57],
      label: 'Escala de Lá Maior (3 sustenidos: F♯, C♯, G♯)'
    },
    relatedChapterId: 'vol-04-core'
  },
  {
    id: 'ciclo-das-quintas',
    term: 'Ciclo das Quintas',
    symbol: 'C → G → D → A…',
    category: 'harmonia',
    shortDefinition:
      'Mapa circular que organiza as 12 tonalidades em saltos de 5ª justa no sentido horário (+1♯) e 4ª justa no anti-horário (+1♭).',
    fullExplanation:
      'Além de revelar a armadura de clave de qualquer tom, o Ciclo das Quintas coloca lado a lado os três acordes principais de cada tonalidade: a Tônica no centro, a Subdominante (IV) à esquerda e a Dominante (V) à direita.',
    guitarTip:
      'Caminhar no sentido anti-horário (ex: E7 → A7 → D7 → G7 → C) reproduz o ciclo de dominantes mais usado no jazz, MPB e blues.',
    audioExample: {
      type: 'scale',
      midiNotes: [48, 55, 50, 57, 52],
      label: 'Salto por quintas: C → G → D → A → E'
    },
    relatedChapterId: 'vol-04-core'
  },
  {
    id: 'campo-harmonico',
    term: 'Campo Harmônico',
    symbol: 'I–ii–iii–IV–V–vi–vii°',
    category: 'harmonia',
    shortDefinition:
      'Conjunto dos sete acordes gerados ao empilhar terças exclusivamente sobre as notas de uma mesma escala.',
    fullExplanation:
      'Em vez de memorizar acordes isolados, o campo harmônico revela a família natural de cada tonalidade e o papel funcional de cada acorde (repouso na Tônica, afastamento na Subdominante e tensão na Dominante).',
    guitarTip:
      'Em Sol Maior, os acordes são G, Am, Bm, C, D, Em e F♯°. Quase todo repertório pop e folk gira em torno de I, IV, V e vi.',
    formula: 'I - ii - iii - IV - V - vi - vii°',
    audioExample: {
      type: 'chord',
      midiNotes: [43, 47, 50, 55, 59, 67],
      label: 'Grau I (G) do Campo Harmônico de Sol'
    },
    relatedChapterId: 'vol-05-core'
  },
  {
    id: 'funcao-harmonica',
    term: 'Função Harmônica',
    symbol: 'T • S • D',
    category: 'harmonia',
    shortDefinition:
      'Papel gravitacional que cada acorde desempenha na tonalidade: Tônica (repouso), Subdominante (movimento/afastamento) ou Dominante (tensão/retorno).',
    fullExplanation:
      'Entender funções permite substituir acordes da mesma família (como trocar I por vi para suavizar uma resolução, ou IV por ii para preparar o V) e tirar músicas de ouvido reconhecendo a sensação de cada degrau.',
    guitarTip:
      'Em qualquer tom maior, I, iii e vi carregam sensação de Tônica; IV e ii preparam (Subdominante); V e vii° puxam de volta para casa (Dominante).',
    audioExample: {
      type: 'chord',
      midiNotes: [43, 47, 50, 53, 59, 67],
      label: 'G7 (Dominante pedindo resolução em C)'
    },
    relatedChapterId: 'vol-05-core'
  },
  {
    id: 'relativa-menor',
    term: 'Relativa Menor',
    symbol: 'vi (6º grau)',
    category: 'harmonia',
    shortDefinition:
      'Tonalidade menor que compartilha exatamente as mesmas 7 notas e a mesma armadura de clave de uma tonalidade maior (localizada 3 semitons abaixo).',
    fullExplanation:
      'Dó Maior e Lá Menor usam exatamente as mesmas notas naturais, mas mudam o centro de gravidade (o acorde de repouso passa de C para Am).',
    guitarTip:
      'No braço, a tônica da relativa menor está sempre 3 casas atrás da tônica maior na mesma corda.',
    audioExample: {
      type: 'chord',
      midiNotes: [45, 52, 57, 60, 64],
      label: 'Am (relativa menor de C)'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'menor-harmonica',
    term: 'Menor Harmônica',
    symbol: '1–2–♭3–4–5–♭6–7M',
    category: 'harmonia',
    shortDefinition:
      'Escala menor com a 7ª elevada em 1 semitom (7M) para criar um acorde dominante V7 com sensível forte puxando de volta à tônica menor.',
    fullExplanation:
      'Na escala menor natural, o 5º grau é menor (Em em Lá menor), sem o trítono resolutivo. Elevar o 7º grau (G → G♯) cria o acorde E7 e gera o salto exótico de 3 semitons entre ♭6 e 7M.',
    guitarTip:
      'Sempre que uma música em Lá menor usar o acorde E7, a escala menor harmônica fornece a nota G♯ exata para soar encaixado.',
    formula: 'T - S - T - T - S - 1,5T - S',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 47, 48, 50, 52, 53, 56, 57],
      label: 'Lá Menor Harmônica (A–B–C–D–E–F–G♯–A)'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'menor-melodica',
    term: 'Menor Melódica',
    symbol: '1–2–♭3–4–5–6–7M',
    category: 'harmonia',
    shortDefinition:
      'Escala menor que eleva tanto a 6ª quanto a 7ª em 1 semitom (6M e 7M), suavizando o salto exótico da menor harmônica.',
    fullExplanation:
      'Na prática moderna e no jazz, a menor melódica funciona como fonte de modos sofisticados (Lídio ♭7, Escala Alterada) e dá cor brilhante sobre acordes m(maj7) e m6.',
    guitarTip:
      'Compare diretamente com a escala maior: a única diferença da menor melódica é a terça menor (♭3).',
    formula: 'T - S - T - T - T - T - S',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 47, 48, 50, 52, 54, 56, 57],
      label: 'Lá Menor Melódica (A–B–C–D–E–F♯–G♯–A)'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'pentatonica',
    term: 'Escala Pentatônica',
    symbol: '5 notas',
    category: 'harmonia',
    shortDefinition:
      'Escala de cinco notas que omite os dois semitons mais tensos da escala diatônica, produzindo melodias fluidas e livres de choques harmônicos.',
    fullExplanation:
      'A pentatônica menor (1–♭3–4–5–♭7) elimina a 2ª e a ♭6 da menor natural; a pentatônica maior (1–2–3–5–6) remove o trítono (4ª e 7ª). Por isso, suas 5 notas encaixam com naturalidade no rock, blues, folk e pop.',
    guitarTip:
      'Os cinco desenhos da pentatônica formam "caixas" com exatamente 2 notas por corda — o padrão motor mais ergonômico do braço.',
    formula: 'Menor: 1 - ♭3 - 4 - 5 - ♭7 | Maior: 1 - 2 - 3 - 5 - 6',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 48, 50, 52, 55, 57],
      label: 'Pentatônica de Lá Menor (A–C–D–E–G–A)'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'blue-note',
    term: 'Blue Note',
    symbol: '♭5 / ♯4',
    category: 'harmonia',
    shortDefinition:
      'Nota cromática de passagem (♭5) inserida entre a 4ª e a 5ª justa da pentatônica menor, trazendo a expressão vocal característica do blues.',
    fullExplanation:
      'Embora forme um trítono com a tônica se sustentada em repouso, como nota de passagem ou bend microtonal a ♭5 injeta tensão dramática e "sujeira" expressiva no fraseado.',
    guitarTip:
      'Nunca repouse longamente na blue note no início: deslize rapidamente por ela (slide ou hammer-on) rumo à 5ª justa ou à 4ª.',
    formula: 'Escala Blues: 1 - ♭3 - 4 - ♭5 - 5 - ♭7',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 48, 50, 51, 52, 55, 57],
      label: 'Escala Blues de Lá (com E♭)'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'tetrade',
    term: 'Tétrade',
    symbol: '1–3–5–7',
    category: 'harmonia',
    shortDefinition:
      'Acorde de quatro notas gerado ao acrescentar uma sétima (7M, ♭7 ou 𝄫7) sobre uma tríade, multiplicando a riqueza e a direção harmônica.',
    fullExplanation:
      'A adição da sétima define famílias inteiras de cor: 7M traz abertura lírica; m7 traz suavidade aveludada; 7 (dominante) injeta o trítono que impulsiona resoluções; m7♭5 prepara cadências menores.',
    guitarTip:
      'No violão, você raramente precisa dobrar notas em tétrades: 4 cordas limpas (ou 3 com shell voicing) soam muito mais definidas que 6 cordas cheias.',
    formula: 'Maj7: 1-3-5-7 | m7: 1-♭3-5-♭7 | 7: 1-3-5-♭7',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 55, 59],
      label: 'Tétrade Cmaj7 (C–E–G–B)'
    },
    relatedChapterId: 'vol-07-core'
  },
  {
    id: 'shell-voicing',
    term: 'Shell Voicing',
    symbol: '1–3–7',
    category: 'harmonia',
    shortDefinition:
      'Abertura enxuta de acorde que usa apenas Tônica, Terça e Sétima (omitindo a 5ª justa) para máxima clareza e condução de vozes.',
    fullExplanation:
      'Como a 5ª justa não define se um acorde é maior, menor ou dominante, eliminá-la evita embolamento nos médios-graves e deixa espaço para extensões (9ª, 13ª) ou para uma melodia no violão solo.',
    guitarTip:
      'Com apenas 3 dedos entre as cordas 6, 4 e 3 (ou 5, 4 e 3), você encadeia progressões inteiras de jazz e MPB movendo os dedos apenas 1 casa.',
    formula: '1 - 3 (ou ♭3) - 7 (ou ♭7)',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 59],
      label: 'Shell voicing de Cmaj7 (C–E–B)'
    },
    relatedChapterId: 'vol-07-core'
  },
  {
    id: 'conducao-de-vozes',
    term: 'Condução de Vozes',
    symbol: 'Voice Leading',
    category: 'harmonia',
    shortDefinition:
      'Arte de conectar acordes mantendo notas comuns paradas e movendo as demais pelo menor caminho possível (1 ou 2 semitons).',
    fullExplanation:
      'Quando cada nota de um acorde se comporta como uma linha melódica independente, a progressão ganha coesão orgânica e elegância mesmo quando usa acordes distantes do campo harmônico.',
    guitarTip:
      'Ao sair de Em9 para D6/9 mantendo as cordas 1 e 2 soltas (E e B), essas duas notas agem como fio condutor enquanto apenas o baixo e as vozes centrais descem.',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 54, 59, 64],
      label: 'Voicing aberto de Em9 com agudos em pedal'
    },
    relatedChapterId: 'vol-07-core'
  },
  {
    id: 'modo-grego',
    term: 'Modos Gregos',
    symbol: 'Jônio → Lócrio',
    category: 'harmonia',
    shortDefinition:
      'As sete escalas obtidas ao eleger cada um dos sete graus da escala maior como centro de repouso, cada uma com uma nota característica própria.',
    fullExplanation:
      'Em vez de pensar em "tocar a escala de C começando de D", o pensamento modal ouve cada modo como uma alteração direta do paralelo maior ou menor (ex: Dórico = menor natural com 6ª maior).',
    guitarTip:
      'Para ouvir o sabor real de um modo, mantenha um bordão solto (como a 6ª ou 5ª corda) soando enquanto explora a escala na mesma tônica.',
    audioExample: {
      type: 'scale',
      midiNotes: [52, 54, 55, 57, 59, 61, 62, 64],
      label: 'Mi Dórico sobre pedal de E'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'modo-dorico',
    term: 'Modo Dórico',
    symbol: '1–2–♭3–4–5–6–♭7',
    category: 'harmonia',
    shortDefinition:
      'Segundo modo da escala maior: uma escala menor com a 6ª maior (♮6) como nota característica, trazendo cor sofisticada e menos sombria que o menor natural.',
    fullExplanation:
      'Enquanto o modo Eólio (menor natural) possui ♭6 melancólica, o Dórico eleva essa sexta em um semitom. Essa única nota cria o brilho típico de cadências como i7 → IV7 (ex: Em7 → A7).',
    guitarTip:
      'Na progressão Em → D6/9, o F♯ (9ª) e o C♯ (6ª maior de Mi) evocam diretamente a atmosfera dórica muito explorada por Pink Floyd e Santana.',
    formula: 'T - S - T - T - T - S - T',
    audioExample: {
      type: 'scale',
      midiNotes: [52, 54, 55, 57, 59, 61, 62, 64],
      label: 'Escala de Mi Dórico (E–F♯–G–A–B–C♯–D–E)'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'modo-lidio',
    term: 'Modo Lídio',
    symbol: '1–2–3–♯4–5–6–7M',
    category: 'harmonia',
    shortDefinition:
      'Quarto modo da escala maior: escala maior com a 4ª aumentada (♯4), gerando sonoridade espacial, suspensa e cinematográfica.',
    fullExplanation:
      'A 4ª justa da escala maior pede resolução para a 3ª; ao elevá-la para ♯4 (♯11), desaparece o choque com a terça maior e o acorde Maj7 ganha brilho onírico típico de trilhas sonoras e rock instrumental.',
    guitarTip:
      'Sobre um acorde de Cmaj7, experimente tocar a nota F♯ no agudo para sentir instantaneamente a luminosidade lídia.',
    formula: 'T - T - T - S - T - T - S',
    audioExample: {
      type: 'scale',
      midiNotes: [48, 50, 52, 54, 55, 57, 59, 60],
      label: 'Dó Lídio (C–D–E–F♯–G–A–B–C)'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'modo-mixolidio',
    term: 'Modo Mixolídio',
    symbol: '1–2–3–4–5–6–♭7',
    category: 'harmonia',
    shortDefinition:
      'Quinto modo da escala maior: escala maior com a 7ª menor (♭7), base de vamps de rock clássico, baião, funk e blues.',
    fullExplanation:
      'A troca da 7ª maior pela ♭7 tira o rigor clássico da escala maior e cria um centro modal cheio de balanço que combina naturalmente com cadências ♭VII → I (ex: D → E ou G → A).',
    guitarTip:
      'Em Mi Mixolídio, a cadência E → D aproveita a ♭7 (D natural) com cordas soltas para soar aberta e pulsante.',
    formula: 'T - T - S - T - T - S - T',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 47, 49, 50, 52, 54, 55, 57],
      label: 'Lá Mixolídio (A–B–C♯–D–E–F♯–G–A)'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'modo-frigio',
    term: 'Modo Frígio',
    symbol: '1–♭2–♭3–4–5–♭6–♭7',
    category: 'harmonia',
    shortDefinition:
      'Terceiro modo da escala maior: escala menor caracterizada pela 2ª menor (♭2), trazendo tensão sombria e espanhola.',
    fullExplanation:
      'O semitom logo acima da tônica (ex: F sobre E) puxa fortemente para baixo, gerando a atmosfera tensa comum no flamenco, metal e temas dramáticos.',
    guitarTip:
      'Alterne o acorde aberto de Em com o acorde de F (apenas 1 casa acima, mantendo as cordas 1 e 2 soltas) para ouvir a cadência frígia clássica.',
    formula: 'S - T - T - T - S - T - T',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 41, 43, 45, 47, 48, 50, 52],
      label: 'Mi Frígio (E–F–G–A–B–C–D–E)'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'frigio-dominante',
    term: 'Frígio Dominante',
    symbol: '1–♭2–3–4–5–♭6–♭7',
    category: 'harmonia',
    shortDefinition:
      'Quinto modo da escala menor harmônica: combina a 2ª menor (♭2) e ♭6 do Frígio com uma 3ª maior (3M), ideal sobre dominantes V7 que resolvem em tom menor.',
    fullExplanation:
      'É a escala por trás da cadência flamenca e de muitos solos neoclássicos sobre E7 → Am. A distância de 3 semitons entre ♭2 e 3M cria uma identidade melódica instantaneamente reconhecível.',
    guitarTip:
      'Em Mi Frígio Dominante (V de Am), basta tocar as notas de Lá menor harmônica começando em E: E–F–G♯–A–B–C–D.',
    formula: 'S - 1,5T - S - T - S - T - T',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 41, 44, 45, 47, 48, 50, 52],
      label: 'Mi Frígio Dominante (E–F–G♯–A–B–C–D–E)'
    },
    relatedChapterId: 'vol-08-modos-menores'
  },
  {
    id: 'lidio-b7',
    term: 'Lídio ♭7 (Mixolídio ♯4)',
    symbol: '1–2–3–♯4–5–6–♭7',
    category: 'harmonia',
    shortDefinition:
      'Quarto modo da escala menor melódica: une a ♯4 do modo Lídio com a ♭7 de um acorde dominante, perfeito para acordes 7(♯11) e SubV7.',
    fullExplanation:
      'Quando um acorde dominante não funciona como V7 tradicional (por exemplo, um IV7 no blues ou um ♭VII7 no empréstimo modal), a 4ª justa chocaria com a 3ª maior. Elevar a 4ª para ♯4 resolve o choque com sofisticação.',
    guitarTip:
      'Sobre D7 como SubV7 ou acorde modal, toque as notas de Lá menor melódica começando de Ré: D–E–F♯–G♯–A–B–C.',
    formula: 'T - T - T - S - T - S - T',
    audioExample: {
      type: 'scale',
      midiNotes: [50, 52, 54, 56, 57, 59, 60, 62],
      label: 'Ré Lídio ♭7 (D–E–F♯–G♯–A–B–C–D)'
    },
    relatedChapterId: 'vol-08-modos-menores'
  },
  {
    id: 'escala-alterada',
    term: 'Escala Alterada (Superlócrio)',
    symbol: '1–♭9–♯9–3–♭5–♯5–♭7',
    category: 'harmonia',
    shortDefinition:
      'Sétimo modo da escala menor melódica: contém a 3ª maior e a 7ª menor do dominante cercadas por todas as tensões alteradas (♭9, ♯9, ♭5/♯11, ♯5/♭13).',
    fullExplanation:
      'É a ferramenta máxima de tensão sobre um acorde V7alt antes de resolver na tônica, pois cada tensão alterada está a apenas 1 semitom de uma nota estável do acorde de destino.',
    guitarTip:
      'Para encontrar a Escala Alterada de G7alt sem decorar novo desenho, basta tocar Lá♭ Menor Melódica (1 semitom acima da tônica do dominante).',
    formula: 'S - T - S - T - T - T - T',
    audioExample: {
      type: 'scale',
      midiNotes: [43, 44, 46, 47, 49, 51, 53, 55],
      label: 'Sol Alterada (G–A♭–B♭–B–C♯–D♯–F–G)'
    },
    relatedChapterId: 'vol-08-modos-menores'
  },
  {
    id: 'escala-diminuta',
    term: 'Escala Diminuta (Tom–Semitom)',
    symbol: 'T–S–T–S (8 notas)',
    category: 'harmonia',
    shortDefinition:
      'Escala simétrica octatônica que alterna estritamente Tom e Semitom (ou Semitom e Tom), repetindo a mesma digitação a cada 3 casas no braço.',
    fullExplanation:
      'Por se dividir em quatro blocos iguais de 3 semitons (terças menores), existem apenas 3 escalas diminutas distintas na música inteira. A versão T–S encaixa sobre acordes dim7; a S–T brilha sobre dominantes 7(♭9, 13).',
    guitarTip:
      'Qualquer frase que você criar na casa 2 na escala diminuta pode ser repetida identicamente nas casas 5, 8 e 11.',
    formula: 'T - S - T - S - T - S - T - S',
    audioExample: {
      type: 'scale',
      midiNotes: [48, 50, 51, 53, 54, 56, 57, 59, 60],
      label: 'Diminuta T–S em Dó'
    },
    relatedChapterId: 'vol-08-simetricas'
  },
  {
    id: 'tons-inteiros',
    term: 'Escala de Tons Inteiros',
    symbol: 'T–T–T–T–T–T',
    category: 'harmonia',
    shortDefinition:
      'Escala hexafônica formada exclusivamente por tons inteiros (2 casas), sem nenhum semitom ou quinta justa, criando sensação flutuante.',
    fullExplanation:
      'Sem semitons para apontar uma tônica óbvia, a escala de tons inteiros suspende a gravidade tonal. Muito usada por Debussy, Thelonious Monk e guitarristas fusion sobre acordes dominantes aumentados (7♯5).',
    guitarTip:
      'Como cada passo anda exatamente 2 casas, existem apenas duas coleções de tons inteiros em todo o braço; todo desenho desliza em saltos de 2 trastes.',
    formula: 'T - T - T - T - T - T',
    audioExample: {
      type: 'scale',
      midiNotes: [48, 50, 52, 54, 56, 58, 60],
      label: 'Escala de Tons Inteiros em Dó'
    },
    relatedChapterId: 'vol-08-simetricas'
  },
  {
    id: 'dominante-secundario',
    term: 'Dominante Secundário',
    symbol: 'V/ii, V/V, V/vi',
    category: 'harmonia',
    shortDefinition:
      'Acorde dominante (X7) emprestado momentaneamente para criar tensão e resolver em outro grau diatônico que não seja a tônica principal.',
    fullExplanation:
      'Em Dó Maior, em vez de ir diretamente de C para Am (vi), inserir E7 (que é o V7 de Am) cria um ímã cromático (nota G♯) que torna a chegada em Am muito mais expressiva.',
    guitarTip:
      'Sempre que encontrar um acorde maior com sétima que "não deveria estar" naquela tonalidade (ex: A7 ou E7 em Dó Maior), verifique se o acorde seguinte está 5ª abaixo (Dm ou Am).',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 52, 56, 59, 62],
      label: 'E7 (V7/vi preparando Am em Dó Maior)'
    },
    relatedChapterId: 'vol-09-core'
  },
  {
    id: 'emprestimo-modal',
    term: 'Empréstimo Modal',
    symbol: '♭VI, ♭VII, iv',
    category: 'harmonia',
    shortDefinition:
      'Recurso harmônico que importa acordes de um modo paralelo (ex: pegar acordes de Mi menor enquanto se toca em Mi maior) para criar cor épica ou melancólica.',
    fullExplanation:
      'Em vez de modular para outra tonalidade, o empréstimo modal mantém o mesmo centro tonal (a mesma tônica) e traz cores de sua tonalidade homônima paralela. O contraste entre o I maior luminoso e os graus ♭VI / ♭VII é a assinatura dramática do rock sinfônico.',
    guitarTip:
      'Tocar E → D → C → B7 usa o D (♭VII) e o C (♭VI) emprestados de Mi menor — sonoridade clássica do Rock Progressivo.',
    formula: 'Em E Maior: ♭VI = C | ♭VII = D | iv = Am',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 55, 60, 64],
      label: 'Acorde C (♭VI emprestado no tom de E)'
    },
    relatedChapterId: 'vol-09-core'
  },
  {
    id: 'subv7',
    term: 'Substituto Trítono (SubV7)',
    symbol: '♭II7',
    category: 'harmonia',
    shortDefinition:
      'Acorde dominante situado um trítono (6 semitons) distante do V7 original, compartilhando exatamente as mesmas duas notas do trítono (3ª e ♭7 invertidas).',
    fullExplanation:
      'Em Dó Maior, G7 tem as notas B (3ª) e F (♭7). D♭7 tem F (3ª) e C♭/B (♭7). Por dividirem o mesmo núcleo de tensão, D♭7 substitui G7 criando um elegante baixo cromático descendente: Dm7 → D♭7 → Cmaj7.',
    guitarTip:
      'Para achar o SubV7 de qualquer acorde alvo, basta tocar um acorde dominante apenas 1 casa acima dele (ex: D♭7 → Cmaj7).',
    formula: 'ii7 → ♭II7 → Imaj7',
    audioExample: {
      type: 'chord',
      midiNotes: [49, 53, 56, 59],
      label: 'D♭7 (SubV7 resolvendo por semitom em Cmaj7)'
    },
    relatedChapterId: 'vol-09-core'
  },
  {
    id: 'modulacao',
    term: 'Modulação',
    symbol: 'Tom A → Tom B',
    category: 'harmonia',
    shortDefinition:
      'Mudança definitiva ou prolongada do centro tonal durante uma música, estabelecendo uma nova tônica como ponto de repouso.',
    fullExplanation:
      'Diferente de uma tonicização rápida com dominante secundário, modular significa migrar a casa principal da música — seja por acorde pivô (comum às duas tonalidades), por ciclo de dominantes ou por salto direto meio tom acima.',
    guitarTip:
      'A modulação mais suave usa um acorde menor comum: em Sol Maior, o Em (vi) pode ser reouvido como ii de Ré Maior e seguir para A7 → D.',
    audioExample: {
      type: 'chord',
      midiNotes: [45, 52, 55, 61, 64],
      label: 'A7 preparando modulação para Ré Maior'
    },
    relatedChapterId: 'vol-09-core'
  },
  {
    id: 'tensoes',
    term: 'Tensões (Extensões)',
    symbol: '9, 11, 13',
    category: 'harmonia',
    shortDefinition:
      'Notas superiores da escala (2ª, 4ª e 6ª) empilhadas uma oitava acima da tétrade básica para adicionar cor orquestral sem mudar a função do acorde.',
    fullExplanation:
      'Continuando o empilhamento de terças após a 7ª surgem a 9ª (= 2ª), a 11ª (= 4ª) e a 13ª (= 6ª). Em acordes dominantes, essas tensões também podem ser alteradas (♭9, ♯9, ♯11, ♭13) para amplificar a tensão.',
    guitarTip:
      'Como você tem apenas 4 dedos na mão esquerda, ao incluir uma 9ª ou 13ª no violão é prática padrão omitir a 5ª justa.',
    formula: '1 - 3 - 5 - 7 - 9 - 11 - 13',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 52, 59, 62],
      label: 'Cmaj9 (C–E–B–D)'
    },
    relatedChapterId: 'vol-10-core'
  },
  {
    id: 'drop-voicing',
    term: 'Drop Voicing',
    symbol: 'Drop 2 / Drop 3',
    category: 'harmonia',
    shortDefinition:
      'Técnica de arranjo que rebaixa uma oitava a segunda (Drop 2) ou terceira (Drop 3) voz de um acorde fechado para torná-lo ergonômico e espaçado no violão.',
    fullExplanation:
      'Empilhar quatro notas coladas (C–E–G–B) exige aberturas quase impossíveis no braço do violão. Descer a 2ª nota de cima para o baixo (Drop 2) coloca o acorde exatamente em 4 cordas adjacentes com ressonância clara.',
    guitarTip:
      'Os blocos de cordas 4-3-2-1 são o lar clássico dos acordes Drop 2 no jazz e na MPB.',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 55, 59, 64],
      label: 'Cmaj7 em Drop 2 (C–G–B–E)'
    },
    relatedChapterId: 'vol-10-core'
  },
  {
    id: 'harmonia-quartal',
    term: 'Harmonia Quartal',
    symbol: '4J + 4J + 4J',
    category: 'harmonia',
    shortDefinition:
      'Construção de acordes por empilhamento de quartas justas em vez de terças, gerando sonoridade moderna, aberta e modalmente ambígua.',
    fullExplanation:
      'Como o violão já é afinado principalmente em quartas justas, acordes quartais formam desenhos verticais naturais pelo braço (como o clássico voicing "So What": E–A–D–G–B).',
    guitarTip:
      'Pressionar 3 ou 4 cordas vizinhas na mesma casa (entre as cordas 6, 5, 4 e 3) já produz automaticamente um acorde quartal.',
    formula: 'Ex: D – G – C – F (4ªJ + 4ªJ + 4ªJ)',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 45, 50, 55, 59],
      label: 'Voicing quartal "So What" em Mi Dórico'
    },
    relatedChapterId: 'vol-10-nao-tercial'
  },
  {
    id: 'slash-chord',
    term: 'Acorde Híbrido (Slash Chord)',
    symbol: 'D/E, F/G',
    category: 'harmonia',
    shortDefinition:
      'Acorde formado pela sobreposição de uma tríade superior sobre um baixo não pertencente a ela, combinando sonoridades sus, add9 e 11.',
    fullExplanation:
      'Diferente de uma inversão simples (como C/E), um acorde híbrido como F/G coloca uma tríade completa de Fá sobre o baixo Sol, criando o som sofisticado de G9sus4 sem precisar cifrar dezenas de números.',
    guitarTip:
      'Experimente tocar formas pequenas de D, C ou G nas cordas 1-2-3 enquanto deixa a 5ª corda (A) ou a 6ª corda (E) soar solta no baixo.',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 50, 57, 62, 66],
      label: 'D/E (tríade de Ré sobre baixo Mi = E9sus4)'
    },
    relatedChapterId: 'vol-10-nao-tercial'
  },
  {
    id: 'cluster',
    term: 'Cluster Harmônico',
    symbol: '2M / 2m juntas',
    category: 'harmonia',
    shortDefinition:
      'Agrupamento de notas separadas por apenas 1 tom ou 1 semitom soando simultaneamente no mesmo registro para gerar textura cintilante.',
    fullExplanation:
      'No violão, clusters elegantes nascem quando uma nota pressionada em casa alta (ex: F♯ na 4ª corda, casa 4) soa exatamente ao lado de uma corda solta adjacente (G solto na 3ª corda).',
    guitarTip:
      'Em Em9 ou Gmaj7 aberto, deixar o F♯ (4ª corda, casa 4) vibrar junto ao G solto (3ª corda) cria o efeito "harpa" típico de violonistas modernos.',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 54, 55, 59, 64],
      label: 'Cluster F♯ + G em Em9 aberto'
    },
    relatedChapterId: 'vol-10-nao-tercial'
  },
  {
    id: 'acorde-suspenso',
    term: 'Acorde Suspenso',
    symbol: 'sus2 / sus4',
    category: 'harmonia',
    shortDefinition:
      'Acorde em que a terça (3ª) é substituída pela segunda maior (sus2) ou quarta justa (sus4), eliminando temporariamente o gênero maior/menor.',
    fullExplanation:
      'Sem a 3ª, o acorde suspenso soa aberto, flutuante e ambíguo — perfeito para atmosferas espaciais no violão ou para criar movimento interno sobre um mesmo baixo (ex: D → Dsus4 → Dsus2).',
    guitarTip:
      'Em Dsus2, basta levantar o dedo médio da 1ª corda na forma de Ré Maior para deixar o E4 soar solto.',
    formula: 'sus2: 1-2-5 | sus4: 1-4-5',
    audioExample: {
      type: 'chord',
      midiNotes: [50, 57, 62, 64],
      label: 'Dsus2 (D–A–D–E)'
    },
    relatedChapterId: 'vol-10-nao-tercial'
  },
  {
    id: 'contraponto',
    term: 'Contraponto',
    symbol: 'Contrário / Oblíquo',
    category: 'harmonia',
    shortDefinition:
      'Escrita e condução de duas ou mais linhas melódicas independentes (no violão, baixo vs. melodia aguda) que soam harmônicas juntas.',
    fullExplanation:
      'A força do contraponto vem da escolha do movimento entre vozes: movimento contrário (baixo desce enquanto melodia sobe), oblíquo (uma voz parada e outra se movendo) ou paralelo (ambas na mesma direção).',
    guitarTip:
      'No violão solo, o movimento contrário entre o polegar (descendo nos bordões) e os dedos (subindo nas primas) soa imediatamente mais orquestral que acordes em bloco.',
    audioExample: {
      type: 'chord',
      midiNotes: [48, 64],
      label: 'Vozes extremas espaçadas (baixo + melodia)'
    },
    relatedChapterId: 'vol-10-contraponto-chord-melody'
  },
  {
    id: 'forma-aaba',
    term: 'Forma Musical (AABA / Rondó)',
    symbol: 'A–A–B–A',
    category: 'harmonia',
    shortDefinition:
      'Arquitetura macroscópica que organiza seções de uma peça (exposição, contraste/ponte e retorno) para equilibrar memória e surpresa.',
    fullExplanation:
      'Na forma clássica AABA de 32 compassos, duas seções A idênticas fixam o tema; a seção B (ponte/bridge) muda de região tonal ou dinâmica para gerar contraste antes do retorno conclusivo de A.',
    guitarTip:
      'Antes de tentar memorizar uma música cifra por cifra, identifique seu mapa estrutural (ex: Intro – A – A – B – A): você reduz o esforço de memória pela metade.',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 0],
      bpm: 100,
      denominator: 4,
      label: 'Estrutura de 4 tempos por compasso'
    },
    relatedChapterId: 'vol-10-contraponto-chord-melody'
  },

  // =========================================================================
  // RITMO
  // =========================================================================
  {
    id: 'pulso',
    term: 'Pulso',
    symbol: 'BPM',
    category: 'ritmo',
    shortDefinition:
      'Batida regular e contínua que organiza a música no tempo, medida em batidas por minuto (BPM).',
    fullExplanation:
      'O pulso é a referência invisível sobre a qual o ritmo acontece. Desenvolver estabilidade de pulso significa internalizar o movimento pendular da mão direita mesmo quando há pausas ou síncopes.',
    guitarTip:
      'Estude sempre passagens novas em BPM lento (60–70 BPM) antes de acelerar; a precisão rítmica em baixa velocidade constrói memória muscular limpa.',
    audioExample: {
      type: 'rhythm',
      accents: [2, 2, 2, 2],
      bpm: 80,
      denominator: 4,
      label: 'Pulso constante a 80 BPM'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'compasso',
    term: 'Compasso',
    symbol: '4/4, 3/4',
    category: 'ritmo',
    shortDefinition:
      'Agrupamento regular de pulsos em unidades métricas definidas por uma fórmula: o número superior indica quantos tempos cabem; o inferior, a figura de referência.',
    fullExplanation:
      'Enquanto o 4/4 organiza a música em ciclos de 4 semínimas (com ênfase natural no tempo 1), o 3/4 cria o balanço ternário da valsa e o 6/8 divide dois pulsos maiores em subdivisões de três colcheias.',
    guitarTip:
      'Em 4/4, acentue levemente o tempo 1 e mantenha o braço direito em movimento constante de pêndulo.',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 0],
      bpm: 96,
      denominator: 4,
      label: 'Compasso 4/4 (forte-fraco-médio-fraco)'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'sincope',
    term: 'Síncope',
    symbol: '♩ ♪ ♩',
    category: 'ritmo',
    shortDefinition:
      'Deslocamento rítmico em que uma nota atacada em tempo fraco ou contratempo se prolonga sobre o tempo forte seguinte.',
    fullExplanation:
      'A síncope quebra a previsibilidade métrica e gera balanço (groove). No violão brasileiro, no funk e no rock progressivo, antecipar a troca de acorde meio tempo antes do tempo 1 cria impulso imediato.',
    guitarTip:
      'Pratique mantendo a mão direita subindo e descendo sem parar; a síncope acontece quando você ataca na subida ("e" do tempo) e deixa soar sobre a descida seguinte.',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 1],
      bpm: 100,
      denominator: 4,
      label: 'Ênfase deslocada em contratempo'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'compasso-impar',
    term: 'Compasso Ímpar',
    symbol: '7/8, 5/4',
    category: 'ritmo',
    shortDefinition:
      'Fórmula métrica assimétrica que não se divide em grupos iguais de 2 ou 3 tempos. Em 7/8, costuma ser sentida como 2+2+3 ou 3+2+2.',
    fullExplanation:
      'Compassos ímpares combinam células binárias (2) e ternárias (3) dentro do mesmo ciclo. Esse contraste entre passos curtos e longos cria a sensação suspensa característica do rock progressivo e de tradições balcânicas.',
    guitarTip:
      'Em vez de contar rapidamente até 7, sinta grupos curtos e longos: "UM-dois, UM-dois, UM-dois-três".',
    formula: '7/8 = 2 + 2 + 3 | 5/4 = 3 + 2',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 0, 1, 0, 0],
      bpm: 116,
      denominator: 8,
      label: 'Pulso assimétrico em 7/8 (2+2+3)'
    },
    relatedChapterId: 'vol-10-ritmo-avancado'
  },
  {
    id: 'hemiola',
    term: 'Hemiola',
    symbol: '3 sobre 2',
    category: 'ritmo',
    shortDefinition:
      'Recurso rítmico que agrupa seis subdivisões como 2+2+2 sobre um compasso que normalmente pulsa em 3+3 (ou vice-versa).',
    fullExplanation:
      'Em um compasso 6/8 (sentido em dois pulsos de 3 colcheias: 1-2-3, 4-5-6), acentuar os ataques a cada 2 colcheias (1-2, 3-4, 5-6) cria a ilusão de um compasso 3/4 momentâneo sem mudar a velocidade da colcheia.',
    guitarTip:
      'Comum em introduções de flamenco, rock progressivo e valsas barrocas: mantenha as colcheias constantes e mude apenas onde cai o acento do polegar.',
    formula: '6 colcheias: (3+3) ↔ (2+2+2)',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 0, 1, 0],
      bpm: 132,
      denominator: 8,
      label: 'Agrupamento 2+2+2 dentro de 6 colcheias'
    },
    relatedChapterId: 'vol-10-ritmo-avancado'
  },
  {
    id: 'polirritmia',
    term: 'Polirritmia',
    symbol: '3:2 / 4:3',
    category: 'ritmo',
    shortDefinition:
      'Execução simultânea de duas divisões rítmicas conflitantes sobre o mesmo intervalo de tempo (ex: tercinas contra colcheias).',
    fullExplanation:
      'No violão solo, a polirritmia acontece quando o polegar mantém uma marcação binária constante enquanto os dedos agudos tocam frases ternárias (3 contra 2) ou quando dois instrumentos tocam ciclos métricos diferentes que se reencontram periodicamente.',
    guitarTip:
      'Para treinar 3 contra 2, use a frase mnemônica "Bate-o-ponto" (Junto — Direita — Esquerda — Direita) até sentir as duas mãos independentes.',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 1, 1, 0],
      bpm: 120,
      denominator: 8,
      label: 'Subdivisão combinada em grade de 6 pontos'
    },
    relatedChapterId: 'vol-10-ritmo-avancado'
  },
  {
    id: 'turnaround',
    term: 'Turnaround',
    symbol: 'I → V7',
    category: 'harmonia',
    shortDefinition:
      'Frase ou pequena cadência nos últimos dois compassos de um ciclo (especialmente no blues de 12 compassos) que devolve a música com impulso ao início.',
    fullExplanation:
      'Em vez de terminar os 12 compassos parado no acorde de repouso, o turnaround cria movimento cromático ou retorno rápido ao V7 para conectar o fim de um coro ao começo do próximo.',
    guitarTip:
      'No blues em Mi, desça a 4ª corda (E → D♯ → D → C♯) enquanto mantém a 1ª corda solta (E4) antes de cair em B7.',
    audioExample: {
      type: 'scale',
      midiNotes: [52, 51, 50, 49, 47],
      label: 'Descida cromática clássica até o V7 (B7)'
    },
    relatedChapterId: 'vol-05-core'
  },
  {
    id: 'power-chord',
    term: 'Power Chord (Acorde de Quinta)',
    symbol: 'E5, A5, D5',
    category: 'harmonia',
    shortDefinition:
      'Díade formada apenas por Tônica e Quinta Justa (1–5, às vezes dobrando a oitava 1–5–8), sem terça maior ou menor.',
    fullExplanation:
      'Sem a 3ª, o power chord elimina qualquer ambiguidade ou batimento denso nos graves, soando neutro, percussivo e sólido tanto no violão acústico quanto na guitarra com ganho.',
    guitarTip:
      'Em Drop D, basta pressionar as cordas 6, 5 e 4 na mesma casa com um único dedo para tocar qualquer power chord.',
    formula: '1 – 5J (ou 1 – 5J – 8ª)',
    audioExample: {
      type: 'chord',
      midiNotes: [40, 47, 52],
      label: 'E5 (E2 – B2 – E3)'
    },
    relatedChapterId: 'vol-03-consonancia'
  },
  {
    id: 'shuffle',
    term: 'Shuffle (12/8)',
    symbol: '♩ ♪ (tercina)',
    category: 'ritmo',
    shortDefinition:
      'Subdivisão ternária característica do blues e rock clássico em que cada pulso se divide em três colcheias, ligando as duas primeiras ("longo–curto").',
    fullExplanation:
      'Enquanto o rock reto divide o tempo em duas colcheias iguais (50% / 50%), o shuffle balança na proporção 2:1 de uma tercina (67% / 33%), criando o gingado clássico de compassos 12/8.',
    guitarTip:
      'Conte "1-2-3, 2-2-3, 3-2-3, 4-2-3" tocando apenas nos números "1" (descida) e "3" (subida).',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1],
      bpm: 112,
      denominator: 8,
      label: 'Pulso Shuffle em 12/8 (ênfase longo-curto)'
    },
    relatedChapterId: 'vol-10-ritmo-avancado'
  },
  {
    id: 'walking-bass',
    term: 'Walking Bass (Baixo Caminhante)',
    symbol: '♩ ♩ ♩ ♩',
    category: 'harmonia',
    shortDefinition:
      'Linha de baixo contínua em semínimas que conecta acordes por graus conjuntos, notas do acorde e aproximações cromáticas.',
    fullExplanation:
      'No violão solo, o polegar assume o papel do contrabaixista: preenche cada tempo do compasso desenhando uma melodia grave enquanto os dedos I-M-A pontuam os acordes nos contratempos.',
    guitarTip:
      'Use aproximações de 1 semitom acima ou abaixo para chegar na tônica do próximo acorde exatamente no tempo 1.',
    audioExample: {
      type: 'scale',
      midiNotes: [45, 48, 50, 49, 50, 47, 43, 48],
      label: 'Linha de baixo caminhante em Am7 → Dm7 → G7 → C'
    },
    relatedChapterId: 'vol-07-core'
  },
  {
    id: 'afro-samba',
    term: 'Afro-Samba',
    symbol: 'Samba + Modal',
    category: 'ritmo',
    shortDefinition:
      'Linguagem brasileira criada por Baden Powell e Vinicius de Moraes nos anos 1960 fundindo síncopes afro-brasileiras, violão erudito e harmonia modal.',
    fullExplanation:
      'Os afro-sambas usam linhas de baixo ostinatas inspiradas no berimbau e atabaques, harmonias menores modais (Dórico/Frígio) e ligados expressivos no violão de nylon.',
    guitarTip:
      'Mantenha o polegar firme num padrão sincopado repetitivo enquanto os dedos superiores alternam terças e sextas.',
    audioExample: {
      type: 'chord',
      midiNotes: [45, 52, 57, 60, 65],
      label: 'Colorido menor modal característico'
    },
    relatedChapterId: 'vol-08-core'
  },
  {
    id: 'fingerpicking',
    term: 'Fingerpicking (Travis Picking)',
    symbol: 'P alternado + I/M',
    category: 'tecnica',
    shortDefinition:
      'Técnica de violão em que o polegar mantém uma batida alternada constante entre dois bordões enquanto os dedos agudos tocam a melodia sincopada.',
    fullExplanation:
      'Popularizada por Merle Travis, Chet Atkins, Bert Jansch e Nick Drake, cria a ilusão de dois violões tocando ao mesmo tempo — uma base rítmica firme nos graves e uma melodia lírica acima.',
    guitarTip:
      'Treine primeiro apenas o polegar alternando entre a 6ª e a 4ª corda (ou 5ª e 4ª) como um relógio antes de adicionar os dedos agudos.',
    audioExample: {
      type: 'scale',
      midiNotes: [48, 64, 52, 60, 48, 64, 52, 62],
      label: 'Padrão alternado polegar + primas em C'
    },
    relatedChapterId: 'vol-02-core'
  },
  {
    id: 'hammer-on',
    term: 'Hammer-On / Pull-Off (Ligados)',
    symbol: 'h / p',
    category: 'tecnica',
    shortDefinition:
      'Articulação de mão esquerda em que uma nota é soada martelando o dedo na corda (hammer-on) ou puxando-a levemente ao soltar (pull-off) sem novo ataque da mão direita.',
    fullExplanation:
      'Além de dar fluidez vocal a solos, hammer-ons dentro de acordes abertos (como 0h2 na 4ª corda de C ou G) criam movimento melódico interno no folk e no rock acústico.',
    guitarTip:
      'No hammer-on, ataque com a ponta firme do dedo próximo ao traste; no pull-off, faça um leve "beliscão" para baixo para manter o volume.',
    audioExample: {
      type: 'interval',
      midiNotes: [50, 52],
      label: 'Ligado D3 → E3 (casa 0 → casa 2)'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'slide-guitar',
    term: 'Slide / Glissando',
    symbol: '/ ou \\',
    category: 'tecnica',
    shortDefinition:
      'Deslizamento contínuo do dedo (ou de um tubo de vidro/metal) ao longo da corda ligando duas alturas sem interrupção do som.',
    fullExplanation:
      'No blues e no folk, o slide aproxima o violão da inflexão microtonal da voz humana — especialmente quando usado em afinações abertas como Open D e Open G.',
    guitarTip:
      'Mantenha pressão constante enquanto desliza até a casa de destino e mire exatamente o filete metálico se estiver usando bottleneck.',
    audioExample: {
      type: 'interval',
      midiNotes: [52, 55],
      label: 'Deslizamento melódico E3 → G3'
    },
    relatedChapterId: 'vol-06-core'
  },
  {
    id: 'batida-bossa',
    term: 'Batida de Bossa Nova',
    symbol: 'P + I–M–A (2 comp.)',
    category: 'ritmo',
    shortDefinition:
      'Síntese violonística criada por João Gilberto em que o polegar marca o surdo (tempos 1 e 3) enquanto I-M-A puxam os acordes com síncopes de tamborim.',
    fullExplanation:
      'O padrão clássico dura dois compassos de 4/4 (ou 2/4), alternando acordes antecipados no contratempo com pausas secas que fazem a harmonia "flutuar" sobre o pulso.',
    guitarTip:
      'Toque as puxadas de I-M-A de forma seca e equilibrada (sem arpejar demais), abafando rapidamente ao devolver os dedos às cordas.',
    audioExample: {
      type: 'rhythm',
      accents: [2, 0, 1, 1, 0, 1, 1, 0],
      bpm: 112,
      denominator: 8,
      label: 'Célula sincopada de Bossa Nova em colcheias'
    },
    relatedChapterId: 'vol-02-core'
  }
];

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((term) => [term.id, term])
);
