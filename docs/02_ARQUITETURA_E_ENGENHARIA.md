# Arquitetura de Software e Especificação Técnica

## 1. Stack Recomendada
* **Core:** Vite + React 18/19 + TypeScript (`strict: true`)
* **Estilização:** Tailwind CSS v4 (com variáveis CSS para alternância Modo Papel / Modo Estúdio)
* **Ícones:** `lucide-react`
* **Áudio:** Web Audio API nativa (Karplus-Strong + Lookahead Scheduler)
* **Roteamento:** estado sincronizado com hash (`#/vol-01-core`, `#/dossie/...`, `#/dicionario/...`, `#/ferramentas/...`)

## 2. Princípio Arquitetural: Motor Orientado a Dados
A aplicação separa completamente o **motor (engine)** do **conteúdo**. Os livros são organizados em **Volumes** (`src/data/volumes/vol01.ts`..`vol10.ts`), cada um reunindo 1 capítulo essencial (`kind: 'core'`) e 0 ou mais capítulos de aprofundamento técnico (`kind: 'deep-dive'`).

### Estrutura de Pastas
```text
src/
├── audio/
│   ├── AudioEngine.ts             # Singleton do AudioContext, master gain e compressor
│   ├── GuitarSynth.ts             # Síntese Karplus-Strong com atraso fracionário + filtro acústico
│   ├── MetronomeEngine.ts         # Lookahead scheduler de alta precisão (4/4, 3/4, 6/8, 12/8, 5/4, 7/8)
│   ├── ProgressionScheduler.ts    # Agendador lookahead para loop de progressões harmônicas
│   └── musicTheory.ts             # Conversão MIDI <-> Hz, intervalos, escalas e fórmulas de compasso
├── components/
│   ├── layout/                    # Sidebar (Trilha Essencial / Biblioteca Completa), MobileHeader, ReadingProgress
│   ├── reader/                    # ChapterRenderer, RichText, TermTooltip, DeepDiveBox, ExerciseCard
│   ├── labs/
│   │   ├── InteractiveFretboard.tsx   # Braço 6 cordas x 12-15 trastes clicável com afinações e quiz
│   │   ├── ChordXRay.tsx              # Diagrama SVG de acorde com funções (T, 3ª, 5ª, 7ª) + strum/arpeggio
│   │   ├── MetronomeWidget.tsx        # Controle de BPM, tap tempo e agrupamentos ímpares/compostos
│   │   ├── IntervalComparator.tsx     # Comparador auditivo melódico/harmônico
│   │   ├── ProgressionPlayer.tsx      # Player de progressões harmônicas em loop
│   │   ├── EarTrainingWidget.tsx      # Treino auditivo configurável por dados ao final de cada capítulo
│   │   └── CircleOfFifthsWidget.tsx   # Ciclo das Quintas interativo em SVG com armaduras e campo harmônico
│   ├── dossiers/                  # DossiersIndexPage, DossierRenderer (mini-monografias interativas)
│   └── dictionary/                # DictionaryPage (índice pesquisável e filtros por categoria)
├── data/
│   ├── glossary.ts                # Dicionário técnico completo
│   ├── tunings.ts                 # Afinações (Standard, Drop D, DADGAD, Open D, Open G)
│   ├── circleOfFifths.ts          # 12 tonalidades, armaduras e campo harmônico diatônico
│   ├── volumes/                   # vol01.ts .. vol10.ts + index.ts
│   └── dossiers/                  # index.ts, folkPop.ts, bluesAcoustico.ts, rockClassicoAlt.ts, bossaNovaMpb.ts, progRock.ts
├── hooks/
│   ├── useHashRoute.ts            # Navegação por hash com fallback para IDs legados
│   ├── useLocalProgress.ts        # Persistência separada (core vs deep-dive, checklists, ear training, tema)
│   └── useMetronome.ts            # Wrapper React do MetronomeEngine
└── types/
    └── curriculum.ts              # Interfaces TypeScript centrais
```

## 3. Navegação e Progresso na Sidebar
* **Alternador de Trilha (`sidebarTrackMode`):**
  * `essential` (**Trilha Essencial**): exibe apenas os capítulos `core` (`1.1` a `10.1`).
  * `complete` (**Biblioteca Completa**): exibe todos os Volumes expandidos com seus respectivos capítulos `core` e `deep-dive` (identificados por badge `Essencial` vs `Aprof.`).
