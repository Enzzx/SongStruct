# Cordas & Teoria — Visão do Produto e Diretrizes Didáticas

## 1. O que é o projeto
**Cordas & Teoria** é uma aplicação web em formato de **livro interativo** criada para ensinar **teoria musical** e **violão** simultaneamente, do zero absoluto ao nível avançado.

A premissa central é que teoria e instrumento não devem ser estudados em blocos separados: todo conceito teórico apresentado no texto vira imediatamente uma visualização sonora no braço virtual e um exercício físico no violão real.

## 2. Filosofia Editorial e Tom de Voz
A interface e a escrita devem parecer um **livro digital bem editado** (como um manual técnico moderno), e nunca um aplicativo gamificado raso ou uma lista solta de dicas.

* **Texto corrido e denso na medida certa:** parágrafos bem construídos, diretos, sem enrolação ou preenchimento motivacional vazio.
* **Linguagem técnica acessível:** usar nomenclatura real da música (tônica, semitom, trítono, condução de vozes, *shell voicing*, empréstimo modal), nunca infantilizar termos.
* **Aprofundamento sob demanda:** manter o fluxo principal enxuto e objetivo; detalhes mais densos (física das frequências, série harmônica, exceções harmônicas) devem ficar em caixas expansíveis de **"Aprofundamento Técnico"**.
* **Ponte explícita para o instrumento físico:** nas seções práticas, descrever claramente postura, posicionamento de dedos, o que observar no som e como treinar com o metrônomo.

## 3. Pilares da Experiência de Estudo
O conteúdo é organizado em **três camadas interligadas**:

1. **Trilha Principal (Progressiva em Espiral):** 10 capítulos divididos em 4 partes (do básico ao avançado). Ritmo, harmonia e domínio do braço evoluem juntos para que a técnica das mãos acompanhe o entendimento teórico.
2. **Dossiês de Gênero (Laboratórios de Estilo):** seções independentes dedicadas a gêneros musicais específicos (ex: Rock Progressivo, Bossa Nova, Blues, Folk/Pop).
   * **Reuso bidirecional:** exercícios e progressões dos dossiês carregam tags ligando-os aos capítulos da trilha principal (ex: `Cap. 9 • Empréstimo Modal`), aparecendo como "Desafios Aplicados" na trilha. Inversamente, cada dossiê lista seus pré-requisitos teóricos com links diretos para os capítulos.
   * **Direitos autorais e didática:** não transcrever cifras ou tablaturas completas de músicas comerciais. Disserte sobre a engenharia harmônica/rítmica da faixa (progressão, fórmula de compasso, *voicing* típico) indicando artistas e trechos para o aluno ouvir e analisar.
3. **Camada Transversal (Apoio Constante):**
   * **Dicionário Técnico Integrado:** termos técnicos no meio do texto corrido são interativos (destaque sutil sublinhado). Ao passar o mouse (*hover*) ou clicar, abre um *tooltip* com: definição curta, símbolo musical (`♯`, `♭`, `Δ7`, `ø`, `♭5`), fórmula/regra e botão para **ouvir o exemplo sonoro**. Todos os termos também existem em uma página de Dicionário pesquisável e filtrável por área (`Harmonia`, `Ritmo`, `Braço`, `Técnica`).
   * **Laboratórios Embutidos:** o braço interativo, o Raio-X de acordes e o metrônomo aparecem no meio do capítulo **já pré-configurados** para o assunto daquele parágrafo.

## 4. Diretrizes de Interface (UI/UX)
* **Dois temas obrigatórios:**
  * **Modo Papel (Claro):** fundo off-white/creme quente, tipografia serifada para corpo de leitura + sans-serif limpa para controles + monospace para cifras, BPM e fórmulas.
  * **Modo Estúdio (Escuro):** alto contraste confortável para praticar à noite com o violão no colo.
* **Zero poluição visual:** manter coluna de leitura confortável (`max-width: 740px`–`820px` para texto), com componentes interativos podendo expandir ligeiramente para dar respiro ao braço de 6 cordas.
* **Persistência local:** salvar progresso de leitura, checklist de exercícios concluídos e preferência de tema em `localStorage`.
