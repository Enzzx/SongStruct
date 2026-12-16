# Arquitetura de Software e Especificação Técnica

## 1. Stack Recomendada
* **Core:** Vite + React 18+ + TypeScript (strict mode)
* **Estilização:** Tailwind CSS (com variáveis CSS para alternância Modo Papel / Modo Estúdio)
* **Ícones:** `lucide-react`
* **Áudio:** Web Audio API nativa (sem dependência obrigatória de bibliotecas externas pesadas de samples)
* **Roteamento:** React Router (ou estado estruturado com hash/URL limpa para links diretos entre capítulos, dossiês e termos do dicionário)
* **Exportação complementar (fase futura):** geração de Cheat Sheet / Guia de Bolso em PDF (CSS `@media print` otimizado ou gerador dedicado)

## 2. Princípio Arquitetural: Motor Orientado a Dados
A aplicação deve separar completamente o **motor (engine)** do **conteúdo**. Adicionar o Capítulo 7 ou um novo Dossiê de Bossa Nova deve exigir apenas a criação de arquivos em `src/data/`, sem modificar a lógica dos componentes principais.

### Estrutura de Pastas Sugerida
```text
src/
├── audio/
│   ├── AudioEngine.ts         # Singleton do AudioContext, master gain e desbloqueio por gesto do usuário
│   ├── GuitarSynth.ts         # Síntese de corda dedilhada (Karplus-Strong ou oscilador filtrado + ADSR)
│   ├── MetronomeEngine.ts     # Lookahead scheduler de alta precisão (suporte a compassos ímpares)
│   └── musicTheory.ts         # Conversão MIDI <-> Hz, cálculo de notas, intervalos, escalas e afinações
├── components/
│   ├── layout/                # Sidebar, Header, ThemeToggle, ReadingProgress
│   ├── reader/                # Renderizador de blocos de capítulo, TermTooltip (hover), DeepDiveBox
│   ├── labs/
│   │   ├── InteractiveFretboard.tsx   # Braço 6 cordas x 12-15 trastes clicável com filtros
│   │   ├── ChordXRay.tsx              # Diagrama de acorde com funções (T, 3ª, 5ª, 7ª) + strum/arpeggio
│   │   ├── MetronomeWidget.tsx        # Controle de BPM, acentuação e agrupamentos (ex: 7/8 = 2+2+3)
│   │   ├── IntervalComparator.tsx     # Comparador auditivo de semitons/intervalos
│   │   ├── ProgressionPlayer.tsx      # Player de progressões harmônicas em loop
│   │   ├── EarTrainingWidget.tsx      # Treino auditivo configurável por dados ao final de cada capítulo
│   │   └── CircleOfFifthsWidget.tsx   # Ciclo das Quintas interativo em SVG com armaduras e campo harmônico
│   └── dictionary/            # Índice pesquisável e filtros por categoria
├── data/
│   ├── glossary.ts            # Dicionário técnico completo
│   ├── tunings.ts             # Afinações (Standard, Drop D, DADGAD, etc.)
│   ├── chapters/              # cap01.ts, cap02.ts ... cap10.ts
│   └── dossiers/              # progRock.ts, folkPop.ts, bossaNova.ts ...
├── hooks/
│   └── useLocalProgress.ts    # Persistência em localStorage
└── types/
    └── curriculum.ts          # Interfaces TypeScript centrais
```

## 3. Requisitos do Motor de Áudio (`src/audio/`)

### 3.1. Síntese de Violão (`GuitarSynth.ts`)
* Deve soar organicamente próximo a um violão acústico (evitar ondas senoidais puras sem envelope).
* **Abordagem recomendada:** algoritmo **Karplus-Strong** (buffer de ruído filtrado por passa-baixa com linha de atraso proporcional à frequência) ou síntese subtrativa com harmônicos triangulares/dente-de-serra + filtro passa-baixa dinâmico (envelope de brilho no ataque) + decay natural.
* **Suporte a modos de execução:**
  * `playNote(midiNote, duration, velocity)` — nota isolada.
  * `playChord(midiNotes[], mode: 'strum-down' | 'strum-up' | 'arpeggio', spreadMs)` — rasgueio com leve atraso entre cordas (20–35ms) para realismo.
* **Mapeamento de frequência:** `freq = 440 * Math.pow(2, (midi - 69) / 12)`.

### 3.2. Metrônomo de Alta Precisão (`MetronomeEngine.ts`)
* **Proibido usar `setInterval` direto para disparar som** (causa jitter perceptível).
* Implementar o padrão **Lookahead Scheduler** de Chris Wilson: um timer JS leve (`25ms`) agenda os cliques no futuro usando `audioContext.currentTime` com janela de `100ms`.
* **Suporte obrigatório a compassos compostos e ímpares:**
  * Receber fórmula (`numerator`, `denominator`) e padrão de acentuação explícito (`accents: number[]`), ex.:
    * `4/4` → `[2, 0, 1, 0]` (2 = forte, 1 = médio, 0 = fraco)
    * `7/8 (2+2+3)` → `[2, 0, 1, 0, 1, 0, 0]`
    * `5/4 (3+2)` → `[2, 0, 0, 1, 0]`
