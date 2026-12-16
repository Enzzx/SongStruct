import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  BookOpen,
  Music,
  Volume2,
  Play,
  Square,
  Sun,
  Moon,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Compass,
  Sliders,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Info,
  Layers,
  Headphones,
  ArrowRight,
  Lock,
  Activity
} from 'lucide-react';

// ============================================================================
// 1. MOTOR DE ÁUDIO REAL (WEB AUDIO API — SÍNTESE DE VIOLÃO + METRÔNOMO)
// ============================================================================

class GuitarAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.7;

      // Compressor suave para evitar clipping em acordes dedilhados
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Sintetiza uma corda de violão acústico usando Karplus-Strong simplificado
   * combinado com um corpo ressonante (filtro lowpass) para timbre quente.
   */
  playNote(frequency, duration = 1.8, startTimeOffset = 0, volume = 0.45) {
    try {
      const ctx = this.ensureContext();
      const now = ctx.currentTime + startTimeOffset;
      const sampleRate = ctx.sampleRate;
      const totalSamples = Math.floor(sampleRate * duration);
      const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
      const data = buffer.getChannelData(0);

      // Comprimento da linha de atraso (período em amostras)
      const period = Math.max(2, Math.round(sampleRate / frequency));
      const ring = new Float32Array(period);

      // Excitação inicial (palhetada/dedilhado: ruído branco filtrado)
      for (let i = 0; i < period; i++) {
        ring[i] = (Math.random() * 2 - 1) * 0.85;
      }

      // Fator de decaimento ajustado pela frequência (graves sustentam mais)
      const decay = frequency < 180 ? 0.9965 : frequency < 400 ? 0.9955 : 0.9935;
      let idx = 0;

      for (let i = 0; i < totalSamples; i++) {
        const nextIdx = (idx + 1) % period;
        const avg = 0.5 * (ring[idx] + ring[nextIdx]) * decay;
        data[i] = ring[idx];
        ring[idx] = avg;
        idx = nextIdx;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      // Filtro de corpo acústico (suaviza brilho metálico excessivo)
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(4200, frequency * 6.5), now);
      filter.frequency.exponentialRampToValueAtTime(
        Math.max(450, frequency * 2.2),
        now + duration * 0.85
      );

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      source.start(now);
      source.stop(now + duration + 0.05);
    } catch (err) {
      console.error('Erro ao sintetizar nota:', err);
    }
  }

  /**
   * Dedilha um acorde (strum) com leve atraso realista entre as cordas.
   */
  playChord(frequencies, strumDelay = 0.028, duration = 2.2) {
    frequencies.forEach((freq, index) => {
      if (freq > 0) {
        this.playNote(freq, duration, index * strumDelay, 0.34);
      }
    });
  }

  /**
   * Toca uma sequência de notas (intervalos ou escalas).
   */
  playSequence(frequencies, stepSeconds = 0.38, duration = 1.1) {
    frequencies.forEach((freq, index) => {
      this.playNote(freq, duration, index * stepSeconds, 0.42);
    });
  }

  /**
   * Clique percussivo de metrônomo agendado em AudioContext.currentTime.
   * level: 2 = acento principal (tempo 1), 1 = acento secundário (ex: grupos de 7/8), 0 = tempo fraco.
   */
  playClick(level = 0, time = null) {
    try {
      const ctx = this.ensureContext();
      const t = time !== null ? time : ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const freq = level === 2 ? 1320 : level === 1 ? 990 : 720;
      const peak = level === 2 ? 0.5 : level === 1 ? 0.32 : 0.2;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.04);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      osc.stop(t + 0.05);
    } catch (err) {
      console.error('Erro no clique do metrônomo:', err);
    }
  }
}

const audioEngine = new GuitarAudioEngine();

// ============================================================================
// 2. UTILITÁRIOS MUSICAIS E DADOS DO BRAÇO
// ============================================================================

const NOTE_NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const NOTE_PT_SHARP = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
const NOTE_PT_FLAT = ['Dó', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Sol♭', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'];

const INTERVAL_FROM_C = ['1 (T)', '♭2', '2M', '♭3', '3M', '4J', '♯4/♭5', '5J', '♭6', '6M', '♭7', '7M'];
const INTERVAL_FROM_E = ['1 (T)', '♭2', '2M', '♭3', '3M', '4J', '♯4/♭5', '5J', '♭6', '6M', '♭7', '7M'];

// Cordas do violão de cima (1ª corda, mais aguda) para baixo (6ª corda, mais grave)
const GUITAR_STRINGS = [
  { number: 1, name: 'E4', ptName: 'Mi (agudo)', midi: 64, gauge: 1.2 },
  { number: 2, name: 'B3', ptName: 'Si', midi: 59, gauge: 1.5 },
  { number: 3, name: 'G3', ptName: 'Sol', midi: 55, gauge: 1.9 },
  { number: 4, name: 'D3', ptName: 'Ré', midi: 50, gauge: 2.3 },
  { number: 5, name: 'A2', ptName: 'Lá', midi: 45, gauge: 2.8 },
  { number: 6, name: 'E2', ptName: 'Mi (grave)', midi: 40, gauge: 3.3 }
];

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function getNoteInfo(midi, useFlats = false) {
  const pitchClass = midi % 12;
  const octave = Math.floor(midi / 12) - 1;
  const cipher = useFlats ? NOTE_NAMES_FLAT[pitchClass] : NOTE_NAMES_SHARP[pitchClass];
  const pt = useFlats ? NOTE_PT_FLAT[pitchClass] : NOTE_PT_SHARP[pitchClass];
  const freq = midiToFreq(midi);
  const isNatural = ![1, 3, 6, 8, 10].includes(pitchClass);
  return { midi, pitchClass, octave, cipher, fullCipher: `${cipher}${octave}`, pt, freq, isNatural };
}

// ============================================================================
// 3. GLOSSÁRIO TÉCNICO INTEGRADO (HOVER NO TEXTO + PÁGINA DEDICADA)
// ============================================================================

