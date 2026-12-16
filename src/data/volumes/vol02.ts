import type { CrossReferenceExercise, Volume } from '../../types/curriculum';

const PIMA_PENDULUM_EXERCISE: CrossReferenceExercise = {
  id: 'vol02-ex-pima-sync',
  title: 'Pêndulo & Dedilhado P-I-M-A com Antecipação Sincopada',
  description:
    'Em {{term:compasso}} 4/4, execute o padrão de {{term:pima|dedilhado P-I-M-A}} sobre Em no primeiro compasso e antecipe a troca para C no último contratempo usando {{term:sincope}}.',
  difficulty: 'iniciante',
  linkedChapterIds: ['vol-02-core'],
  bpmRange: [64, 96],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Em                              C (antecipado no "e" do 4)',
    'e|--------0-----------0-----------|--------0-----------0-------|',
    'B|------0---0-------0---0---------|------1---1-------1---1-----|',
    'G|----0-------0---0-------0-------|----0-------0---0-------0---|',
    'D|--------------------------------|--2-------------------------|',
    'A|--------------------------------|3---------------------------|',
    'E|--0-----------0-----------------|----------------------------|',
    '    1  e  2  e  3  e  4  e           1  e  2  e  3  e  4  e'
  ],
  practiceChecklist: [
    'Mantenha o polegar (P) alternando firmemente nos bordões sem travar os dedos I-M-A.',
    'Sinta o movimento constante do pulso mesmo nos tempos sem ataque (pausas internas).',
    'Aumente o metrônomo de 64 para 88 BPM somente após 4 repetições seguidas sem hesitação.'
  ]
};