* Emitir callback sincronizado para animação visual dos pulsos na UI.

## 4. Schemas de Dados Principais (`src/types/curriculum.ts`)

```ts
export type TheoryCategory = 'harmonia' | 'ritmo' | 'braco' | 'tecnica' | 'acustica';

export interface GlossaryTerm {
  id: string;                 // ex: "tritono", "semitom", "shell-voicing"
  term: string;               // Nome exibido
  symbol?: string;            // ex: "♭5 / ♯4", "Δ7", "ø"
  category: TheoryCategory;
  shortDefinition: string;    // Texto curto para o tooltip em hover
  fullExplanation: string;    // Texto completo para a página do Dicionário
  formula?: string;           // ex: "1 - 3 - 5 - 7" ou "6 semitons"
  audioExample?: {
    type: 'note' | 'interval' | 'chord' | 'scale';
    midiNotes: number[];
    label: string;
  };
  relatedChapterId?: string;
}

export interface FretboardPreset {
  tuningId: string;           // default: 'standard' (E2 A2 D3 G3 B3 E4)
  frets?: number;             // default: 12
  highlightNotes?: string[];  // ex: ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  rootNote?: string;          // Destaque visual para a tônica
  showIntervals?: boolean;    // Exibir grau/intervalo em vez do nome da nota
  lockedPositions?: Array<{ string: number; fret: number; finger?: string; role?: string }>;
}

export interface CrossReferenceExercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  linkedChapterIds: string[]; // Permite reutilizar este exercício dentro dos capítulos
  sourceDossierId?: string;   // Se veio de um Dossiê de Gênero
  bpmRange: [number, number];
  timeSignature: { numerator: number; denominator: number; accents: number[]; label?: string };
  tabSnippet?: string[];      // Representação compacta de 6 linhas (e B G D A E)
  practiceChecklist: string[];
}

export type EarTrainingMode = 'interval' | 'chord-quality' | 'scale-mode' | 'open-string';

export interface EarTrainingPoolItem {
  id: string;
  label: string;
  shortTag?: string;
  semitoneOffsets?: number[];
  midiNotes?: number[];
  explanation: string;
}

export interface EarTrainingPreset {
  id: string;
  title?: string;
  subtitle?: string;
  mode: EarTrainingMode;
  pool: EarTrainingPoolItem[];
  questionsPerRound?: number; // padrão: 5
  allowRootRandomization: boolean;
  rootMidiRange?: [number, number];
  defaultPlayback?: 'separated' | 'together';
}

export interface CircleOfFifthsPreset {
  title?: string;
  initialKeyId?: string;
  showMinorRing?: boolean;
  showHarmonicField?: boolean;
}

export interface ChapterBlock {
  type:
    | 'prose'
    | 'deep-dive'
    | 'fretboard'
    | 'chord-xray'
    | 'metronome'
    | 'progression'
    | 'interval-comparator'
    | 'ear-training'
    | 'circle-of-fifths'
    | 'exercise'
    | 'linked-dossier-challenge';
  content?: string;           // Suporta sintaxe de marcação de termo: {{term:semitom|semitom}}
  title?: string;
  preset?: unknown;
  exerciseId?: string;
}

export interface Chapter {
  id: string;                 // ex: "cap-01"
  number: number;
  part: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  estimatedStudyDays: string; // ex: "5 a 7 dias"
  categories: TheoryCategory[];
  blocks: ChapterBlock[];
}

export interface GenreDossier {
  id: string;                 // ex: "rock-progressivo"
  name: string;
  tagline: string;
  prerequisiteChapterIds: string[];
  theoreticalDNA: Array<{ title: string; summary: string; linkedChapterId: string }>;
  idiomaticTechniques: Array<{ name: string; description: string }>;
  progressions: Array<{
    id: string;
    name: string;
    chords: Array<{ label: string; midiNotes: number[]; beats: number }>;
    bpm: number;
    timeSignature: { numerator: number; denominator: number; accents: number[] };
    analysis: string;
  }>;
  listeningReferences: Array<{
    artist: string;
    track: string;
    focus: string;            // O que ouvir e analisar (sem violar direitos autorais)
  }>;
  exercises: CrossReferenceExercise[];
}
```

## 5. Sintaxe de Termos no Texto Corrido
No campo `content` dos blocos de texto, usar um parser leve para transformar marcações como `{{term:semitom}}` ou `{{term:tritono|trítono}}` automaticamente no componente `<TermTooltip termId="..."/>`, garantindo fonte única de verdade no `glossary.ts`.
