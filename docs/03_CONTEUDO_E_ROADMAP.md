# Ementa Completa, Modelo de Dossiês e Roadmap de Construção

## 1. Trilha Principal (4 Partes, 10 Capítulos)

> **Regra Pedagógica Transversal:** todo capítulo da Trilha Principal termina com um bloco fixo de **Treino Auditivo** (`EarTrainingWidget`), contextualizado ao assunto do capítulo (ex.: Cap. 1 = Semitom vs. Tom e 4ªJ vs. 3ªM da afinação; Cap. 3 = Intervalos e Tríades Maior/Menor; Cap. 5 = Funções Harmônicas; Cap. 8 = Cor dos Modos), para treinar o ouvido junto ao domínio mecânico e teórico.

### Parte I — Fundamentos e Mecânica
* **Cap. 1 — Som, Braço e Afinação:** notas naturais, acidentes (`♯`/`♭`), tom e semitom, leitura de cifras, afinação padrão (`E-A-D-G-B-E`), postura, digitação `1-2-3-4` e mapa das cordas 6 e 5.
  * *Labs:* Comparador de distâncias, Braço Interativo, Metrônomo `4/4`, Mini-quiz de localização de notas e **Treino Auditivo** (Semitom vs. Tom e 4ª Justa vs. 3ª Maior).
* **Cap. 2 — Ritmo, Pulso e Compassos:** pulso, tempo, compassos `4/4` e `3/4`, figuras rítmicas (semibreve a colcheia), pausas, síncope básica, levadas essenciais, abafamento e dedilhado `P-I-M-A`.
  * *Labs:* Laboratório de Ritmo com metrônomo visual, padrões de setas/dedilhado e **Treino Auditivo** (subdivisões e células rítmicas).
* **Cap. 3 — Intervalos e Formação de Tríades:** classificação de intervalos (justos, maiores, menores, aumentados/diminutos), construção de tríades (`1-3-5`, `1-♭3-5`, `1-♭3-♭5`), os 8 acordes abertos fundamentais e trocas com dedo pivô.
  * *Labs:* Raio-X de Acordes mostrando função de cada dedo, comparador auditivo maior/menor e **Treino Auditivo** (intervalos e tríades Maior/Menor/Diminuta).

### Parte II — Tonalidade e Mapa do Braço
* **Cap. 4 — Escala Maior, Armaduras de Clave e o Sistema CAGED:** fórmula `T-T-S-T-T-T-S`, **Armaduras de Clave (Key Signatures)** com ordem de sustenidos e bemóis, **Ciclo das Quintas Interativo** (visão inicial das 12 tonalidades), lógica de transposição pelo braço, pestanas móveis (formatos de `E` e `A`) e os 5 desenhos CAGED.
  * *Labs:* Braço com filtro de escala maior e sobreposição dos blocos CAGED, **Ciclo das Quintas Interativo** e **Treino Auditivo** (reconhecimento da escala maior vs. alterações).
* **Cap. 5 — Campo Harmônico, Ciclo das Quintas e Funções:** empilhamento de terças, graus `I - ii - iii - IV - V - vi - vii°`, **Armaduras de Clave** conectadas aos graus vizinhos (`IV` e `V`) e relativas menores (`vi`) no **Ciclo das Quintas Interativo**, funções Tônica/Subdominante/Dominante, progressões clássicas (`I-V-vi-IV`, `ii-V-I`), transposição e uso inteligente do capotraste.
  * *Labs:* Player de progressões com destaque funcional, **Ciclo das Quintas Interativo** sincronizado ao campo harmônico, simulador de transposição/capotraste e **Treino Auditivo** (Funções Harmônicas).
* **Cap. 6 — O Mundo Menor e Escalas Pentatônicas:** relativa menor, menor natural vs. harmônica vs. melódica, pentatônica maior e menor, *blue note*, técnicas de expressão (*hammer-on*, *pull-off*, *slide*, *bend*).
  * *Labs:* Braço comparando pentatônica e escala completa, gerador de base para fraseado e **Treino Auditivo** (Menor Natural vs. Harmônica vs. Melódica).

