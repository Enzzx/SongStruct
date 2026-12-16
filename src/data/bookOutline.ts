import type { BookPartOutline } from '../types/curriculum';

export const BOOK_OUTLINE: BookPartOutline[] = [
  {
    part: 'Parte I',
    partNumber: 1,
    title: 'Fundamentos e Mecânica',
    chapters: [
      {
        id: 'cap-01',
        number: 1,
        title: 'Som, Braço e Afinação',
        status: 'active',
        theory:
          'Frequência, temperamento igual, semitons/tons, enarmonia, cifras e lógica da afinação padrão.',
        practice:
          'Postura, digitação 1-2-3-4, mapa das cordas 6 e 5 e localização auditiva no braço.'
      },
      {
        id: 'cap-02',
        number: 2,
        title: 'Ritmo, Pulso e Compassos',
        status: 'roadmap',
        theory:
          'Pulso, fórmulas 4/4 e 3/4, figuras rítmicas (semibreve a colcheia), síncope básica e pausas.',
        practice:
          'Pêndulo da mão direita, abafamento percussivo, levadas essenciais e dedilhado P-I-M-A.'
      },
      {
        id: 'cap-03',
        number: 3,
        title: 'Intervalos e Tríades',
        status: 'roadmap',
        theory:
          'Classificação de intervalos (justos, maiores, menores) e construção de tríades maiores, menores e diminutas.',
        practice:
          'Os 8 acordes abertos fundamentais, dedos-pivô e trocas limpas no metrônomo.'
      }
    ]
  },
  {
    part: 'Parte II',
    partNumber: 2,
    title: 'Tonalidade e Mapa do Braço',
    chapters: [
      {
        id: 'cap-04',
        number: 4,
        title: 'Escala Maior e Sistema CAGED',
        status: 'roadmap',
        theory:
          'Fórmula T-T-S-T-T-T-S, armaduras de clave, ciclo das quintas e geometria CAGED.',
        practice:
          'Pestanas móveis (formatos de E e A) e digitação conectada da escala maior pelo braço.'
      },
      {
        id: 'cap-05',
        number: 5,
        title: 'Campo Harmônico e Funções',
        status: 'roadmap',
        theory:
          'Geração dos 7 acordes diatônicos (I–ii–iii–IV–V–vi–vii°), funções Tônica, Subdominante e Dominante.',
        practice:
          'Análise de progressões reais, transposição instantânea e uso estratégico do capotraste.'
      },
      {
        id: 'cap-06',
        number: 6,
        title: 'Mundo Menor e Pentatônicas',
        status: 'roadmap',
        theory:
          'Escala menor natural, harmônica e melódica; relativas menores e escala pentatônica.',
        practice:
          'Os 5 desenhos da pentatônica, blue note, hammer-on, pull-off, slide e bend.'
      }
    ]
  },
  {
    part: 'Parte III',
    partNumber: 3,
    title: 'Harmonia Expandida',
    chapters: [
      {
        id: 'cap-07',
        number: 7,
        title: 'Tétrades e Condução de Vozes',
        status: 'roadmap',
        theory:
          'Acordes com 7ª (7M, 7, m7, m7♭5, dim7), inversões, baixo pedal e voice leading.',
        practice:
          'Shell voicings econômicos e encadeamento suave sem saltos bruscos no braço.'
      },
      {
        id: 'cap-08',
        number: 8,
        title: 'Modos Gregos Aplicados',
        status: 'roadmap',
        theory:
          'Os 7 modos (Jônio ao Lócrio), notas características (6M do Dórico, ♯4 do Lídio).',
        practice:
          'Improvisação modal sobre pedais (drones) e criação de atmosferas modais.'
      },
      {
        id: 'cap-09',
        number: 9,
        title: 'Harmonia Cromática e Modulação',
        status: 'roadmap',
        theory:
          'Dominantes secundários (V/ii, V/V), empréstimo modal (♭VI, ♭VII, iv) e substituto trítono.',
        practice:
          'Rearmonização de progressões pop/rock e modulações diretas e por acorde pivô.'
      }
    ]
  },
  {
    part: 'Parte IV',
    partNumber: 4,
    title: 'Arranjo e Complexidade',
    chapters: [
      {
        id: 'cap-10',
        number: 10,
        title: 'Tensões, Polirritmia e Violão Solo',
        status: 'roadmap',
        theory:
          'Tensões (9ª, 11ª, 13ª), compassos compostos/ímpares (6/8, 5/4, 7/8) e leitura em pauta.',
        practice:
          'Drop voicings, independência baixo/melodia, levadas brasileiras e chord melody.'
      }
    ]
  }
];

export const CHAPTER_OUTLINE_BY_ID = Object.fromEntries(
  BOOK_OUTLINE.flatMap((part) => part.chapters).map((ch) => [ch.id, ch])
);
