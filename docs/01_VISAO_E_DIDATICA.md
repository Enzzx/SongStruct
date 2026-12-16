# Cordas & Teoria — Visão do Produto e Diretrizes Didáticas

## 1. O que é o projeto
**Cordas & Teoria** é uma aplicação web em formato de **livro interativo** criada para ensinar **teoria musical** e **violão** simultaneamente, do zero absoluto ao nível avançado.

A premissa central é que teoria e instrumento não devem ser estudados em blocos separados: todo conceito teórico apresentado no texto vira imediatamente uma visualização sonora no braço virtual e um exercício físico no violão real.

## 2. Arquitetura Pedagógica: Volumes → Capítulos (`core` vs `deep-dive`)
O livro é organizado em **4 Partes** e **10 Volumes temáticos**. Cada Volume contém:
* **1 Capítulo Essencial (`kind: 'core'`, código `X.1`):** traz os conceitos indispensáveis para o aluno tocar, compreender e avançar sem gargalos.
* **0 ou mais Capítulos de Aprofundamento Técnico (`kind: 'deep-dive'`, códigos `X.2`, `X.3`, `X.4`):** exploram acústica aplicada, física da consonância, geometria avançada de inversões, modos derivados, escalas simétricas, harmonia não-tercial, polirritmia e contraponto/chord melody.

Na barra lateral, o leitor alterna livremente entre a **Trilha Essencial** (apenas capítulos `core`) e a **Biblioteca Completa** (expande todos os aprofundamentos), com barras de progresso independentes para não travar quem deseja fluidez na primeira leitura.

## 3. Filosofia Editorial e Padrão Obrigatório em 3 Tempos
A interface e a escrita devem parecer um **livro digital bem editado** (como um manual técnico moderno), e nunca um aplicativo gamificado raso ou uma lista solta de dicas.

Todo capítulo e todo conceito principal deve obedecer ao **padrão editorial de 3 tempos**:
1. **O Problema Musical (Por que aprender isso?):** antes da regra teórica, explicitar o problema real que o violonista resolve (ex: por que 5 moldes CAGED evitam decorar centenas de acordes; por que inversões criam baixos melódicos sem saltos no braço; por que `♭VI` e `♭VII` trazem peso épico).
2. **A Mecânica (Teoria + Laboratório):** texto corrido direto, preciso e técnico (sem infantilização de termos como tônica, semitom, trítono, condução de vozes, *shell voicing* ou empréstimo modal), enriquecido por termos clicáveis (`{{term:...}}`) e laboratórios interativos logo abaixo.
3. **Aplicação Real (Quando e onde usar):** situações concretas, sonoridades e gêneros onde o conceito é aplicado na música real (`whenToUse` no cabeçalho editorial e blocos `practical-context` ao longo da leitura).

## 4. Pilares da Experiência de Estudo
O conteúdo é organizado em **três camadas interligadas**:

1. **Trilha Principal (Volumes 1 a 10):** evolução em espiral onde ritmo, harmonia e domínio do braço crescem juntos. Todo capítulo essencial termina com um bloco de **Treino Auditivo** contextualizado ao tema do volume.
2. **Dossiês de Gênero (Ensaios Narrativos Interativos):** ensaios sequenciais (`blocks[]`) dedicados a gêneros musicais específicos (Folk/Pop, Blues Acústico, Rock Clássico/Alternativo, Bossa Nova/MPB e Rock Progressivo). Cada dossiê narra a história aplicada, o problema estético que o gênero rompeu, as viradas de linguagem de artistas-chave, quadros de contraste direto com gêneros vizinhos e laboratórios interativos intercalados logo abaixo dos parágrafos correspondentes — sempre com referências bidirecionais aos Volumes e sem violação de direitos autorais.
3. **Camada Transversal (Apoio Constante):**
   * **Dicionário Técnico Integrado:** termos técnicos no meio do texto corrido abrem *tooltips* com definição curta, símbolo musical, fórmula e exemplo sonoro real, além da página pesquisável do Dicionário.
   * **Laboratórios Embutidos:** braço interativo, Raio-X de acordes, Ciclo das Quintas, comparador de intervalos, player de progressões, treino auditivo e metrônomo aparecem no meio do capítulo já pré-configurados para o parágrafo.

## 5. Diretrizes de Interface (UI/UX)
* **Dois temas obrigatórios:**
  * **Modo Papel (Claro):** fundo off-white/creme quente (`#FAF8F5`), tipografia serifada para corpo de leitura + sans-serif limpa para controles + monospace para cifras, BPM e fórmulas.
  * **Modo Estúdio (Escuro):** alto contraste confortável para praticar à noite com o violão no colo (`#141210`).
* **Zero poluição visual:** coluna de leitura confortável (`max-width: 820px`), com laboratórios interativos expansíveis.
* **Persistência local:** progresso separado para Capítulos Essenciais, Aprofundamentos Concluídos, Treinos Auditivos, checklists de exercícios, modo de trilha na sidebar e tema em `localStorage`.