export const VOLUME_02: Volume = {
  id: 'vol-02',
  number: 2,
  part: 1,
  partTitle: 'Parte I • Fundamentos e Mecânica',
  title: 'Ritmo, Pulso e Compassos',
  subtitle:
    'Transforme notas soltas em música viva dominando o pêndulo contínuo da mão direita, subdivisões, pausas, síncope e dedilhado P-I-M-A.',
  chapters: [
    {
      id: 'vol-02-core',
      volumeId: 'vol-02',
      code: '2.1',
      kind: 'core',
      title: 'Ritmo, Pulso e Compassos',
      subtitle:
        'A maioria das trocas de acorde que "travam" não falha na mão esquerda — falha porque a mão direita para de se mover no tempo.',
      estimatedStudyDays: '5 a 7 dias',
      categories: ['ritmo', 'tecnica'],
      whyItMatters:
        'Um ouvinte perdoa facilmente uma nota leve de passagem fora do lugar, mas perde imediatamente o interesse quando o pulso vacila. Dominar a mão direita como um pêndulo contínuo (e não como ataques isolados) é o que faz até dois acordes simples soarem como uma música profissional.',
      whenToUse: [
        {
          context: 'Levadas de pop, rock e folk em 4/4',
          example:
            'A mão direita oscila em colcheias (baixo–cima–baixo–cima) sem parar, apenas escolhendo quais movimentos tocam as cordas e quais passam no ar.'
        },
        {
          context: 'Baladas ternárias e valsas em 3/4',
          example:
            'Acentuação clara no tempo 1 (grave no baixo) seguida de dois ataques leves nas primas (tempos 2 e 3).'
        },
        {
          context: 'Dedilhados arpejados com independência de baixo',
          example:
            'O sistema P-I-M-A permite tocar linhas de baixo no polegar enquanto I-M-A sustentam acordes ou melodias.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '2.1 O pêndulo invisível e a arquitetura do compasso',
          paragraphs: [
            'Quando um iniciante tenta acompanhar uma batida decorando "baixo, baixo, cima, cima, baixo", o braço trava a cada pausa porque ele tenta calcular o momento exato de mexer a mão. O segredo profissional funciona ao contrário: seu antebraço direito funciona como um pêndulo conectado ao {{term:pulso}} da música. Ele **desce em cada tempo forte** (`1, 2, 3, 4`) e **sobe exatamente nos contratempos** (`e`).',
            'O {{term:compasso}} organiza esses pulsos em ciclos previsíveis: em **4/4**, quatro semínimas formam o quadro padrão com apoio natural no tempo 1 e leve apoio no 3; em **3/4**, três tempos criam a rotação ternária da valsa. Quando dividimos cada tempo ao meio surgem as **colcheias** (dois ataques por pulso); quando silenciamos intencionalmente uma descida sem parar o braço, nascem as **pausas** e a {{term:sincope}} — o deslocamento de ênfase que injeta balanço imediato na levada.'
          ]
        },
        {
          type: 'metronome',
          title: 'Laboratório Rítmico • Sinta 4/4 e 3/4 no Pêndulo',
          defaultBpm: 76,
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
          type: 'prose',
          heading: '2.2 Abafamento percussivo e dedilhado P-I-M-A',
          paragraphs: [
            'Nem toda levada quer que as cordas fiquem soando sem fim: usar a lateral da palma direita (ou relaxar os dedos da mão esquerda) cria o **abafamento percussivo**, transformando o violão em caixa e chimbal ao mesmo tempo. Alternar ataques abertos e abafados dá {{term:dinamica}} real ao acompanhamento.',
            'Para passagens dedilhadas, abandone a improvisação aleatória de dedos e adote o padrão clássico {{term:pima|P-I-M-A}}: **Polegar (P)** responsável pelos bordões (cordas 6, 5 e 4), **Indicador (I)** na 3ª corda, **Médio (M)** na 2ª e **Anelar (A)** na 1ª. Essa distribuição fixa transforma {{term:arpejo|arpejos}} complexos em movimentos automáticos.'
          ]
        },
        {
          type: 'practical-context',
          label: 'Aplicação Real',
          title: 'Como escolher entre pêndulo de palheta/rasgueio e P-I-M-A',
          items: [
            {
              context: 'Canções acústicas de roda e refrões cheios',
              example:
                'Use pêndulo em 4/4 com acentuação no tempo 1 e abafamento leve nos tempos 2 e 4 simulando a caixa da bateria.'
            },
            {
              context: 'Introduções íntimas, folk e MPB',
              example:
                'Use P-I-M-A para separar o som grave do polegar do brilho cristalino das três cordas primas.'
            }
          ]
        },
        {
          type: 'exercise',
          exerciseId: PIMA_PENDULUM_EXERCISE.id,
          exercise: PIMA_PENDULUM_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-02-ear-training',
            title: 'Treino Auditivo: Reconhecimento de Métricas e Pulsos',
            subtitle:
              'Ouça os padrões rítmicos e identifique se o ciclo pertence a um compasso 4/4 (quaternário), 3/4 (ternário), 4/4 sincopado ou 6/8 composto.',
            mode: 'scale-mode',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [40, 48],
            pool: [
              {
                id: 'pulse-4-4',
                label: 'Pulso 4/4 (Quaternário)',
                shortTag: '4 tempos iguais (1-2-3-4)',
                semitoneOffsets: [0, 7, 12, 7],
                explanation:
                  'O ciclo fecha em 4 tempos regulares com retorno claro da fundamental no tempo 1 seguinte.'
              },
              {
                id: 'pulse-3-4',
                label: 'Pulso 3/4 (Valsa / Ternário)',
                shortTag: '3 tempos (1-2-3)',
                semitoneOffsets: [0, 7, 12],
                explanation:
                  'Apenas três pulsos por ciclo (UM-dois-três), gerando a sensação circular da valsa.'
              },
              {
                id: 'pulse-syncopated',
                label: 'Frase com Salto & Síncope',
                shortTag: 'Contratempo acentuado',
                semitoneOffsets: [0, 3, 10, 12],
                explanation:
                  'O salto inesperado de tensão antes da resolução quebra a simetria previsível do pulso quadrado.'
              },
              {
                id: 'pulse-6-8',
                label: 'Divisão Composta 6/8 (3+3)',
                shortTag: 'Dois blocos de 3 colcheias',
                semitoneOffsets: [0, 4, 7, 12, 7, 4],
                explanation:
                  'Seis notas fluidas agrupadas em duas ondas de três (1-2-3, 4-5-6), assinatura de baladas em 6/8.'
              }
            ]
          }
        }
      ]
    }
  ]
};