* **Progresso Independente (`useLocalProgress`):**
  * A barra de progresso principal mede a conclusão dos **10 Capítulos Essenciais (`core`)** e dos treinos auditivos da trilha essencial.
  * Os capítulos `deep-dive` possuem contador separado de **Aprofundamentos Concluídos**.

## 4. Schemas de Dados Principais (`src/types/curriculum.ts`)

```ts
export type TheoryCategory = 'acustica' | 'braco' | 'harmonia' | 'ritmo' | 'tecnica';
export type ChapterKind = 'core' | 'deep-dive';

export interface WhenToUseItem {
  context: string;
  example: string;
}

export interface VolumeChapter {
  id: string;                 // ex: "vol-01-core", "vol-01-acustica"
  volumeId: string;           // ex: "vol-01"
  code: string;               // ex: "1.1", "1.2", "1.3"
  kind: ChapterKind;
  title: string;
  subtitle: string;
  estimatedStudyDays: string;
  categories: TheoryCategory[];
  whyItMatters: string;       // O Problema Musical (Por que aprender isso?)
  whenToUse: WhenToUseItem[]; // Onde e quando usar na música real
  blocks: ChapterBlock[];
}

export interface Volume {
  id: string;                 // ex: "vol-01"
  number: number;             // 1 a 10
  part: 1 | 2 | 3 | 4;
  partTitle: string;
  title: string;
  subtitle: string;
  chapters: VolumeChapter[];  // Sempre 1 'core' primeiro + 0 ou mais 'deep-dive'
}

export type ChapterBlock =
  | { type: 'prose'; heading?: string; paragraphs: string[] }
  | { type: 'callout'; label?: string; title: string; items: string[] }
  | { type: 'practical-context'; label?: string; title: string; items: WhenToUseItem[] }
  | { type: 'deep-dive'; title: string; paragraphs: string[]; formula?: string }
  | { type: 'interval-comparator'; title?: string; items: IntervalComparatorItem[] }
  | { type: 'fretboard'; preset: FretboardPreset }
  | { type: 'chord-xray'; title?: string; chords: ChordDiagramData[] }
  | { type: 'metronome'; title?: string; defaultBpm: number; timeSignature: TimeSignatureConfig; compact?: boolean }
  | { type: 'progression'; title?: string; progressions: ProgressionData[] }
  | { type: 'ear-training'; preset: EarTrainingPreset }
  | { type: 'circle-of-fifths'; preset?: CircleOfFifthsPreset }
  | { type: 'exercise'; exerciseId: string; exercise?: CrossReferenceExercise }
  | { type: 'linked-dossier-challenge'; dossierId: string; title: string; description: string; ctaLabel: string };
```

export interface DossierKeyTrack {
  title: string;
  year: number;
  whatToListenFor: string;
}

export interface DossierPioneer {
  artist: string;
  period: string;
  roleInGenre: string;
  theoreticalImpact: string;
  keyTracks: DossierKeyTrack[];
}

export interface DossierInteractiveConcept {
  label: string;
  midiChords: Array<{ label: string; midiNotes: number[] }>;
  bpm: number;
}

export interface DossierTrackBreakdown {
  artist: string;
  track: string;
  year: number;
  keyAndMeter: string;
  whyItMatters: string;
  musicalAnatomy: string[];
  interactiveConcept?: DossierInteractiveConcept;
}

export interface GenreDossier {
  id: string;
  name: string;
  tagline: string;
  era: string;
  difficultyRange: string;
  overview: string;
  prerequisiteChapterIds: string[];
  theoreticalDNA: Array<{ title: string; summary: string; linkedChapterId: string }>;
  pioneersAndInfluences: DossierPioneer[];
  signatureFretboardLab: {
    title: string;
    description: string;
    preset: FretboardPreset;
  };
  progressions: Array<ProgressionData & { romanNumerals: string; grooveNote: string }>;
  featuredTimeSignature?: {
    title: string;
    description: string;
    defaultBpm: number;
    timeSignature: TimeSignatureConfig;
  };
  chordsToInspect?: ChordDiagramData[];
  trackBreakdowns: DossierTrackBreakdown[];
  idiomaticTechniques: Array<{ name: string; description: string; linkedChapterId?: string }>;
  exercises: CrossReferenceExercise[];
}
No campo `paragraphs` e descrições, o parser [termParser.ts](file:///home/ghostshell/Área%20de%20trabalho/songStruct/src/utils/termParser.ts) transforma marcações `{{term:id}}` e `{{term:id|rótulo}}` em `<TermTooltip />`, garantindo integridade referencial com `glossary.ts`.