### Parte III — Harmonia Expandida
* **Cap. 7 — Tétrades e Condução de Vozes:** acordes com sétima (`7M`, `7`, `m7`, `m7♭5`, `dim7`), inversões (`C/E`, `G/B`), baixo pedal, *shell voicings* e encadeamento econômico sem saltos no braço (com **Treino Auditivo** de qualidades de tétrades).
* **Cap. 8 — Modos Gregos na Prática:** Jônio, Dórico, Frígio, Lídio, Mixolídio, Eólio e Lócrio; notas características (ex: `#4` no Lídio, `♮6` no Dórico) e aplicação sobre acordes estáticos ou progressões modais (com **Treino Auditivo** da cor dos modos).
* **Cap. 9 — Harmonia Cromática e Modulação:** dominantes secundários (`V/ii`, `V/V`, `V/vi`), empréstimo modal (`♭VI`, `♭VII`, `iv`), substituto trítono (`SubV7`), cadências de engano e modulação direta/por acorde pivô (com **Treino Auditivo** de acordes emprestados).

### Parte IV — Arranjo e Complexidade
* **Cap. 10 — Tensões, Polirritmia e Violão Solo:** extensões (`9`, `11`, `13`) e acordes alterados, *drop voicings*, compassos compostos e ímpares (`6/8`, `12/8`, `5/4`, `7/8`), leitura básica em pauta (clave de Sol) em paralelo à tablatura e fundamentos de *chord melody* (com **Treino Auditivo** de tensões e métricas ímpares).

---

## 2. Dossiês de Gênero (Piloto + Expansões Futuras)

### Piloto Inicial: Rock Progressivo (`src/data/dossiers/progRock.ts`)
* **Pré-requisitos sugeridos:** Cap. 2, Cap. 5, Cap. 8, Cap. 9 e Cap. 10.
* **DNA Teórico:** compassos ímpares (`7/8` em `2+2+3`, `5/4` em `3+2`), empréstimo modal (`♭VI`, `♭VII`, `iv`), acordes abertos com cordas soltas em pedal (*drone*, `add9`, `sus2`), modulações inesperadas.
* **Técnicas Idiomáticas:** arpejos assimétricos, harmônicos naturais (trastes 5, 7 e 12), contraste extremo de dinâmica, afinações alternativas (`Drop D`, `DADGAD`).
* **Progressões Interativas:**
  1. Cadência Dórica/Modal: `Em9 → D6/9 → Cmaj7 → B7`
  2. Empréstimo Modal Clássico: `E → D → C → B7` (com cordas 1 e 2 soltas ressoando)
* **Referências para Análise:** Pink Floyd (economia modal e `Em9`/`A7`), Yes / Steve Howe (arpejos acústicos), Rush / Alex Lifeson (acordes suspensos com cordas soltas), King Crimson (métricas quebradas e dissonância).
* **Exercícios Cruzados:** riff arpejado em `7/8` (linkado ao Cap. 10) e troca modal com cordas soltas (linkado ao Cap. 9).

### Próximos Dossiês Planejados (mesmo schema)
1. **Folk & Pop Acústico** (ponte imediata para os Caps. 1–5: batidas, capotraste, acordes abertos com baixo caminhante).
2. **Blues Acústico** (estrutura de 12 compassos, dominantes, *turnarounds*, pentatônica + *blue note*).
3. **Bossa Nova & MPB** (tétrades, tensões `9`/`13`, baixos alternados no polegar, batida sincopada).

---

## 3. Roadmap de Desenvolvimento no CLI

* **Fase 1 — Fundação e Motor de Áudio:**
  * Inicializar Vite + React + TypeScript + Tailwind.
  * Implementar `AudioEngine`, `GuitarSynth`, `MetronomeEngine` (com lookahead) e `musicTheory.ts`.
  * Criar layout editorial (Sidebar, Modo Papel/Estúdio, parser `{{term:...}}` e `TermTooltip`).
* **Fase 2 — Componentes Interativos Principais:**
  * `InteractiveFretboard`, `ChordXRay`, `MetronomeWidget`, `IntervalComparator`, `ProgressionPlayer`, `EarTrainingWidget`, `CircleOfFifthsWidget`.
  * Página de Dicionário Técnico com busca, filtros por categoria e áudio.
* **Fase 3 — Conteúdo Piloto Completo:**
  * Popular `glossary.ts` (base inicial com 25–35 termos essenciais).
  * Escrever **Capítulo 1** completo (incluindo bloco final de Treino Auditivo) e **Dossiê de Rock Progressivo** completo, validando o cruzamento de exercícios e links, além de disponibilizar o **Ciclo das Quintas Interativo** nos laboratórios.
* **Fase 4 — Expansão Modular:**
  * Implementar Capítulos 2 a 10 progressivamente.
  * Adicionar novos Dossiês de Gênero (Folk/Pop, Blues, Bossa Nova).
  * Criar módulo de exportação de **Guia de Bolso (PDF / versão para impressão)** com diagramas e rotina de estudos.
