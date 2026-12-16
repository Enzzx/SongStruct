import type { CrossReferenceExercise, ProgressionData, Volume } from '../../types/curriculum';

const MINOR_PROGRESSIONS: ProgressionData[] = [
  {
    id: 'minor-harmonic-cadence',
    name: 'Cadência Menor com Dominante Harmônico (i – iv – V7 – i)',
    subtitle: 'Am → Dm → E7 → Am',
    bpm: 80,
    timeSignature: {
      presetKey: '4/4',
      numerator: 4,
      denominator: 4,
      accents: [2, 0, 1, 0],
      label: '4/4'
    },
    analysis:
      'Enquanto Am e Dm pertencem à escala menor natural (C–D–E–F–G–A–B), o acorde E7 introduz a nota G♯ da menor harmônica para criar uma resolução intensa em Am.',
    chords: [
      {
        label: 'Am',
        functionLabel: 'i (Tônica menor)',
        description: 'Centro menor em Lá.',
        midiNotes: [45, 52, 57, 60, 64],
        beats: 4
      },
      {
        label: 'Dm',
        functionLabel: 'iv (Subdominante menor)',
        description: 'Aprofunda o clima melancólico.',
        midiNotes: [50, 57, 62, 65],
        beats: 4
      },
      {
        label: 'E7',
        functionLabel: 'V7 (Menor Harmônica)',
        description: 'Sensível G♯ puxando de volta para Lá.',
        midiNotes: [40, 47, 52, 56, 59, 62],
        beats: 4
      },
      {
        label: 'Am',
        functionLabel: 'i (Resolução)',
        description: 'Pouso conclusivo.',
        midiNotes: [45, 52, 57, 60, 64],
        beats: 4
      }
    ]
  }
];

const PENTATONIC_EXPRESSION_EXERCISE: CrossReferenceExercise = {
  id: 'vol06-ex-penta-expressive',
  title: 'Fraseado Expressivo na Pentatônica de Lá Menor + Blue Note',
  description:
    'Pratique o desenho 1 da {{term:pentatonica|pentatônica menor}} na 5ª casa aplicando **hammer-on**, **pull-off**, **slide** e passando pela {{term:blue-note}} (casa 6 da 3ª corda / casa 8 da 5ª corda).',
  difficulty: 'intermediario',
  linkedChapterIds: ['vol-06-core'],
  bpmRange: [66, 100],
  timeSignature: {
    presetKey: '4/4',
    numerator: 4,
    denominator: 4,
    accents: [2, 0, 1, 0],
    label: '4/4'
  },
  tabSnippet: [
    '    Am Pentatônica + Blue Note (E♭)  (h = hammer-on, p = pull-off, / = slide)',
    'e|------------------------------------5-8p5-------------|',
    'B|-------------------------------5-8--------8-5---------|',
    'G|-----------------------5-7/8-7----------------7p5-----|',
    'D|-----------------5-7------------------------------7---|',
    'A|-----------5-6-7--------------------------------------|',
    'E|--5-8-------------------------------------------------|'
  ],
  practiceChecklist: [
    'Nos hammer-ons e pull-offs, mantenha a mesma clareza de volume da nota palhetada.',
    'Use a blue note (casa 6 da 5ª corda e casa 8 da 3ª corda) como nota de passagem rápida, sem estacionar nela.',
    'Experimente encerrar a frase na casa 7 da 4ª corda (nota A) com leve vibrato.'
  ]
};

