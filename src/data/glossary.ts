import type { GlossaryTerm, TheoryCategory } from '../types/curriculum';

export const CATEGORY_LABELS: Record<TheoryCategory, string> = {
  acustica: 'Acústica',
  braco: 'Braço',
  harmonia: 'Harmonia',
  ritmo: 'Ritmo',
  tecnica: 'Técnica'
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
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
    relatedChapterId: 'cap-01'
  },
  {
    id: 'temperamento-igual',
    term: 'Temperamento Igual',
    symbol: '2^(1/12)',
    category: 'acustica',
    shortDefinition:
      'Sistema de afinação que divide a oitava em 12 semitons matematicamente iguais, multiplicando cada passo pela raiz 12ª de 2 (≈ 1,05946).',
    fullExplanation:
      'Antes do temperamento igual, instrumentos de trastes fixos precisavam comprometer certas tonalidades para soar puros em outras. Ao distribuir a diferença geometricamente entre os 12 semitons, o violão consegue modular livremente por qualquer tom com equilíbrio.',
    guitarTip:
      'É por causa dessa razão geométrica que a distância entre os trastes diminui progressivamente da pestana até a boca do violão.',
    formula: 'f(n) = f₀ × 2^(n / 12)',
    audioExample: {
      type: 'scale',
      midiNotes: [40, 41, 42, 43, 44, 45, 46, 47],
      label: 'Escala cromática em semitons iguais'
    },
    relatedChapterId: 'cap-01'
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
    relatedChapterId: 'cap-01'
  },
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
    relatedChapterId: 'cap-01'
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
    relatedChapterId: 'cap-01'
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
    relatedChapterId: 'cap-01'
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
    relatedChapterId: 'cap-01'
  },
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
    relatedChapterId: 'cap-01'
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
    relatedChapterId: 'cap-01'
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
    relatedChapterId: 'cap-03'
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
    relatedChapterId: 'cap-07'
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
    relatedChapterId: 'cap-03'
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
    relatedChapterId: 'cap-04'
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
    relatedChapterId: 'cap-05'
  },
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
    relatedChapterId: 'cap-02'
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
    relatedChapterId: 'cap-02'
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
    relatedChapterId: 'cap-02'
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
    relatedChapterId: 'cap-10'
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
    relatedChapterId: 'cap-02'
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
    relatedChapterId: 'cap-04'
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
    relatedChapterId: 'cap-07'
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
    relatedChapterId: 'cap-07'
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
    relatedChapterId: 'cap-08'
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
    relatedChapterId: 'cap-09'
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
    relatedChapterId: 'cap-08'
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
    relatedChapterId: 'cap-10'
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
    relatedChapterId: 'cap-10'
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
    relatedChapterId: 'cap-02'
  }
];

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((term) => [term.id, term])
);