const GLOSSARY = {
  frequencia: {
    id: 'frequencia',
    term: 'Frequência',
    symbol: 'Hz (f)',
    category: 'Fundamentos',
    definition:
      'Número de oscilações completas de uma onda sonora por segundo, medido em Hertz (Hz). Quanto maior a frequência, mais aguda percebemos a nota.',
    guitarTip:
      'A corda 5 solta (Lá) vibra em 110 Hz; ao apertar a casa 12, você divide o comprimento vibrante ao meio e dobra a frequência para 220 Hz.',
    playDemo: () => audioEngine.playSequence([110, 220, 440], 0.45, 1.0)
  },
  oitava: {
    id: 'oitava',
    term: 'Oitava',
    symbol: '8ª / 2:1',
    category: 'Fundamentos',
    definition:
      'Intervalo entre uma nota e sua repetição com o dobro (ou metade) da frequência. No sistema temperado ocidental, equivale a exatamente 12 semitons.',
    guitarTip:
      'No violão, a casa 12 (marcada com dois pontos) sempre produz a mesma nota da corda solta, exatamente uma oitava acima.',
    playDemo: () => audioEngine.playSequence([midiToFreq(40), midiToFreq(52)], 0.5, 1.4)
  },
  semitom: {
    id: 'semitom',
    term: 'Semitom',
    symbol: '½ T (S)',
    category: 'Fundamentos',
    definition:
      'A menor distância entre duas notas no sistema temperado padrão. Cada casa avançada ou recuada no braço do violão representa exatamente 1 semitom.',
    guitarTip:
      'Atenção aos dois pares naturais que já têm apenas 1 semitom entre si: Mi–Fá (E–F) e Si–Dó (B–C).',
    playDemo: () => audioEngine.playSequence([midiToFreq(40), midiToFreq(41)], 0.45, 1.2)
  },
  tom: {
    id: 'tom',
    term: 'Tom',
    symbol: '1 T',
    category: 'Fundamentos',
    definition:
      'Distância equivalente a 2 semitons. No braço do violão, significa saltar uma casa (avançar 2 trastes na mesma corda).',
    guitarTip:
      'Entre Dó e Ré (casa 3 para casa 5 na 5ª corda) existe 1 tom inteiro.',
    playDemo: () => audioEngine.playSequence([midiToFreq(48), midiToFreq(50)], 0.45, 1.2)
  },
  enarmonia: {
    id: 'enarmonia',
    term: 'Enarmonia',
    symbol: '♯ = ♭',
    category: 'Fundamentos',
    definition:
      'Fenômeno em que a mesma altura sonora (mesma casa no violão) recebe dois nomes diferentes dependendo do contexto harmônico, como Fá♯ e Sol♭.',
    guitarTip:
      'A 2ª casa da 6ª corda soa idêntica sendo chamada de F♯ (na escala de Sol Maior) ou G♭ (na escala de Ré♭ Maior).',
    playDemo: () => audioEngine.playNote(midiToFreq(42), 1.6)
  },
  cifra: {
    id: 'cifra',
    term: 'Cifra',
    symbol: 'C, Am7, G/B',
    category: 'Harmonia',
    definition:
      'Sistema universal de notação alfabética que representa notas e acordes usando as letras A (Lá) até G (Sol), acrescidas de símbolos de qualidade e tensões.',
    guitarTip:
      'C = Dó, D = Ré, E = Mi, F = Fá, G = Sol, A = Lá, B = Si. A letra sozinha sempre indica uma tríade maior.',
    playDemo: () => audioEngine.playChord([midiToFreq(48), midiToFreq(52), midiToFreq(55), midiToFreq(60)], 0.03)
  },
  'afinacao-padrao': {
    id: 'afinacao-padrao',
    term: 'Afinação Padrão',
    symbol: 'E–A–D–G–B–E',
    category: 'Braço',
    definition:
      'Configuração padrão das 6 cordas soltas do violão, da mais grave (6ª) para a mais aguda (1ª): E2, A2, D3, G3, B3 e E4.',
    guitarTip:
      'As cordas são afinadas em intervalos de 4ª justa (5 semitons), exceto entre Sol (3ª) e Si (2ª), que formam uma 3ª maior (4 semitons).',
    playDemo: () =>
      audioEngine.playSequence(
        [40, 45, 50, 55, 59, 64].map(midiToFreq),
        0.26,
        1.4
      )
  },
  traste: {
    id: 'traste',
    term: 'Traste',
    symbol: 'Fret |',
    category: 'Braço',
    definition:
      'Filete metálico incrustado na escala do violão que delimita o comprimento vibrante da corda quando pressionada, garantindo afinação temperada.',
    guitarTip:
      'Pressione a corda logo atrás do traste metálico (e não no meio da casa) para obter som limpo com menos força.',
    playDemo: () => audioEngine.playSequence([midiToFreq(40), midiToFreq(41), midiToFreq(42), midiToFreq(43)], 0.22, 0.9)
  },
  intervalo: {
    id: 'intervalo',
    term: 'Intervalo',
    symbol: '3M, 5J, ♭7',
    category: 'Harmonia',
    definition:
      'Medida da distância entre duas notas. Classificado por número (2ª, 3ª, 5ª...) e qualidade (justo, maior, menor, aumentado ou diminuto).',
    guitarTip:
      'No violão, intervalos viram desenhos geométricos fixos: uma 5ª justa (power chord) está sempre 1 corda abaixo e 2 casas à frente.',
    playDemo: () => audioEngine.playSequence([midiToFreq(40), midiToFreq(47)], 0.45, 1.3)
  },
  triade: {
    id: 'triade',
    term: 'Tríade',
    symbol: '1–3–5',
    category: 'Harmonia',
    definition:
      'Acorde fundamental de três notas empilhadas em terças: Tônica (1), Terça (3M ou ♭3) e Quinta (5J). A terça define se o acorde é maior ou menor.',
    guitarTip:
      'Mesmo quando você toca 6 cordas em um acorde de Em, está ouvindo apenas 3 notas (E, G e B) dobradas em oitavas.',
    playDemo: () => audioEngine.playChord([midiToFreq(40), midiToFreq(47), midiToFreq(52), midiToFreq(55), midiToFreq(59), midiToFreq(64)], 0.03)
  },
  compasso: {
    id: 'compasso',
    term: 'Compasso',
    symbol: '4/4, 3/4',
    category: 'Ritmo',
    definition:
      'Agrupamento regular de pulsos em unidades métricas definidas por uma fórmula: o número superior indica quantos tempos cabem; o inferior, a figura de referência.',
    guitarTip:
      'Em 4/4, acentue levemente o tempo 1 e sinta o balanço da mão direita em movimento constante de pêndulo.',
    playDemo: () => {
      const ctx = audioEngine.ensureContext();
      const now = ctx.currentTime;
      [2, 0, 0, 0].forEach((lvl, i) => audioEngine.playClick(lvl, now + i * 0.42));
    }
  },
  'compasso-impar': {
    id: 'compasso-impar',
    term: 'Compasso Ímpar',
    symbol: '7/8, 5/4',
    category: 'Ritmo',
    definition:
      'Fórmula métrica assimétrica que não se divide em grupos iguais de 2 ou 3 tempos. Em 7/8, costuma ser sentida como 2+2+3 ou 3+2+2.',
    guitarTip:
      'Em vez de contar até 7 rapidamente, pense em pulsos curtos e longos: "UM-dois, UM-dois, UM-dois-três".',
    playDemo: () => {
      const ctx = audioEngine.ensureContext();
      const now = ctx.currentTime;
      [2, 0, 1, 0, 1, 0, 0].forEach((lvl, i) => audioEngine.playClick(lvl, now + i * 0.25));
    }
  },
  'emprestimo-modal': {
    id: 'emprestimo-modal',
    term: 'Empréstimo Modal',
    symbol: '♭VI, ♭VII, iv',
    category: 'Harmonia',
    definition:
      'Recurso harmônico que importa acordes de um modo paralelo (ex: pegar acordes de Mi menor enquanto se toca em Mi maior) para criar cor épica ou melancólica.',
    guitarTip:
      'Tocar E → D → C → B7 usa o D (♭VII) e o C (♭VI) emprestados de Mi menor — sonoridade clássica do Rock Progressivo.',
    playDemo: () => {
      const eChord = [40, 47, 52, 56, 59, 64].map(midiToFreq);
      const cChord = [48, 52, 55, 60, 64].map(midiToFreq);
      audioEngine.playChord(eChord, 0.025, 1.1);
      setTimeout(() => audioEngine.playChord(cChord, 0.025, 1.4), 950);
    }
  },
  drone: {
    id: 'drone',
    term: 'Pedal / Drone',
    symbol: 'Pedal Tone',
    category: 'Braço',
    definition:
      'Nota sustentada ou repetida continuamente (geralmente no baixo ou em cordas soltas agudas) enquanto a harmonia muda ao redor dela.',
    guitarTip:
      'Mova um desenho de acorde pelas casas mantendo as cordas 1 (E) e 2 (B) soltas vibrando — técnica marca registrada de Alex Lifeson e Pink Floyd.',
    playDemo: () => audioEngine.playChord([40, 47, 54, 59, 64].map(midiToFreq), 0.04, 2.2)
  }
};

// ============================================================================
// 4. ESTRUTURA COMPLETA DO LIVRO (4 PARTES, 10 CAPÍTULOS)
// ============================================================================

const BOOK_PARTS = [
  {
    part: 'Parte I',
    title: 'Fundamentos e Mecânica',
    chapters: [
      {
        id: 1,
        title: 'Som, Braço e Afinação',
        status: 'active',
        theory: 'Frequência, temperamento igual, semitons/tons, enarmonia, cifras e lógica da afinação padrão.',
        practice: 'Postura, digitação 1-2-3-4, mapa das cordas 6 e 5 e afinação auditiva.'
      },
      {
        id: 2,
        title: 'Ritmo, Pulso e Compassos',
        status: 'roadmap',
        theory: 'Pulso, fórmulas 4/4 e 3/4, figuras rítmicas (semínima, colcheia, síncope) e pausas.',
        practice: 'Pêndulo da mão direita, abafamento percussivo, levadas essenciais e dedilhado P-I-M-A.'
      },
      {
        id: 3,
        title: 'Intervalos e Tríades',
        status: 'roadmap',
        theory: 'Classificação de intervalos (justos, maiores, menores) e construção de tríades maiores, menores e diminutas.',
        practice: 'Os 8 acordes abertos fundamentais, dedos-pivô e trocas limpas no metrônomo.'
      }
    ]
  },
  {
    part: 'Parte II',
    title: 'Tonalidade e Mapa do Braço',
    chapters: [
      {
        id: 4,
        title: 'Escala Maior e Sistema CAGED',
        status: 'roadmap',
        theory: 'Fórmula T-T-S-T-T-T-S, armaduras de clave, ciclo das quintas e geometria CAGED.',
        practice: 'Pestanas móveis (formas de E e A) e digitação conectada da escala maior pelo braço.'
      },
      {
        id: 5,
        title: 'Campo Harmônico e Funções',
        status: 'roadmap',
        theory: 'Geração dos 7 acordes diatônicos (I–ii–iii–IV–V–vi–vii°), funções Tônica, Subdominante e Dominante.',
        practice: 'Análise de progressões reais, transposição instantânea e uso estratégico do capotraste.'
      },
      {
        id: 6,
        title: 'Mundo Menor e Pentatônicas',
        status: 'roadmap',
        theory: 'Escala menor natural, harmônica e melódica; relativas menores e escala pentatônica.',
        practice: 'Os 5 desenhos da pentatônica, fraseado, hammer-on, pull-off e slide.'
      }
    ]
  },
  {
    part: 'Parte III',
    title: 'Harmonia Expandida',
    chapters: [
      {
        id: 7,
        title: 'Tétrades e Condução de Vozes',
        status: 'roadmap',
        theory: 'Acordes com 7ª (7M, 7, m7, m7♭5), inversões (baixo alternativo) e voice leading.',
        practice: 'Shell voicings econômicos e encadeamento suave sem saltos bruscos no braço.'
      },
      {
        id: 8,
        title: 'Modos Gregos Aplicados',
        status: 'roadmap',
        theory: 'Os 7 modos (Jônio ao Lócrio), notas características (ex: 6M do Dórico, ♯4 do Lídio).',
        practice: 'Improvisação modal sobre pedais (drones) e criação de atmosferas modais.'
      },
      {
        id: 9,
        title: 'Harmonia Cromática e Modulação',
        status: 'roadmap',
        theory: 'Dominantes secundários (V/ii, V/V), empréstimo modal (♭VI, ♭VII, iv) e substituto trítono.',
        practice: 'Rearmonização de progressões pop/rock e modulações diretas e preparadas.'
      }
    ]
  },
  {
    part: 'Parte IV',
    title: 'Arranjo e Complexidade',
    chapters: [
      {
        id: 10,
        title: 'Tensões, Polirritmia e Violão Solo',
        status: 'roadmap',
        theory: 'Tensões (9ª, 11ª, 13ª), compassos compostos/ímpares (6/8, 5/4, 7/8) e leitura em pauta.',
        practice: 'Drop voicings, independência baixo/melodia, levadas brasileiras e chord melody.'
      }
    ]
  }
];