export const VOLUME_06: Volume = {
  id: 'vol-06',
  number: 6,
  part: 2,
  partTitle: 'Parte II • Tonalidade e Mapa do Braço',
  title: 'Mundo Menor e Pentatônicas',
  subtitle:
    'Domine as três variações da escala menor, entenda sua relação com o tom maior e crie frases vocais no braço com a pentatônica e a blue note.',
  chapters: [
    {
      id: 'vol-06-core',
      volumeId: 'vol-06',
      code: '6.1',
      kind: 'core',
      title: 'O Mundo Menor e Escalas Pentatônicas',
      subtitle:
        'A escala menor não é um sistema separado do maior — ela nasce dentro dele e ganha três sabores distintos conforme a força da resolução que a música pede.',
      estimatedStudyDays: '6 a 8 dias',
      categories: ['harmonia', 'braco', 'tecnica'],
      whyItMatters:
        'Tentar improvisar ou compor em tom menor usando apenas uma escala fixa costuma travar quando aparece um acorde dominante (como E7 em Lá menor) ou quando uma frase soa rígida demais. Entender quando usar a menor natural, harmônica ou melódica — e como a pentatônica limpa os choques — desbloqueia o fraseado expressivo no violão.',
      whenToUse: [
        {
          context: 'Solos e riffs de blues, rock, pop e folk sem medo de errar nota',
          example:
            'A pentatônica remove os dois semitons mais tensos da escala, deixando cinco notas seguras que se encaixam em praticamente qualquer base.'
        },
        {
          context: 'Improvisar ou solar sobre cadências menores tradicionais (Am → Dm → E7)',
          example:
            'No momento em que entra o E7, trocar o G natural pelo G♯ da menor harmônica conecta perfeitamente o solo ao acorde.'
        },
        {
          context: 'Dar voz humana ao violão com articulações',
          example:
            'Hammer-ons, pull-offs, slides e bends transformam notas isoladas em inflexões vocais contínuas.'
        }
      ],
      blocks: [
        {
          type: 'prose',
          heading: '6.1 Relativa menor e os três sabores do mundo menor',
          paragraphs: [
            'Muita gente estuda escalas menores como se fossem um universo totalmente à parte do maior, mas no braço do violão os dois mundos compartilham exatamente as mesmas casas. Toda tonalidade maior abriga uma {{term:relativa-menor}} exatos 3 semitons (três casas) abaixo — o 6º grau da escala: **Dó Maior (`C`) e Lá Menor (`Am`)** contêm exatamente as mesmas sete notas naturais, mudando apenas qual acorde funciona como casa de repouso. Quando tocamos essas sete notas a partir de Lá (`A–B–C–D–E–F–G`), ouvimos a **menor natural**, cujo 5º grau gera um acorde menor (`Em`) com resolução suave e melancólica.',
            'Por que existem outras duas variações da escala menor? O motivo é puramente harmônico: `Em` não tem a sensível (`G♯`) necessária para puxar o ouvido com força de volta para `Am`. Quando o compositor troca `Em` por `E7` (`V7`), a escala precisa acompanhar essa mudança elevando a 7ª (`G → G♯`) — assim nasce a {{term:menor-harmonica}}. Esse ajuste resolve o acorde dominante, mas deixa um salto dramático de 1,5 tom entre `F` e `G♯`; quando queremos suavizar esse salto em melodias cantáveis (ou gerar os modos avançados que veremos no **Vol. 8.2**), elevamos também a 6ª (`F → F♯`), chegando à {{term:menor-melodica}}.'
          ]
        },
        {
          type: 'progression',
          title: 'Laboratório Harmônico • Ouvindo a Menor Harmônica em Ação',
          progressions: MINOR_PROGRESSIONS
        },
        {
          type: 'prose',
          heading: '6.2 Pentatônica, Blue Note e técnicas de expressão',
          paragraphs: [
            'Se uma escala de sete notas às vezes parece carregar notas tensas demais na hora de improvisar um solo, o segredo está em subtrair os dois pontos de maior atrito. Removendo a 2ª e a 6ª menor da escala menor natural obtemos a {{term:pentatonica|pentatônica menor}} (`1–♭3–4–5–♭7`), que se encaixa no braço em cinco "caixas" com exatamente **duas notas por corda** — a geometria mais ágil e ergonômica do instrumento para rock, blues e pop.',
            'Para injetar expressão humana e vocal nessas cinco notas, o blues e o rock adicionam um único tempero cromático entre a 4ª e a 5ª justa — a {{term:blue-note}} (`♭5`), que estudaremos em profundidade no **Dossiê de Blues Acústico**. Em vez de tocar notas secas uma após a outra como um teclado, faça a corda cantar usando ligados ({{term:hammer-on|hammer-on e pull-off}}), **slides** e **bends** controlados.'
          ]
        },
        {
          type: 'fretboard',
          preset: {
            tuningId: 'standard',
            frets: 12,
            rootNote: 'A',
            customPresetLabel: 'Pentatônica de Am (A–C–D–E–G)',
            highlightNotes: ['A', 'C', 'D', 'E', 'G'],
            showIntervals: true,
            title: 'Braço Interativo • Pentatônica de Lá Menor em Todo o Braço'
          }
        },
        {
          type: 'exercise',
          exerciseId: PENTATONIC_EXPRESSION_EXERCISE.id,
          exercise: PENTATONIC_EXPRESSION_EXERCISE
        },
        {
          type: 'ear-training',
          preset: {
            id: 'vol-06-ear-training',
            title: 'Treino Auditivo: Pentatônica vs. Três Escalas Menores',
            subtitle:
              'Reconheça pelo ouvido se a frase menor ouvida pertence à Pentatônica Menor, Menor Natural, Menor Harmônica ou Menor Melódica.',
            mode: 'scale-mode',
            questionsPerRound: 5,
            allowRootRandomization: true,
            rootMidiRange: [43, 50],
            pool: [
              {
                id: 'penta-minor',
                label: 'Pentatônica Menor',
                shortTag: '1–♭3–4–5–♭7 (5 notas)',
                semitoneOffsets: [0, 3, 5, 7, 10, 12],
                explanation:
                  'A ausência da 2ª e da 6ª deixa saltos abertos de 3 semitons na base e no topo da escala.'
              },
              {
                id: 'natural-minor',
                label: 'Menor Natural (Eólio)',
                shortTag: '1–2–♭3–4–5–♭6–♭7',
                semitoneOffsets: [0, 2, 3, 5, 7, 8, 10, 12],
                explanation:
                  'Possui tanto a ♭6 melancólica quanto a ♭7 suave (sem puxão cromático de 7M para a tônica).'
              },
              {
                id: 'harmonic-minor',
                label: 'Menor Harmônica',
                shortTag: '1–2–♭3–4–5–♭6–7M',
                semitoneOffsets: [0, 2, 3, 5, 7, 8, 11, 12],
                explanation:
                  'O contraste exótico de 3 semitons entre ♭6 e 7M seguido da resolução de meio tom é inconfundível.'
              },
              {
                id: 'melodic-minor',
                label: 'Menor Melódica',
                shortTag: '1–2–♭3–4–5–6–7M',
                semitoneOffsets: [0, 2, 3, 5, 7, 9, 11, 12],
                explanation:
                  'Começa menor na ♭3, mas sobe exatamente como uma escala maior na metade superior (6M e 7M).'
              }
            ]
          }
        }
      ]
    }
  ]
};