// ============================================================================
// 5. HOOK DE METRÔNOMO DE ALTA PRECISÃO (LOOKAHEAD SCHEDULER)
// ============================================================================

const TIME_SIGNATURES = {
  '4/4': { beats: 4, accents: [2, 0, 0, 0], label: '4/4 (Quaternário)', groupHint: '1 - 2 - 3 - 4' },
  '3/4': { beats: 3, accents: [2, 0, 0], label: '3/4 (Ternário)', groupHint: '1 - 2 - 3' },
  '6/8': { beats: 6, accents: [2, 0, 0, 1, 0, 0], label: '6/8 (Composto)', groupHint: '3 + 3' },
  '5/4': { beats: 5, accents: [2, 0, 0, 1, 0], label: '5/4 (Ímpar)', groupHint: '3 + 2' },
  '7/8': { beats: 7, accents: [2, 0, 1, 0, 1, 0, 0], label: '7/8 (Prog)', groupHint: '2 + 2 + 3' }
};

function useMetronome(initialBpm = 70, initialSig = '4/4') {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(initialBpm);
  const [timeSig, setTimeSig] = useState(initialSig);
  const [currentBeat, setCurrentBeat] = useState(-1);

  const timerRef = useRef(null);
  const nextNoteTimeRef = useRef(0);
  const currentBeatRef = useRef(0);
  const bpmRef = useRef(bpm);
  const timeSigRef = useRef(timeSig);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);

  useEffect(() => {
    timeSigRef.current = timeSig;
    currentBeatRef.current = 0;
  }, [timeSig]);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setCurrentBeat(-1);
  }, []);

  const start = useCallback(() => {
    const ctx = audioEngine.ensureContext();
    currentBeatRef.current = 0;
    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    setIsPlaying(true);

    const scheduleAheadTime = 0.1; // 100ms lookahead
    const lookaheadMs = 25;

    timerRef.current = setInterval(() => {
      const sig = TIME_SIGNATURES[timeSigRef.current];
      const isEighth = timeSigRef.current === '7/8' || timeSigRef.current === '6/8';
      // Em 7/8 ou 6/8 o pulso visual corre em colcheias (metade do tempo de semínima)
      const secondsPerBeat = (60.0 / bpmRef.current) * (isEighth ? 0.5 : 1.0);

      while (nextNoteTimeRef.current < ctx.currentTime + scheduleAheadTime) {
        const beatToPlay = currentBeatRef.current;
        const accentLevel = sig.accents[beatToPlay] ?? 0;
        const playTime = nextNoteTimeRef.current;

        audioEngine.playClick(accentLevel, playTime);

        // Sincroniza UI com o momento exato do clique
        const delayMs = Math.max(0, (playTime - ctx.currentTime) * 1000);
        setTimeout(() => {
          setCurrentBeat(beatToPlay);
        }, delayMs);

        nextNoteTimeRef.current += secondsPerBeat;
        currentBeatRef.current = (beatToPlay + 1) % sig.beats;
      }
    }, lookaheadMs);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) stop();
    else start();
  }, [isPlaying, start, stop]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return { isPlaying, bpm, setBpm, timeSig, setTimeSig, currentBeat, toggle, stop };
}

// ============================================================================
// 6. COMPONENTES REUTILIZÁVEIS (TERMO HOVER, APROFUNDAMENTO, METRÔNOMO)
// ============================================================================

function Term({ id, children, dark }) {
  const [open, setOpen] = useState(false);
  const entry = GLOSSARY[id];
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!entry) return <span>{children}</span>;

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline font-medium border-b border-dotted transition-colors cursor-help ${
          dark
            ? 'text-amber-400 border-amber-400/70 hover:bg-amber-500/10'
            : 'text-amber-800 border-amber-700/70 hover:bg-amber-100/70'
        } rounded-sm px-0.5`}
      >
        {children || entry.term}
      </button>

      {open && (
        <span
          className={`absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 sm:w-80 p-4 rounded-xl shadow-xl border text-left block ${
            dark
              ? 'bg-[#221F1B] border-[#3A342E] text-stone-100'
              : 'bg-white border-stone-200 text-stone-800'
          }`}
        >
          <span className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-serif font-bold text-base">{entry.term}</span>
            <span
              className={`font-mono text-xs px-2 py-0.5 rounded-md font-semibold ${
                dark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-900'
              }`}
            >
              {entry.symbol}
            </span>
          </span>
          <span className={`block text-xs leading-relaxed mb-3 ${dark ? 'text-stone-300' : 'text-stone-600'}`}>
            {entry.definition}
          </span>
          <span className="flex items-center justify-between pt-2 border-t border-stone-200/20">
            <span className={`text-[11px] font-medium ${dark ? 'text-emerald-400' : 'text-emerald-800'}`}>
              {entry.category}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                entry.playDemo();
              }}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors ${
                dark
                  ? 'bg-amber-600 hover:bg-amber-500 text-white'
                  : 'bg-amber-700 hover:bg-amber-800 text-white'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              Ouvir exemplo
            </button>
          </span>
        </span>
      )}
    </span>
  );
}

function DeepDiveBox({ title, children, dark }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className={`my-6 rounded-xl border transition-colors ${
        dark
          ? 'bg-[#1D1A17] border-[#342E28]'
          : 'bg-[#F4EFE6] border-[#E5DCCD]'
      }`}
    >
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`p-1.5 rounded-lg ${
              dark ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-700/10 text-amber-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <span
              className={`block text-[11px] uppercase tracking-wider font-semibold ${
                dark ? 'text-amber-400' : 'text-amber-800'
              }`}
            >
              Aprofundamento Técnico
            </span>
            <span className="font-serif font-bold text-sm sm:text-base">{title}</span>
          </div>
        </div>
        {expanded ? <ChevronDown className="w-4 h-4 shrink-0 opacity-70" /> : <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />}
      </button>
      {expanded && (
        <div
          className={`px-4 pb-4 pt-1 text-sm leading-relaxed border-t ${
            dark ? 'border-[#342E28] text-stone-300' : 'border-[#E5DCCD] text-stone-700'
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function MetronomeWidget({ defaultBpm = 70, defaultSig = '4/4', title = 'Metrônomo de Estúdio', dark, compact = false }) {
  const { isPlaying, bpm, setBpm, timeSig, setTimeSig, currentBeat, toggle } = useMetronome(defaultBpm, defaultSig);
  const sigConfig = TIME_SIGNATURES[timeSig];

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 ${
        dark ? 'bg-[#1E1B18] border-[#332D27]' : 'bg-white border-stone-200 shadow-sm'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Activity className={`w-4 h-4 ${dark ? 'text-amber-400' : 'text-amber-700'}`} />
          <h4 className="font-serif font-bold text-base">{title}</h4>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {Object.keys(TIME_SIGNATURES).map((sig) => (
            <button
              key={sig}
              type="button"
              onClick={() => setTimeSig(sig)}
              className={`font-mono text-xs px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                timeSig === sig
                  ? dark
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-700 text-white'
                  : dark
                  ? 'bg-[#2A2520] text-stone-300 hover:bg-[#352F29]'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {sig}
            </button>
          ))}
        </div>
      </div>

      {/* Indicadores visuais dos tempos */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 my-4 flex-wrap">
        {sigConfig.accents.map((accent, idx) => {
          const isActive = currentBeat === idx;
          const isGroupStart = accent > 0;
          return (
            <div key={idx} className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-all duration-75 border ${
                  isActive
                    ? accent === 2
                      ? 'bg-amber-600 text-white border-amber-500 scale-110 shadow-md'
                      : accent === 1
                      ? 'bg-emerald-700 text-white border-emerald-600 scale-105'
                      : 'bg-stone-700 text-white border-stone-600 scale-105'
                    : dark
                    ? 'bg-[#26221E] text-stone-400 border-[#3A342E]'
                    : 'bg-stone-100 text-stone-500 border-stone-200'
                }`}
              >
                {idx + 1}
              </div>
              {isGroupStart && (
                <span className={`w-1.5 h-1.5 rounded-full ${accent === 2 ? 'bg-amber-600' : 'bg-emerald-600'}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className={`text-center text-xs font-mono mb-4 ${dark ? 'text-stone-400' : 'text-stone-500'}`}>
        Agrupamento: <strong className={dark ? 'text-stone-200' : 'text-stone-800'}>{sigConfig.groupHint}</strong>
      </div>

      {/* Controles de BPM e Play */}
      <div className={`flex ${compact ? 'flex-col sm:flex-row' : 'flex-col sm:flex-row'} items-center gap-4`}>
        <button
          type="button"
          onClick={toggle}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
            isPlaying
              ? 'bg-red-700 hover:bg-red-800 text-white'
              : dark
              ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
              : 'bg-emerald-800 hover:bg-emerald-900 text-white'
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          {isPlaying ? 'Parar' : 'Iniciar'}
        </button>

        <div className="flex-1 w-full flex items-center gap-3">
          <button
            type="button"
            onClick={() => setBpm((b) => Math.max(40, b - 5))}
            className={`px-2.5 py-1 rounded-lg font-mono text-sm font-bold ${
              dark ? 'bg-[#2A2520] hover:bg-[#352F29]' : 'bg-stone-100 hover:bg-stone-200'
            }`}
          >
            -5
          </button>
          <input
            type="range"
            min="40"
            max="200"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="flex-1 accent-amber-700 cursor-pointer"
          />
          <button
            type="button"
            onClick={() => setBpm((b) => Math.min(200, b + 5))}
            className={`px-2.5 py-1 rounded-lg font-mono text-sm font-bold ${
              dark ? 'bg-[#2A2520] hover:bg-[#352F29]' : 'bg-stone-100 hover:bg-stone-200'
            }`}
          >
            +5
          </button>
          <div className="font-mono text-sm font-bold w-20 text-right">
            {bpm} <span className="text-xs font-normal opacity-60">BPM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. LABORATÓRIO 1 — COMPARADOR DE DISTÂNCIAS (SEMITOM, TOM, OITAVA)
// ============================================================================

function DistanceComparator({ dark }) {
  const [activeId, setActiveId] = useState(null);

  const items = [
    {
      id: 'semitom',
      label: 'Semitom (1 casa)',
      notes: 'E2 → F2',
      ratio: 'Casa 0 → Casa 1 (6ª corda)',
      freqs: [midiToFreq(40), midiToFreq(41)]
    },
    {
      id: 'tom',
      label: 'Tom (2 casas)',
      notes: 'E2 → F♯2',
      ratio: 'Casa 0 → Casa 2 (6ª corda)',
      freqs: [midiToFreq(40), midiToFreq(42)]
    },
    {
      id: 'oitava',
      label: 'Oitava (12 casas)',
      notes: 'E2 → E3',
      ratio: '82.4 Hz → 164.8 Hz (2:1)',
      freqs: [midiToFreq(40), midiToFreq(52)]
    }
  ];

  const handlePlay = (item) => {
    setActiveId(item.id);
    audioEngine.playSequence(item.freqs, 0.48, 1.3);
    setTimeout(() => setActiveId(null), 1100);
  };

  return (
    <div
      className={`my-6 rounded-2xl border p-4 sm:p-5 ${
        dark ? 'bg-[#1E1B18] border-[#332D27]' : 'bg-white border-stone-200 shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs uppercase tracking-wider font-bold ${dark ? 'text-amber-400' : 'text-amber-800'}`}>
          Laboratório 1 • Comparador Auditivo
        </span>
        <span className="text-xs opacity-60">Clique para ouvir</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handlePlay(item)}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              activeId === item.id
                ? dark
                  ? 'bg-amber-600/20 border-amber-500'
                  : 'bg-amber-50 border-amber-600'
                : dark
                ? 'bg-[#26221E] border-[#3A342E] hover:border-amber-500/50'
                : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/50'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-sm">{item.label}</span>
              <Volume2 className={`w-4 h-4 ${activeId === item.id ? 'text-amber-600 animate-pulse' : 'opacity-60'}`} />
            </div>
            <div className="font-mono text-sm font-bold text-amber-700 dark:text-amber-400">{item.notes}</div>
            <div className="text-xs opacity-65 mt-0.5">{item.ratio}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 8. LABORATÓRIO 2 — BRAÇO INTERATIVO DO VIOLÃO + QUIZ INTEGRADO
// ============================================================================

const FRET_PRESETS = {
  free: { label: 'Explorar Livre', root: 0 },
  open: { label: 'Cordas Soltas (E-A-D-G-B-E)', root: 4 },
  naturals: { label: 'Notas Naturais', root: 0 },
  strings65: { label: 'Mapa Cordas 6 e 5', root: 4 },
  cMajor: { label: 'Escala de Dó Maior', root: 0 },
  emChord: {
    label: 'Acorde Em',
    root: 4,
    positions: [
      { s: 6, f: 0 },
      { s: 5, f: 2 },
      { s: 4, f: 2 },
      { s: 3, f: 0 },
      { s: 2, f: 0 },
      { s: 1, f: 0 }
    ]
  },
  cChord: {
    label: 'Acorde C',
    root: 0,
    positions: [
      { s: 5, f: 3 },
      { s: 4, f: 2 },
      { s: 3, f: 0 },
      { s: 2, f: 1 },
      { s: 1, f: 0 }
    ]
  }
};

const QUIZ_CHALLENGES = [
  {
    prompt: 'Encontre a nota Sol (G) na 6ª corda (Mi grave).',
    validate: (s, f, info) => s === 6 && info.pitchClass === 7,
    hint: 'Na 6ª corda: Solta = E, casa 1 = F, casa 2 = F♯, casa 3 = G.'
  },
  {
    prompt: 'Clique na nota Dó (C) na 5ª corda (Lá).',
    validate: (s, f, info) => s === 5 && info.pitchClass === 0,
    hint: 'A 5ª corda solta é Lá (A). Avance 1 tom até Si (casa 2) e 1 semitom até Dó (casa 3).'
  },
  {
    prompt: 'Clique na nota 1 tom acima de Lá (A) na 5ª corda.',
    validate: (s, f, info) => s === 5 && f === 2,
    hint: '1 tom = 2 casas. A partir da 5ª corda solta (casa 0), avance para a casa 2 (Si).'
  },
  {
    prompt: 'Encontre a oitava da 6ª corda solta (E3).',
    validate: (s, f) => s === 6 && f === 12,
    hint: 'Uma oitava acima de qualquer corda solta está sempre na casa 12.'
  },
  {
    prompt: 'Encontre a nota Fá (F) na 6ª corda — apenas 1 semitom acima da corda solta.',
    validate: (s, f) => s === 6 && f === 1,
    hint: 'Entre Mi (E) e Fá (F) existe apenas 1 semitom: 1ª casa da 6ª corda.'
  }
];

function InteractiveFretboard({ dark, quizMode = false }) {
  const [displayMode, setDisplayMode] = useState('notes'); // notes | intervals | hz
  const [useFlats, setUseFlats] = useState(false);
  const [preset, setPreset] = useState('open');
  const [inspected, setInspected] = useState({
    stringNum: 6,
    fret: 0,
    ...getNoteInfo(40, false)
  });
  const [activeFlash, setActiveFlash] = useState(null);

  // Estado do Quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null); // { ok: boolean, message: string }

  const frets = useMemo(() => Array.from({ length: 13 }, (_, i) => i), []);
  const currentQuiz = QUIZ_CHALLENGES[quizIndex];

  const isHighlighted = (stringNum, fret, info) => {
    if (quizMode) return false;
    if (preset === 'free') return false;
    if (preset === 'open') return fret === 0;
    if (preset === 'naturals') return info.isNatural;
    if (preset === 'strings65') return (stringNum === 6 || stringNum === 5) && info.isNatural;
    if (preset === 'cMajor') return [0, 2, 4, 5, 7, 9, 11].includes(info.pitchClass);
    if (preset === 'emChord' || preset === 'cChord') {
      return FRET_PRESETS[preset].positions.some((p) => p.s === stringNum && p.f === fret);
    }
    return false;
  };

  const handleFretClick = (stringObj, fret) => {
    const midi = stringObj.midi + fret;
    const info = getNoteInfo(midi, useFlats);
    audioEngine.playNote(info.freq, 1.7);
    setInspected({ stringNum: stringObj.number, fret, ...info });
    const key = `${stringObj.number}-${fret}`;
    setActiveFlash(key);
    setTimeout(() => setActiveFlash((curr) => (curr === key ? null : curr)), 450);

    if (quizMode) {
      const ok = currentQuiz.validate(stringObj.number, fret, info);
      if (ok) {
        setScore((s) => s + 1);
        setFeedback({
          ok: true,
          message: `Correto! ${info.pt} (${info.fullCipher}) na ${stringObj.number}ª corda, casa ${fret}.`
        });
      } else {
        setFeedback({
          ok: false,
          message: `Você tocou ${info.pt} (${info.fullCipher}). Dica: ${currentQuiz.hint}`
        });
      }
    }
  };

  const handlePlaySelection = () => {
    if (preset === 'emChord' || preset === 'cChord') {
      const positions = [...FRET_PRESETS[preset].positions].sort((a, b) => b.s - a.s);
      const freqs = positions.map((p) => {
        const str = GUITAR_STRINGS.find((g) => g.number === p.s);
        return midiToFreq(str.midi + p.f);
      });
      audioEngine.playChord(freqs, 0.032, 2.2);
    } else if (preset === 'cMajor') {
      const scaleMidis = [48, 50, 52, 53, 55, 57, 59, 60];
      audioEngine.playSequence(scaleMidis.map(midiToFreq), 0.28, 1.1);
    } else {
      // Toca as 6 cordas soltas da 6ª para a 1ª
      const openFreqs = [...GUITAR_STRINGS].reverse().map((s) => midiToFreq(s.midi));
      audioEngine.playChord(openFreqs, 0.09, 2.2);
    }
  };

  const getCellLabel = (info) => {
    if (displayMode === 'hz') return `${Math.round(info.freq)}`;
    if (displayMode === 'intervals') {
      const root = FRET_PRESETS[preset]?.root ?? 0;
      const dist = (info.pitchClass - root + 12) % 12;
      return root === 4 ? INTERVAL_FROM_E[dist] : INTERVAL_FROM_C[dist];
    }
    return info.cipher;
  };

  const fretMarkers = [3, 5, 7, 9, 12];

  return (
    <div
      className={`my-6 rounded-2xl border p-4 sm:p-5 ${
        dark ? 'bg-[#1E1B18] border-[#332D27]' : 'bg-white border-stone-200 shadow-sm'
      }`}
    >
      {/* Cabeçalho / Quiz ou Controles */}
      {quizMode ? (
        <div className="mb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className={`text-xs uppercase tracking-wider font-bold ${dark ? 'text-emerald-400' : 'text-emerald-800'}`}>
              Desafio Prático no Braço ({quizIndex + 1}/{QUIZ_CHALLENGES.length})
            </span>
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-600/15 text-amber-700 dark:text-amber-400">
              Pontuação: {score}
            </span>
          </div>
          <p className="font-serif font-bold text-base sm:text-lg mb-3">{currentQuiz.prompt}</p>
          {feedback && (
            <div
              className={`flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl text-sm mb-2 ${
                feedback.ok
                  ? dark
                    ? 'bg-emerald-950/60 border border-emerald-700/50 text-emerald-200'
                    : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                  : dark
                  ? 'bg-red-950/50 border border-red-800/50 text-red-200'
                  : 'bg-red-50 border border-red-200 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {feedback.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                <span>{feedback.message}</span>
              </div>
              {feedback.ok && (
                <button
                  type="button"
                  onClick={() => {
                    setFeedback(null);
                    setQuizIndex((i) => (i + 1) % QUIZ_CHALLENGES.length);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white"
                >
                  Próximo <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 mb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs uppercase tracking-wider font-bold ${dark ? 'text-amber-400' : 'text-amber-800'}`}>
              Laboratório 2 • Braço Interativo (6 Cordas × 12 Trastes)
            </span>
            <button
              type="button"
              onClick={handlePlaySelection}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                dark
                  ? 'bg-amber-600 hover:bg-amber-500 text-white'
                  : 'bg-amber-700 hover:bg-amber-800 text-white'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              Tocar / Dedilhar Seleção
            </button>
          </div>

          {/* Filtros de destaque */}
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(FRET_PRESETS).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPreset(key)}
                className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                  preset === key
                    ? dark
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-800 text-white'
                    : dark
                    ? 'bg-[#282420] text-stone-300 hover:bg-[#332E28]'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {cfg.label}
              </button>
            ))}
          </div>

          {/* Modos de visualização + Sustenido/Bemol */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="inline-flex rounded-lg p-0.5 border border-stone-300/40">
              {[
                { id: 'notes', label: 'Notas' },
                { id: 'intervals', label: 'Intervalos' },
                { id: 'hz', label: 'Hz' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDisplayMode(m.id)}
                  className={`text-xs px-2.5 py-1 rounded-md font-semibold transition-colors ${
                    displayMode === m.id
                      ? dark
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-800 text-white'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setUseFlats((v) => !v)}
              className={`font-mono text-xs px-2.5 py-1 rounded-lg border font-semibold ${
                dark ? 'border-[#3A342E] bg-[#26221E]' : 'border-stone-200 bg-stone-50'
              }`}
            >
              Notação: {useFlats ? 'Bemóis (♭)' : 'Sustenidos (♯)'}
            </button>
          </div>
        </div>
      )}

      {/* Braço do Violão (Scroll horizontal suave em telas pequenas) */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[680px] select-none">
          {/* Numeração dos trastes */}
          <div className="grid grid-cols-[54px_repeat(12,1fr)] mb-1 text-center font-mono text-[11px] opacity-60">
            <div>Solta</div>
            {frets.slice(1).map((f) => (
              <div key={f} className={fretMarkers.includes(f) ? 'font-bold text-amber-700 dark:text-amber-400' : ''}>
                {f}
              </div>
            ))}
          </div>

          {/* Madeira da escala */}
          <div
            className={`rounded-xl border overflow-hidden ${
              dark ? 'bg-[#241C16] border-[#3F3228]' : 'bg-[#3B2A1E] border-[#2A1D14]'
            }`}
          >
            {GUITAR_STRINGS.map((str) => (
              <div key={str.number} className="grid grid-cols-[54px_repeat(12,1fr)] relative h-10 items-center">
                {/* Linha da corda */}
                <div
                  className="absolute left-[54px] right-0 pointer-events-none"
                  style={{
                    height: `${str.gauge}px`,
                    background: 'linear-gradient(180deg, #E7E0D3 0%, #9E9281 100%)',
                    opacity: 0.85
                  }}
                />

                {frets.map((fret) => {
                  const info = getNoteInfo(str.midi + fret, useFlats);
                  const highlighted = isHighlighted(str.number, fret, info);
                  const isFlashing = activeFlash === `${str.number}-${fret}`;
                  const isRoot =
                    highlighted &&
                    (preset === 'cMajor' || preset === 'cChord'
                      ? info.pitchClass === 0
                      : preset === 'emChord'
                      ? info.pitchClass === 4
                      : false);

                  return (
                    <button
                      key={fret}
                      type="button"
                      onClick={() => handleFretClick(str, fret)}
                      className={`relative h-full flex items-center justify-center group focus:outline-none ${
                        fret === 0
                          ? 'bg-[#1D1510] border-r-4 border-[#EFE8DA]'
                          : 'border-r border-[#8A7B6A]/60 hover:bg-white/5'
                      }`}
                    >
                      {/* Marcador de nota */}
                      <span
                        className={`z-10 w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition-transform ${
                          isFlashing
                            ? 'bg-amber-400 text-stone-950 scale-115 shadow-lg'
                            : highlighted
                            ? isRoot
                              ? 'bg-amber-600 text-white shadow'
                              : 'bg-emerald-700 text-white shadow'
                            : fret === 0
                            ? 'bg-stone-700/80 text-stone-200 group-hover:bg-amber-600 group-hover:text-white'
                            : 'bg-transparent text-transparent group-hover:bg-amber-500/85 group-hover:text-stone-950'
                        }`}
                      >
                        {quizMode ? (isFlashing ? info.cipher : fret === 0 ? str.name[0] : '•') : getCellLabel(info)}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Pontos de marcação do braço */}
          <div className="grid grid-cols-[54px_repeat(12,1fr)] mt-1.5 text-center">
            <div />
            {frets.slice(1).map((f) => (
              <div key={f} className="flex items-center justify-center gap-1">
                {fretMarkers.includes(f) && (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-700/60 dark:bg-amber-400/60" />
                    {f === 12 && <span className="w-1.5 h-1.5 rounded-full bg-amber-700/60 dark:bg-amber-400/60" />}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Barra de Inspeção ao Vivo */}
      {!quizMode && (
        <div
          className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm ${
            dark ? 'border-[#332D27]' : 'border-stone-200'
          }`}
        >
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <span className="opacity-60 mr-1.5">Nota:</span>
              <strong className="font-serif text-base">
                {inspected.pt} <span className="font-mono text-amber-700 dark:text-amber-400">({inspected.fullCipher})</span>
              </strong>
            </div>
            <div>
              <span className="opacity-60 mr-1.5">Posição:</span>
              <strong className="font-mono">
                {inspected.stringNum}ª corda • {inspected.fret === 0 ? 'Solta' : `Casa ${inspected.fret}`}
              </strong>
            </div>
            <div>
              <span className="opacity-60 mr-1.5">Frequência:</span>
              <strong className="font-mono text-emerald-800 dark:text-emerald-400">
                {inspected.freq.toFixed(1)} Hz
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. ABA 1: CAPÍTULO 1 — SOM, BRAÇO E AFINAÇÃO
// ============================================================================

function Chapter1View({ dark, onGoToProg }) {
  return (
    <article className="space-y-6">
      <header className="pb-6 border-b border-stone-300/40">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
          <span>Parte I • Fundamentos e Mecânica</span>
          <span>•</span>
          <span>Capítulo 1</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Som, Braço e Afinação
        </h1>
        <p className={`text-base sm:text-lg leading-relaxed ${dark ? 'text-stone-300' : 'text-stone-600'}`}>
          Antes de decorar desenhos de acordes, precisamos entender o mapa físico que você segura nas mãos.
          O braço do violão não é um labirinto aleatório: é uma grade matemática de frequências organizada para
          caber na anatomia humana.
        </p>
      </header>

      {/* Seção 1.1 */}
      <section className="space-y-4 leading-relaxed text-[15.5px]">
        <h2 className="font-serif text-2xl font-bold pt-2">1.1 Do som físico à grade de 12 notas</h2>
        <p>
          Quando você dedilha uma corda, ela vibra em uma <Term id="frequencia" dark={dark}>frequência</Term> específica,
          medida em Hertz (Hz). Ao pressionar a corda contra um <Term id="traste" dark={dark}>traste</Term>, você encurta
          seu comprimento vibrante e eleva essa frequência. Quando o comprimento cai exatamente pela metade (na 12ª casa),
          a frequência dobra e o ouvido humano percebe a mesma nota em uma <Term id="oitava" dark={dark}>oitava</Term> acima.
        </p>
        <p>
          A música ocidental divide essa oitava em 12 passos iguais chamados <Term id="semitom" dark={dark}>semitons</Term>.
          No violão, essa regra é visualmente imediata: <strong>cada casa equivale a 1 semitom</strong>, e avançar duas casas
          equivale a 1 <Term id="tom" dark={dark}>tom</Term>. Das 12 notas disponíveis, 7 são naturais e recebem nomes em{' '}
          <Term id="cifra" dark={dark}>cifra</Term> (<code className="font-mono font-semibold">C D E F G A B</code>),
          enquanto as outras 5 são alterações (sustenidos <code className="font-mono">♯</code> ou bemóis{' '}
          <code className="font-mono">♭</code>) que dão origem à <Term id="enarmonia" dark={dark}>enarmonia</Term>.
        </p>

        <DistanceComparator dark={dark} />

        <DeepDiveBox title="A Física do Temperamento Igual" dark={dark}>
          <p className="mb-2">
            Para que um instrumento de trastes fixos como o violão possa tocar em qualquer tonalidade sem soar desafinado,
            adotamos o <strong>Temperamento Igual</strong>. A frequência de qualquer nota a <code className="font-mono">n</code>{' '}
            semitons de distância de uma referência <code className="font-mono">f₀</code> segue uma progressão geométrica:
          </p>
          <div className={`font-mono text-center py-2.5 px-3 rounded-lg my-2 font-bold ${dark ? 'bg-[#141210]' : 'bg-white'}`}>
            f(n) = f₀ × 2^(n / 12)
          </div>
          <p>
            Usando o padrão internacional <strong>A4 = 440 Hz</strong>, cada semitom multiplica a frequência anterior por{' '}
            <code className="font-mono">2^(1/12) ≈ 1,05946</code>. É exatamente por essa razão geométrica que os trastes
            ficam progressivamente mais estreitos conforme você se aproxima do corpo do violão.
          </p>
        </DeepDiveBox>
      </section>

      {/* Seção 1.2 */}
      <section className="space-y-4 leading-relaxed text-[15.5px]">
        <h2 className="font-serif text-2xl font-bold pt-2">1.2 A lógica da afinação padrão</h2>
        <p>
          Na <Term id="afinacao-padrao" dark={dark}>afinação padrão</Term> (<code className="font-mono font-semibold">E–A–D–G–B–E</code>),
          as cordas são organizadas da 6ª (mais grave, Mi) até a 1ª (mais aguda, Mi). Entre quase todos os pares vizinhos,
          a distância é um <Term id="intervalo" dark={dark}>intervalo</Term> de <strong>4ª justa</strong> (5 semitons).
          Isso significa que a 5ª casa de uma corda produz a mesma nota da corda imediatamente abaixo solta — com uma única
          exceção crucial entre a 3ª corda (Sol) e a 2ª corda (Si), onde a distância cai para 4 semitons.
        </p>

        <DeepDiveBox title="Por que a corda Si (B) quebra o padrão?" dark={dark}>
          <p className="mb-2">
            Se o violão fosse afinado estritamente em 4ªs justas até o fim (<code className="font-mono">E–A–D–G–C–F</code>),
            as escalas ficariam simétricas, mas montar <Term id="triade" dark={dark}>tríades</Term> e acordes cheios com
            6 cordas seria fisicamente doloroso.
          </p>
          <p>
            Abaixar as duas cordas mais agudas em 1 semitom cria uma <strong>3ª maior</strong> entre Sol e Si e faz com que
            as cordas extremas (6ª e 1ª) sejam ambas <strong>Mi (E)</strong> em duas oitavas de distância — permitindo
            pestanas ergonômicas e ressonância rica em acordes abertos.
          </p>
        </DeepDiveBox>

        <p>
          Explore o braço interativo abaixo. Clique em qualquer casa para ouvir a síntese acústica real, alterne para
          <strong> Mapa Cordas 6 e 5</strong> (essencial para localizar acordes) e compare as frequências em Hz.
        </p>

        <InteractiveFretboard dark={dark} />
      </section>

      {/* Seção 1.3 — Ponte para o Violão Real */}
      <section className="space-y-5 pt-4 border-t border-stone-300/40">
        <div>
          <span className={`text-xs uppercase tracking-wider font-bold ${dark ? 'text-emerald-400' : 'text-emerald-800'}`}>
            Ponte para o Violão Real
          </span>
          <h2 className="font-serif text-2xl font-bold mt-1">Prática Guiada do Capítulo 1</h2>
        </div>

        <div
          className={`p-4 rounded-xl border text-sm leading-relaxed space-y-2 ${
            dark ? 'bg-[#1D1A17] border-[#332D27]' : 'bg-[#F4EFE6] border-[#E5DCCD]'
          }`}
        >
          <p className="font-semibold">Checklist físico antes de tocar:</p>
          <ul className="list-disc pl-5 space-y-1 opacity-90">
            <li><strong>Polegar esquerdo:</strong> apoiado atrás do braço (alinhado ao dedo médio), nunca abraçando o topo como um taco.</li>
            <li><strong>Proximidade ao traste:</strong> posicione a ponta do dedo logo atrás do filete metálico para evitar trastejamento.</li>
            <li><strong>Relaxamento:</strong> pressione apenas o suficiente para a nota soar limpa; tensão excessiva trava a velocidade.</li>
          </ul>
        </div>

        {/* Exercício 1 */}
        <div className="space-y-3">
          <h3 className="font-serif text-xl font-bold">Exercício 1: Independência Cromática (1–2–3–4)</h3>
          <p className="text-sm leading-relaxed opacity-85">
            Toque uma nota por clique do metrônomo em <Term id="compasso" dark={dark}>compasso</Term> 4/4, usando um dedo
            para cada casa (indicador na 1, médio na 2, anelar na 3, mínimo na 4). Mantenha os dedos próximos às cordas
            ao subir da 6ª para a 1ª corda.
          </p>
          <pre
            className={`font-mono text-xs sm:text-sm p-4 rounded-xl overflow-x-auto border ${
              dark ? 'bg-[#141210] border-[#332D27] text-amber-300' : 'bg-stone-900 text-amber-300 border-stone-800'
            }`}
          >
{`e|-----------------------------------------1-2-3-4-|
B|---------------------------------1-2-3-4---------|
G|-------------------------1-2-3-4-----------------|
D|-----------------1-2-3-4-------------------------|
A|---------1-2-3-4---------------------------------|
E|-1-2-3-4-----------------------------------------|
   1 2 3 4 1 2 3 4 1 2 3 4 ... (1 nota por tempo)`}
          </pre>
          <MetronomeWidget defaultBpm={70} defaultSig="4/4" title="Metrônomo do Exercício (70 BPM • 4/4)" dark={dark} compact />
        </div>

        {/* Exercício 2: Mini-Desafio Interativo */}
        <div className="space-y-2 pt-2">
          <h3 className="font-serif text-xl font-bold">Exercício 2: Teste seu Mapa Mental</h3>
          <p className="text-sm opacity-85">
            Localize as notas pedidas diretamente no braço sem os rótulos visíveis. Ouça a altura da nota ao clicar.
          </p>
          <InteractiveFretboard dark={dark} quizMode />
        </div>

        {/* Ponte cruzada para o Dossiê Prog */}
        <div
          className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
            dark ? 'bg-amber-950/20 border-amber-800/40' : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="text-sm">
            <span className="font-bold block">Quer ver como afinação e cordas soltas soam na prática?</span>
            <span className="opacity-80">Explore o Dossiê de Rock Progressivo para ouvir drones e compassos em 7/8.</span>
          </div>
          <button
            type="button"
            onClick={onGoToProg}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 text-white"
          >
            Abrir Dossiê Prog <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </article>
  );
}

// ============================================================================
// 10. ABA 2: DOSSIÊ DE GÊNERO — ROCK PROGRESSIVO
// ============================================================================

const PROG_PROGRESSIONS = {
  modalDrone: {
    title: 'Atmosfera Modal com Cordas Soltas (Drone)',
    subtitle: 'Em9 → D6/9 → Cmaj7 → B7',
    chords: [
      { name: 'Em9', fn: 'i9 (Tônica menor)', desc: 'Cordas 1 e 2 soltas criando brilho aéreo.', midis: [40, 47, 54, 55, 59, 64] },
      { name: 'D6/9', fn: '♭VII (Empréstimo)', desc: 'Abertura lídia/dórica sem perder a ressonância.', midis: [50, 54, 59, 64] },
      { name: 'Cmaj7', fn: '♭VI (Épico)', desc: 'Sétima maior trazendo nostalgia cinematográfica.', midis: [48, 52, 55, 59, 64] },
      { name: 'B7', fn: 'V7 (Dominante)', desc: 'Tensão da menor harmônica puxando de volta a Em.', midis: [47, 51, 57, 59, 66] }
    ]
  },
  borrowedEpic: {
    title: 'Cadência de Empréstimo Modal (Épico)',
    subtitle: 'E → D → C → B7',
    chords: [
      { name: 'E', fn: 'I (Tônica Maior)', desc: 'Base luminosa em Mi Maior.', midis: [40, 47, 52, 56, 59, 64] },
      { name: 'D', fn: '♭VII (Empréstimo)', desc: 'Importado de Mi menor; quebra a previsibilidade.', midis: [50, 57, 62, 66] },
      { name: 'C', fn: '♭VI (Empréstimo)', desc: 'Contraste dramático clássico do prog setentista.', midis: [48, 52, 55, 60, 64] },
      { name: 'B7', fn: 'V7 (Resolução)', desc: 'Fecha o ciclo devolvendo energia para o I.', midis: [47, 51, 57, 59, 66] }
    ]
  }
};

const PROG_REFERENCES = [
  {
    artist: 'Pink Floyd',
    track: 'Breathe / Shine On You Crazy Diamond',
    concept: 'Economia modal (Em9 ↔ A7 Dórico) e espaço entre acordes para valorizar o timbre.'
  },
  {
    artist: 'Yes (Steve Howe)',
    track: 'Mood for a Day / Roundabout',
    concept: 'Arpejos acústicos clássicos, harmônicos naturais na casa 12 e trocas rápidas de métrica.'
  },
  {
    artist: 'Rush (Alex Lifeson)',
    track: 'Closer to the Heart / Xanadu',
    concept: 'Uso magistral de cordas soltas em pedal (drone) com acordes suspensos e add9.'
  },
  {
    artist: 'King Crimson',
    track: 'Frame by Frame / Epitaph',
    concept: 'Polirritmia (7/8 sobre 4/4) e tensão cromática usando empréstimo modal.'
  }
];

function ProgRockDossierView({ dark, onSelectChapter }) {
  const [selectedProg, setSelectedProg] = useState('modalDrone');
  const [activeChordIdx, setActiveChordIdx] = useState(null);
  const [isLooping, setIsLooping] = useState(false);
  const loopTimerRef = useRef(null);

  const prog = PROG_PROGRESSIONS[selectedProg];

  const stopLoop = useCallback(() => {
    if (loopTimerRef.current) {
      clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    setIsLooping(false);
    setActiveChordIdx(null);
  }, []);

  useEffect(() => {
    return () => {
      if (loopTimerRef.current) clearInterval(loopTimerRef.current);
    };
  }, []);

  const playSingleChord = (idx) => {
    const chord = prog.chords[idx];
    setActiveChordIdx(idx);
    audioEngine.playChord(chord.midis.map(midiToFreq), 0.032, 2.0);
  };

  const toggleLoop = () => {
    if (isLooping) {
      stopLoop();
      return;
    }
    setIsLooping(true);
    let step = 0;
    const trigger = () => {
      const idx = step % prog.chords.length;
      setActiveChordIdx(idx);
      audioEngine.playChord(prog.chords[idx].midis.map(midiToFreq), 0.032, 1.8);
      step += 1;
    };
    trigger();
    loopTimerRef.current = setInterval(trigger, 1650);
  };

  return (
    <article className="space-y-6">
      <header className="pb-6 border-b border-stone-300/40">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-700/15 text-amber-800 dark:text-amber-300 font-bold">
            Dossiê de Gênero
          </span>
          {[
            { ch: 1, label: 'Cap. 1 • Afinação' },
            { ch: 2, label: 'Cap. 2 • Ritmo' },
            { ch: 9, label: 'Cap. 9 • Empréstimo Modal' }
          ].map((tag) => (
            <button
              key={tag.ch}
              type="button"
              onClick={() => onSelectChapter(tag.ch)}
              className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-colors ${
                dark
                  ? 'border-[#3A342E] bg-[#24201C] hover:border-amber-500 text-stone-300'
                  : 'border-stone-200 bg-white hover:border-amber-700 text-stone-700'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Rock Progressivo no Violão
        </h1>
        <p className={`text-base sm:text-lg leading-relaxed ${dark ? 'text-stone-300' : 'text-stone-600'}`}>
          O violão acústico sempre foi um pilar do Rock Progressivo — das introduções sinfônicas de Steve Howe aos
          arpejos espaciais de Alex Lifeson. Aqui dissecamos os três pilares teóricos que definem essa sonoridade.
        </p>
      </header>

      {/* DNA Teórico */}
      <section className="space-y-4 leading-relaxed text-[15.5px]">
        <h2 className="font-serif text-2xl font-bold">DNA Teórico do Gênero</h2>
        <p>
          Diferente do rock tradicional preso ao 4/4 estrito, o progressivo explora{' '}
          <Term id="compasso-impar" dark={dark}>compassos ímpares</Term> como <strong>7/8</strong> e <strong>5/4</strong>,
          criando frases que parecem "respirar" fora do eixo previsível. Na harmonia, o gênero abusa do{' '}
          <Term id="emprestimo-modal" dark={dark}>empréstimo modal</Term> — trazendo acordes como <strong>♭VI</strong> e{' '}
          <strong>♭VII</strong> para gerar impacto cinematográfico — e de cordas soltas em{' '}
          <Term id="drone" dark={dark}>pedal (drone)</Term> que mantêm uma nota fixa ecoando enquanto a mão esquerda
          desliza pelo braço.
        </p>
      </section>

      {/* Laboratório 7/8 */}
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Laboratório Prog: Métrica 7/8 (2 + 2 + 3)</h2>
        <p className="text-sm opacity-85">
          Ouça o pulso assimétrico abaixo. Conte mentalmente em grupos curtos e longos: <strong>1-2, 1-2, 1-2-3</strong>.
        </p>
        <MetronomeWidget defaultBpm={116} defaultSig="7/8" title="Sequenciador Assimétrico (7/8)" dark={dark} />
      </section>

      {/* Progressão Modal Tocável */}
      <section
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          dark ? 'bg-[#1E1B18] border-[#332D27]' : 'bg-white border-stone-200 shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className={`text-xs uppercase tracking-wider font-bold ${dark ? 'text-amber-400' : 'text-amber-800'}`}>
              Laboratório Harmônico • Progressão Tocável
            </span>
            <h3 className="font-serif text-xl font-bold mt-0.5">{prog.title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                stopLoop();
                setSelectedProg(selectedProg === 'modalDrone' ? 'borrowedEpic' : 'modalDrone');
              }}
              className={`text-xs font-semibold px-3 py-2 rounded-lg border ${
                dark ? 'border-[#3A342E] bg-[#26221E]' : 'border-stone-200 bg-stone-50'
              }`}
            >
              Trocar Progressão
            </button>
            <button
              type="button"
              onClick={toggleLoop}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg text-white ${
                isLooping ? 'bg-red-700 hover:bg-red-800' : 'bg-emerald-800 hover:bg-emerald-900'
              }`}
            >
              {isLooping ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              {isLooping ? 'Parar Loop' : 'Tocar em Loop'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {prog.chords.map((chord, idx) => {
            const active = activeChordIdx === idx;
            return (
              <button
                key={chord.name}
                type="button"
                onClick={() => playSingleChord(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  active
                    ? dark
                      ? 'bg-amber-600/20 border-amber-500 scale-[1.02]'
                      : 'bg-amber-50 border-amber-600 scale-[1.02] shadow-sm'
                    : dark
                    ? 'bg-[#26221E] border-[#3A342E] hover:border-amber-500/50'
                    : 'bg-[#FAF8F5] border-stone-200 hover:border-amber-600/50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xl font-bold text-amber-700 dark:text-amber-400">{chord.name}</span>
                  <Volume2 className={`w-4 h-4 ${active ? 'text-amber-600' : 'opacity-50'}`} />
                </div>
                <div className="text-xs font-semibold mb-1">{chord.fn}</div>
                <p className="text-xs opacity-70 leading-snug">{chord.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Referências para Ouvir & Analisar */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Headphones className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          <h2 className="font-serif text-2xl font-bold">Referências para Ouvir & Analisar</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROG_REFERENCES.map((ref) => (
            <div
              key={ref.artist}
              className={`p-4 rounded-xl border ${
                dark ? 'bg-[#1E1B18] border-[#332D27]' : 'bg-white border-stone-200'
              }`}
            >
              <div className="font-serif font-bold text-base">{ref.artist}</div>
              <div className="font-mono text-xs text-amber-700 dark:text-amber-400 mb-2">{ref.track}</div>
              <p className="text-xs leading-relaxed opacity-80">{ref.concept}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

// ============================================================================
// 11. ABA 3: DICIONÁRIO TÉCNICO COMPLETO
// ============================================================================

function DictionaryView({ dark }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');

  const categories = ['Todos', 'Fundamentos', 'Braço', 'Harmonia', 'Ritmo'];

  const filtered = useMemo(() => {
    return Object.values(GLOSSARY).filter((item) => {
      const matchCat = category === 'Todos' || item.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.symbol.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <header className="pb-5 border-b border-stone-300/40">
        <h1 className="font-serif text-3xl font-bold mb-2">Dicionário Técnico</h1>
        <p className="text-sm sm:text-base opacity-75">
          Todos os termos técnicos usados ao longo do livro, com símbolo musical, aplicação prática no violão e áudio real.
        </p>
      </header>

      {/* Busca e Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar termo, símbolo ou conceito..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/40 ${
              dark ? 'bg-[#1E1B18] border-[#332D27] text-stone-100' : 'bg-white border-stone-200 text-stone-900'
            }`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`text-xs font-semibold px-3 py-2 rounded-xl transition-colors ${
                category === cat
                  ? 'bg-amber-700 text-white'
                  : dark
                  ? 'bg-[#26221E] text-stone-300 hover:bg-[#332D27]'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Termos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
              dark ? 'bg-[#1E1B18] border-[#332D27]' : 'bg-white border-stone-200 shadow-sm'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold">{item.term}</h3>
                </div>
                <span
                  className={`font-mono text-xs px-2.5 py-1 rounded-lg font-bold ${
                    dark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {item.symbol}
                </span>
              </div>
              <p className="text-sm leading-relaxed opacity-85 mb-3">{item.definition}</p>
              <div
                className={`text-xs p-2.5 rounded-lg ${
                  dark ? 'bg-[#26221E] text-stone-300' : 'bg-[#FAF8F5] text-stone-700'
                }`}
              >
                <strong className="text-amber-700 dark:text-amber-400">No violão: </strong>
                {item.guitarTip}
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={item.playDemo}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Ouvir exemplo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 12. COMPONENTE PRINCIPAL (APP)
// ============================================================================

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeView, setActiveView] = useState('chapter-1'); // chapter-1 | prog | dictionary | metronome
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roadmapModal, setRoadmapModal] = useState(null);

  const handleSelectChapter = (chapterId) => {
    if (chapterId === 1) {
      setActiveView('chapter-1');
      setSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const found = BOOK_PARTS.flatMap((p) => p.chapters).find((c) => c.id === chapterId);
    if (found) setRoadmapModal(found);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        dark ? 'bg-[#141210] text-[#F5F2EB]' : 'bg-[#FAF8F5] text-[#1C1917]'
      }`}
    >
      {/* Topbar Mobile */}
      <header
        className={`lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b backdrop-blur-md ${
          dark ? 'bg-[#141210]/90 border-[#2D2823]' : 'bg-[#FAF8F5]/90 border-stone-200'
        }`}
      >
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-lg hover:bg-stone-500/10"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-serif font-bold text-base">Cordas & Teoria</span>
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          className="p-2 rounded-lg hover:bg-stone-500/10"
          aria-label="Alternar tema"
        >
          {dark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-stone-700" />}
        </button>
      </header>

      <div className="max-w-[1380px] mx-auto flex">
        {/* Overlay Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Editorial */}
        <aside
          className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 shrink-0 border-r overflow-y-auto transition-transform duration-200 flex flex-col ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } ${dark ? 'bg-[#191613] border-[#2D2823]' : 'bg-[#F4F0E8] border-[#E5DDD0]'}`}
        >
          <div className="p-5 border-b border-stone-500/15 flex items-center justify-between">
            <div>
              <div className="font-serif font-bold text-xl tracking-tight">Cordas & Teoria</div>
              <div className="text-[11px] font-mono opacity-65">Guia Interativo • Protótipo</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                className="hidden lg:inline-flex p-2 rounded-lg hover:bg-stone-500/10"
                title={dark ? 'Modo Claro (Papel)' : 'Modo Escuro (Estúdio)'}
              >
                {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 rounded-lg hover:bg-stone-500/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <nav className="p-4 space-y-6 flex-1 text-sm">
            {/* Trilha Principal */}
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-2 mb-2">
                Trilha Principal (Livro)
              </div>
              <div className="space-y-4">
                {BOOK_PARTS.map((group) => (
                  <div key={group.part}>
                    <div className="px-2 text-[11px] font-semibold text-amber-800 dark:text-amber-400 mb-1">
                      {group.part} — {group.title}
                    </div>
                    <ul className="space-y-0.5">
                      {group.chapters.map((ch) => {
                        const isActive = activeView === `chapter-${ch.id}`;
                        return (
                          <li key={ch.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectChapter(ch.id)}
                              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${
                                isActive
                                  ? dark
                                    ? 'bg-amber-600 text-white font-semibold'
                                    : 'bg-amber-700 text-white font-semibold'
                                  : 'hover:bg-stone-500/10'
                              }`}
                            >
                              <span className="truncate">
                                <span className="font-mono text-xs opacity-75 mr-1.5">{ch.id}.</span>
                                {ch.title}
                              </span>
                              {ch.status === 'roadmap' && (
                                <span
                                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                                    dark ? 'bg-stone-800 text-stone-400' : 'bg-stone-200/80 text-stone-600'
                                  }`}
                                >
                                  Roteiro
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Dossiês de Gênero */}
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-2 mb-2">
                Dossiês de Gênero
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveView('prog');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                  activeView === 'prog'
                    ? 'bg-amber-700 text-white font-semibold'
                    : 'hover:bg-stone-500/10'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Rock Progressivo</span>
              </button>
            </div>

            {/* Ferramentas */}
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider opacity-60 font-bold px-2 mb-2">
                Ferramentas
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('dictionary');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                    activeView === 'dictionary'
                      ? 'bg-amber-700 text-white font-semibold'
                      : 'hover:bg-stone-500/10'
                  }`}
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>Dicionário Técnico</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('metronome');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                    activeView === 'metronome'
                      ? 'bg-amber-700 text-white font-semibold'
                      : 'hover:bg-stone-500/10'
                  }`}
                >
                  <Activity className="w-4 h-4 shrink-0" />
                  <span>Metrônomo de Estúdio</span>
                </button>
              </div>
            </div>
          </nav>
        </aside>

        {/* Área Principal de Leitura */}
        <main className="flex-1 min-w-0 px-5 sm:px-10 py-8 sm:py-12">
          <div className="max-w-3xl mx-auto">
            {activeView === 'chapter-1' && (
              <Chapter1View dark={dark} onGoToProg={() => setActiveView('prog')} />
            )}
            {activeView === 'prog' && (
              <ProgRockDossierView dark={dark} onSelectChapter={handleSelectChapter} />
            )}
            {activeView === 'dictionary' && <DictionaryView dark={dark} />}
            {activeView === 'metronome' && (
              <div className="space-y-6">
                <header className="pb-5 border-b border-stone-300/40">
                  <h1 className="font-serif text-3xl font-bold mb-2">Metrônomo de Estúdio</h1>
                  <p className="text-sm sm:text-base opacity-75">
                    Agendador de alta precisão via Web Audio API com suporte a compassos simples, compostos e ímpares.
                  </p>
                </header>
                <MetronomeWidget defaultBpm={90} defaultSig="4/4" title="Metrônomo Principal" dark={dark} />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal de Ementa para Capítulos do Roteiro (2 a 10) */}
      {roadmapModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setRoadmapModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              dark ? 'bg-[#1E1B18] border-[#3A342E] text-stone-100' : 'bg-white border-stone-200 text-stone-900'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold">
                  Capítulo {roadmapModal.id} • Roteiro Previsto
                </span>
                <h3 className="font-serif text-2xl font-bold mt-0.5">{roadmapModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setRoadmapModal(null)}
                className="p-1.5 rounded-lg hover:bg-stone-500/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed my-4">
              <div className={`p-3 rounded-xl ${dark ? 'bg-[#26221E]' : 'bg-[#FAF8F5]'}`}>
                <strong className="block text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                  Foco Teórico
                </strong>
                {roadmapModal.theory}
              </div>
              <div className={`p-3 rounded-xl ${dark ? 'bg-[#26221E]' : 'bg-[#FAF8F5]'}`}>
                <strong className="block text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
                  Foco Prático no Violão
                </strong>
                {roadmapModal.practice}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setRoadmapModal(null)}
              className="w-full py-2.5 rounded-xl font-semibold text-sm bg-amber-700 hover:bg-amber-800 text-white"
            >
              Entendi, voltar ao protótipo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
