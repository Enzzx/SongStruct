import type { GuidedSong } from '../../types/curriculum';

export const SONGS_VOL_1_TO_5: GuidedSong[] = [
  {
    id: 'song-vol-01-preludio-cordas-soltas',
    title: 'Prelúdio das Cordas Soltas & Cromatismo',
    composerOrOrigin: 'Estudo Original — Cordas & Teoria',
    isPublicDomain: true,
    volumeNumber: 1,
    chapterId: 'vol-01-core',
    linkedChapterIds: ['vol-01-core', 'vol-01-timbre-afinacoes'],
    difficulty: 'iniciante',
    keySignature: 'Mi menor (1♯)',
    timeSignatureLabel: '4/4',
    bpm: 76,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '50 s (12 compassos)',
    summary:
      'Estudo introdutório pensado para quem acabou de mapear as cordas soltas e a distância de semitom/tom. Combina bordões soltos em Mi e Lá com caminhadas cromáticas simples na mão esquerda.',
    conceptsApplied: [
      'Afinação padrão (E-A-D-G-B-E)',
      'Semitom (1 casa) vs. Tom (2 casas)',
      'Cordas soltas como referência tonal',
      'Independência básica de dedos 1-2-3-4'
    ],
    practiceSteps: [
      'Toque os compassos 1 a 4 apenas observando a afinação das cordas 6, 3, 2 e 1 soltas.',
      'Nos compassos 5 a 8, mantenha os dedos próximos aos trastes ao caminhar casa por casa (semitom).',
      'Nos compassos 9 a 12, ligue o loop a 70% da velocidade e deixe as cordas agudas soando sobre os baixos.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Tema A · Cordas Soltas',
        chordSymbol: 'Em',
        romanNumeral: 'i',
        conceptFocus: 'Afinação padrão e ressonância das cordas soltas',
        coachingNote:
          'Os compassos iniciais usam a 6ª corda solta (Mi grave) como {{term:drone}} enquanto as cordas 3, 2 e 1 desenham a tríade de Mi menor sem exigir pestana. Observe o intervalo de {{term:intervalo|quarta justa}} entre as cordas graves e a {{term:intervalo|terça maior}} entre Sol (3ª) e Si (2ª) na {{term:afinacao-padrao}}.',
        rightHandTip: 'Polegar na 6ª corda, indicador (i) na 3ª, médio (m) na 2ª e anelar (a) na 1ª.'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Seção B · Semitons e Tons no Grave',
        chordSymbol: 'E → G / A → C',
        romanNumeral: 'i → ♭III / iv → ♭VI',
        conceptFocus: 'Distância de 1 casa (semitom) vs. 2 casas (tom)',
        coachingNote:
          'Aqui você caminha na 6ª corda de Mi (solta) para Fá (casa 1 — 1 {{term:semitom}}) e Sol (casa 3 — 1 {{term:tom}} acima de Fá), respondendo nas cordas soltas. Depois repete a mesma geometria na 5ª corda (Lá → Si → Dó), sentindo fisicamente por que E–F e B–C não têm casa intermediária.',
        rightHandTip: 'Alterne dedo 1 (casa 1), dedo 2 (casa 2) e dedo 3 (casa 3) sem levantar demais os dedos.'
      },
      {
        startBar: 9,
        endBar: 12,
        sectionLabel: 'Cadência · Retorno ao Repouso',
        chordSymbol: 'Am → B7 → Em',
        romanNumeral: 'iv → V7 → i',
        conceptFocus: 'Acordes abertos essenciais e resolução em Mi menor',
        coachingNote:
          'O trecho fecha ligando o acorde de Lá menor (corda 5 solta) a uma aproximação cromática na 4ª corda até pousar no acorde cheio de Mi menor no compasso 12. Repare na estabilidade da {{term:oitava}} entre a 6ª corda solta e a 4ª corda na casa 2.',
        rightHandTip: 'No último compasso, faça um rasgueio lento com o polegar da 6ª para a 1ª corda.'
      }
    ],
    alphaTex: `
\\title ("Prelúdio das Cordas Soltas & Cromatismo")
\\subtitle ("Vol. 1 — Som, Braço e Afinação")
\\tempo (76)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Em" 0 0 0 2 2 0)
\\chord ("Am" 0 1 2 2 0 x)
\\ts (4 4)
\\ks (eminor)
0.6.4 {ch "Em"} 0.3.4 0.2.4 0.1.4 | 0.6.4 0.3.4 0.2.4 0.1.4 |
0.6.4 2.4.4 0.3.4 0.2.4 | 0.1.2 0.2.4 0.3.4 |
0.6.4 1.6.4 2.6.4 3.6.4 | 3.6.4 0.3.4 0.2.4 0.1.4 |
0.5.4 2.5.4 3.5.4 2.5.4 | 0.5.4 0.3.4 0.2.4 0.1.4 |
0.5.4 {ch "Am"} 2.4.4 2.3.4 1.2.4 | 2.5.4 1.4.4 2.3.4 0.2.4 |
0.6.4 2.4.4 0.3.4 0.2.4 | (0.1 0.2 0.3 2.4 2.5 0.6).1 {ch "Em"} |
`
  },
  {
    id: 'song-vol-02-valsa-do-pendulo',
    title: 'Valsa do Pêndulo em Lá Menor',
    composerOrOrigin: 'Estudo Original — Cordas & Teoria',
    isPublicDomain: true,
    volumeNumber: 2,
    chapterId: 'vol-02-core',
    linkedChapterIds: ['vol-02-core'],
    difficulty: 'iniciante',
    keySignature: 'Lá menor (0♯/0♭)',
    timeSignatureLabel: '3/4',
    bpm: 96,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '40 s (16 compassos)',
    summary:
      'Valsa em 3/4 construída para internalizar o pulso ternário (Forte–Fraco–Fraco), combinando baixos no tempo 1 com acordes em blocos nos tempos 2 e 3 e uma linha melódica em colcheias na metade final.',
    conceptsApplied: [
      'Compasso ternário 3/4 (1–2–3)',
      'Acentuação no tempo 1 (baixo) e leveza nos tempos 2–3',
      'Subdivisão em colcheias contra o pulso',
      'Fluência de troca entre Am, Dm, F e E7'
    ],
    practiceSteps: [
      'Ligue o metrônomo do player e conte "UM-dois-três" acentuando o polegar apenas no UM.',
      'Nos compassos 9 a 16, mantenha o pulso constante quando entrarem as colcheias.',
      'Pratique os compassos 13 a 16 em loop A–B para estabilizar o retorno ao Lá menor.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 8,
        sectionLabel: 'Tema A · Pulso de Valsa (Baixo + Acorde)',
        chordSymbol: 'Am → Dm → G → C',
        romanNumeral: 'i → iv → ♭VII → ♭III',
        conceptFocus: 'Hierarquia métrica do compasso 3/4',
        coachingNote:
          'Cada {{term:compasso}} tem 3 tempos de semínima: o tempo 1 carrega o peso harmônico com o baixo do acorde, enquanto os tempos 2 e 3 respondem mais leves com as cordas agudas. Sinta o {{term:pulso}} regular sem acelerar nos acordes mais fáceis.',
        rightHandTip: 'Polegar (p) no tempo 1; dedos i-m-a puxando juntos nos tempos 2 e 3.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Tema B · Subdivisão em Colcheias',
        chordSymbol: 'Dm → Am → E7 → Am',
        romanNumeral: 'iv → i → V7 → i',
        conceptFocus: 'Divisão binária do tempo (colcheias) e síncope leve',
        coachingNote:
          'A mão direita sai do bloco estático e passa a subdividir os tempos em colcheias contínuas, revelando o movimento interno do acorde de Dm até a dominante E7. Repare como a tensão de E7 no compasso 15 pede resolução imediata no tempo 1 do compasso 16.',
        rightHandTip: 'Mantenha o dedilhado p–i–m–a relaxado para não travar a transição entre tempos 2 e 3.'
      }
    ],
    alphaTex: `
\\title ("Valsa do Pêndulo em Lá Menor")
\\subtitle ("Vol. 2 — Ritmo, Pulso e Compassos")
\\tempo (96)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Am" 0 1 2 2 0 x)
\\chord ("Dm" 1 3 2 0 x x)
\\chord ("G" 3 0 0 0 2 3)
\\chord ("C" 0 1 0 2 3 x)
\\chord ("E7" 0 0 1 0 2 0)
\\ts (3 4)
\\ks (aminor)
0.5.4 {ch "Am"} (1.2 2.3).4 (1.2 2.3).4 | 0.5.4 (0.1 1.2 2.3).4 (0.1 1.2 2.3).4 |
0.4.4 {ch "Dm"} (1.1 3.2 2.3).4 (1.1 3.2 2.3).4 | 0.4.4 (1.1 3.2 2.3).4 (1.1 3.2 2.3).4 |
3.6.4 {ch "G"} (0.2 0.3 0.4).4 (0.2 0.3 0.4).4 | 3.5.4 {ch "C"} (0.1 1.2 0.3).4 (0.1 1.2 0.3).4 |
0.6.4 {ch "E7"} (0.2 1.3 0.4).4 (0.2 1.3 0.4).4 | 0.5.4 {ch "Am"} (0.1 1.2 2.3).4 r.4 |
0.4.8 {ch "Dm"} 2.3.8 3.2.8 1.1.8 3.2.8 2.3.8 | 0.5.8 {ch "Am"} 2.4.8 2.3.8 1.2.8 0.1.8 1.2.8 |
3.6.8 {ch "G"} 2.5.8 0.4.8 0.3.8 0.2.8 3.1.8 | 3.5.8 {ch "C"} 2.4.8 0.3.8 1.2.8 0.1.8 1.2.8 |
0.4.8 {ch "Dm"} 2.3.8 3.2.8 1.1.8 3.2.8 2.3.8 | 0.5.8 {ch "Am"} 2.4.8 2.3.8 1.2.8 2.3.8 2.4.8 |
0.6.8 {ch "E7"} 2.5.8 0.4.8 1.3.8 0.2.8 0.1.8 | (0.1 1.2 2.3 2.4 0.5).2 {d ch "Am"} |
`
  },
  {
    id: 'song-vol-03-estudo-triades-romance',
    title: 'Estudo em Mi Menor (Estilo Romance Anônimo)',
    composerOrOrigin: 'Arranjo Didático sobre Tema Tradicional (Domínio Público)',
    isPublicDomain: true,
    volumeNumber: 3,
    chapterId: 'vol-03-core',
    linkedChapterIds: ['vol-03-core', 'vol-03-inversoes-triades'],
    difficulty: 'iniciante',
    keySignature: 'Mi menor (1♯)',
    timeSignatureLabel: '3/4',
    bpm: 84,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '46 s (16 compassos)',
    summary:
      'Inspirado no clássico estudo de arpejo em 3/4, este arranjo usa apenas tríades menores e maiores arpejadas (p–a–m–i–m–a) enquanto a melodia caminha na 1ª corda, tornando visível como terça e quinta constroem o acorde.',
    conceptsApplied: [
      'Formação de tríades Maiores e Menores (1–3–5 vs 1–♭3–5)',
      'Inversões e condução da melodia na corda 1',
      'Arpejo ternário contínuo (6 tercinas/colcheias por compasso)',
      'Mudança de modo: Mi menor → Mi Maior'
    ],
    practiceSteps: [
      'Toque primeiro só a nota da 1ª corda (melodia) junto com o baixo do tempo 1 para memorizar a linha.',
      'Adicione as cordas 2 e 3 soltas entre cada nota da melodia usando dedos m e i.',
      'Nos compassos 9 a 16, sinta o brilho da transição de Mi menor para Mi Maior (terça sobe de G para G♯).'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Parte A · Tríade de Mi Menor no Braço',
        chordSymbol: 'Em',
        romanNumeral: 'i',
        conceptFocus: 'Melodia sobre a tríade de Em (E–G–B)',
        coachingNote:
          'A mão direita repete o mesmo {{term:arpejo}} o tempo todo enquanto a 1ª corda passeia pelas notas da {{term:triade}} de Mi menor (Si na casa 7 → Lá → Sol na casa 3 → Fá♯ → Mi solta). Como as cordas 2 e 3 ficam soltas (Si e Sol), qualquer nota que você toca na 1ª corda soa integrada ao acorde.',
        rightHandTip: 'Use anelar (a) com leve apoio ou destaque na 1ª corda para a melodia cantar acima do acompanhamento.'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Parte A2 · Tensão em B7 e Retorno',
        chordSymbol: 'Am → B7 → Em',
        romanNumeral: 'iv → V7 → i',
        conceptFocus: 'Troca de terça menor (Am) para tríade maior com 7ª (B7)',
        coachingNote:
          'Nos compassos 5 e 6, a melodia alcança Dó (casa 8) e Lá (casa 5) sobre Lá menor. No compasso 7, o baixo vai para Si (casa 2 na 5ª corda) com Fá♯ na 1ª corda, criando a tensão dominante que resolve em Mi menor no compasso 8.',
        rightHandTip: 'Mantenha o dedo 1 preparando a troca para a casa 2 antes de chegar ao compasso 7.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Parte B · Brilho da Terça Maior (E Maior)',
        chordSymbol: 'E → B7 → A → E',
        romanNumeral: 'I → V7 → IV → I',
        conceptFocus: 'Diferença emocional entre tríade menor e tríade maior',
        coachingNote:
          'Um único semitom separa Mi menor de Mi Maior: a 3ª corda sobe de Sol (solta) para Sol♯ (casa 1). Ouça como todo o clima muda de melancólico para luminoso, reforçando o peso da {{term:intervalo|terça maior}} na definição do modo.',
        rightHandTip: 'Não apresse o compasso 13: deixe a 5ª corda solta (Lá) sustentar o IV grau.'
      }
    ],
    alphaTex: `
\\title ("Estudo em Mi Menor (Arpejo de Tríades)")
\\subtitle ("Vol. 3 — Intervalos, Tríades e Inversões")
\\tempo (84)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Em" 0 0 0 2 2 0)
\\chord ("Am" 0 1 2 2 0 x)
\\chord ("B7" 2 0 2 1 2 x)
\\chord ("E" 0 0 1 2 2 0)
\\ts (3 4)
\\ks (eminor)
(7.1 0.6).8 {ch "Em"} 0.2.8 0.3.8 7.1.8 0.2.8 0.3.8 | 7.1.8 0.2.8 0.3.8 5.1.8 0.2.8 0.3.8 |
(3.1 0.6).8 0.2.8 0.3.8 2.1.8 0.2.8 0.3.8 | 0.1.8 0.2.8 0.3.8 3.1.8 0.2.8 0.3.8 |
(5.1 0.5).8 {ch "Am"} 1.2.8 2.3.8 8.1.8 1.2.8 2.3.8 | 5.1.8 1.2.8 2.3.8 3.1.8 1.2.8 2.3.8 |
(2.1 2.5).8 {ch "B7"} 0.2.8 2.3.8 3.1.8 0.2.8 2.3.8 | (0.1 0.6).2 {d ch "Em"} |
(4.1 0.6).8 {ch "E"} 0.2.8 1.3.8 4.1.8 0.2.8 1.3.8 | (2.1 2.5).8 {ch "B7"} 0.2.8 2.3.8 2.1.8 0.2.8 2.3.8 |
(5.1 0.5).8 2.2.8 2.3.8 4.1.8 2.2.8 2.3.8 | (2.1 2.5).8 0.2.8 2.3.8 0.1.8 0.2.8 2.3.8 |
(0.1 0.6).8 {ch "E"} 0.2.8 1.3.8 2.1.8 0.2.8 1.3.8 | (4.1 0.6).8 0.2.8 1.3.8 2.1.8 0.2.8 1.3.8 |
(2.1 2.5).8 {ch "B7"} 0.2.8 2.3.8 2.1.8 0.2.8 2.3.8 | (0.1 0.2 1.3 2.4 2.5 0.6).2 {d ch "E"} |
`
  },
  {
    id: 'song-vol-04-caminhada-caged-sol',
    title: 'Caminhada CAGED em Sol Maior',
    composerOrOrigin: 'Estudo Original — Cordas & Teoria',
    isPublicDomain: true,
    volumeNumber: 4,
    chapterId: 'vol-04-core',
    linkedChapterIds: ['vol-04-core'],
    difficulty: 'intermediario',
    keySignature: 'Sol Maior (1♯ — F♯)',
    timeSignatureLabel: '4/4',
    bpm: 88,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '44 s (16 compassos)',
    summary:
      'Estudo melódico-harmônico em Sol Maior que atravessa o braço conectando o shape aberto de G (casas 0–3), o shape de E com pestana na casa 3, o shape de D nas casas 7–8 e a escala maior de Sol com 1 sustenido (F♯).',
    conceptsApplied: [
      'Armadura de Sol Maior (1♯ = F♯)',
      'Sistema CAGED: o mesmo acorde G em 3 regiões',
      'Fórmulas da Escala Maior (T–T–S–T–T–T–S) no braço',
      'Ligados simples (hammer-on) conectando notas da escala'
    ],
    practiceSteps: [
      'Identifique a tônica Sol na 6ª corda (casa 3), 4ª corda (casa 5) e 2ª corda (casa 8) antes de tocar.',
      'Nos compassos 1 a 8, toque a melodia na 1ª região mantendo o F♯ (em vez de F natural) presente na armadura.',
      'Nos compassos 9 a 16, suba para a região das casas 5 a 8 usando o shape de C/D para o acorde de Sol.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Região 1 · Shape de G e Escala Aberta',
        chordSymbol: 'G → C',
        romanNumeral: 'I → IV',
        conceptFocus: 'Escala de Sol Maior e a armadura de 1♯ (F♯)',
        coachingNote:
          'A peça está em Sol Maior, cuja {{term:armadura-de-clave}} tem exatamente 1 sustenido: Fá♯. Nos compassos 2 e 4, repare como a nota na casa 2 da 1ª corda (Fá♯, 7ª maior) cria tensão suave antes de resolver em Sol (casa 3).',
        rightHandTip: 'Use palheta alternada ou polegar + indicador para manter as colcheias bem ligadas.'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Região 2 · Shape de E (Casa 3)',
        chordSymbol: 'G (molde E) → D7',
        romanNumeral: 'I → V7',
        conceptFocus: 'Transportando o shape de E para a casa 3 pelo CAGED',
        coachingNote:
          'No compasso 5, você toca o acorde de Sol no molde de Mi Maior com {{term:pestana}} na casa 3 pelo sistema {{term:caged}}. Observe que a tônica continua na 6ª corda casa 3, mas agora você tem acesso fácil às casas 4 e 5 para ornamentar.',
        rightHandTip: 'Se cansar na pestana da casa 3, use apenas as cordas 4, 3 e 2 para a tríade aguda.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Região 3 · Shape de D / C (Casas 5–8) e Final',
        chordSymbol: 'G (molde D) → Em → D → G',
        romanNumeral: 'I → vi → V → I',
        conceptFocus: 'Subindo o braço sem perder a tonalidade',
        coachingNote:
          'Nos compassos 9 e 10, o acorde de Sol aparece nas casas 7 e 8 (molde de D transportado). A linha melódica desce pela {{term:escala-maior}} de Sol (G–F♯–E–D–C–B–A) até descansar de volta no Sol grave da 1ª região.',
        rightHandTip: 'Deixe o último acorde soar pelo compasso inteiro para conferir a afinação das oitavas.'
      }
    ],
    alphaTex: `
\\title ("Caminhada CAGED em Sol Maior")
\\subtitle ("Vol. 4 — Escala Maior, Armaduras e CAGED")
\\tempo (88)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("G" 3 0 0 0 2 3)
\\chord ("C" 0 1 0 2 3 x)
\\chord ("D" 2 3 2 0 x x)
\\chord ("Em" 0 0 0 2 2 0)
\\ts (4 4)
\\ks (gmajor)
3.6.4 {ch "G"} 0.3.8 0.2.8 0.1.8 2.1.8 3.1.4 | 2.1.4 0.1.4 3.2.4 0.2.4 |
3.5.4 {ch "C"} 2.4.8 0.3.8 1.2.8 0.1.8 1.2.4 | 0.3.4 2.4.4 0.4.2 |
(3.1 3.2 4.3 5.4 3.6).2 {ch "G"} 5.4.4 4.3.4 | 3.2.8 5.2.8 3.1.4 5.1.4 3.1.4 |
0.4.4 {ch "D"} 2.3.8 3.2.8 2.1.8 3.1.8 2.1.4 | 3.2.4 2.3.4 0.4.2 |
(7.1 8.2 7.3 5.4).2 {ch "G"} 7.3.4 8.2.4 | 10.1.4 8.1.4 7.1.4 8.2.4 |
0.6.4 {ch "Em"} 0.3.8 0.2.8 3.1.8 2.1.8 0.1.4 | 3.2.4 1.2.4 0.2.2 |
3.5.4 {ch "C"} 0.3.4 1.2.4 0.1.4 | 0.4.4 {ch "D"} 2.3.4 3.2.4 2.1.4 |
3.1.4 2.1.4 0.1.4 3.2.4 | (3.1 0.2 0.3 0.4 2.5 3.6).1 {ch "G"} |
`
  },
  {
    id: 'song-vol-05-house-rising-sun',
    title: 'The House of the Rising Sun (Tradicional)',
    composerOrOrigin: 'Folclore Tradicional (Domínio Público)',
    isPublicDomain: true,
    volumeNumber: 5,
    chapterId: 'vol-05-core',
    linkedChapterIds: ['vol-05-core', 'vol-06-core'],
    difficulty: 'intermediario',
    keySignature: 'Lá menor (0♯/0♭)',
    timeSignatureLabel: '6/8',
    bpm: 76,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '52 s (16 compassos)',
    summary:
      'Clássico absoluto do repertório acústico em domínio público. A progressão Am → C → D → F → Am → E7 combina o campo harmônico de Lá menor com empréstimo de Ré Maior (IV grau dórico) e função dominante em E7 no arpejo 6/8.',
    conceptsApplied: [
      'Funções harmônicas: Tônica (Am, C), Subdominante (D, F) e Dominante (E7)',
      'Compasso composto 6/8 (dois pulsos de 3 colcheias)',
      'Arpejo ascendente e descendente contínuo (P-I-M-A-M-I)',
      'Ligação com o Ciclo das Quintas (Am–C–D–F–E)'
    ],
    practiceSteps: [
      'Treine apenas o padrão de mão direita (baixo no tempo 1, depois 3ª-2ª-1ª-2ª-3ª cordas) em Am.',
      'Pratique a troca Am → C → D → F observando os dedos-pivô (dedo 1 no C e no Am, dedo 3 como guia).',
      'Feche o ciclo dos 16 compassos em velocidade reduzida (70%) antes de ir para 76 BPM.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Frase 1 · Subida Harmônica (Am – C – D – F)',
        chordSymbol: 'Am → C → D → F',
        romanNumeral: 'i → ♭III → IV → ♭VI',
        conceptFocus: 'Encadeamento de funções em modo menor + IV Maior',
        coachingNote:
          'A progressão começa na tônica Am, passa pela {{term:relativa-menor}} / relativa maior C (note como Am e C compartilham Dó e Mi) e surpreende no compasso 3 com D Maior (IV grau maior, empréstimo do {{term:modo-dorico}}), antes de descansar na subdominante F.',
        rightHandTip: 'Em 6/8, acentue levemente a 1ª e a 4ª colcheia (1-2-3, 4-5-6).'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Frase 2 · Primeira Tensão Dominante',
        chordSymbol: 'Am → C → E7',
        romanNumeral: 'i → ♭III → V7',
        conceptFocus: 'Suspensão na dominante E7 preparando a metade da estrofe',
        coachingNote:
          'Depois de voltar para Am e C, a música suspende dois compassos inteiros sobre E7. É o papel clássico da {{term:funcao-harmonica}} dominante: a sensível Sol♯ (casa 1 da 3ª corda) cria expectativa antes da segunda frase.',
        rightHandTip: 'No E7, o polegar bate na 6ª corda solta enquanto i-m-a fazem o arpejo nas cordas agudas.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Frase 3 · Resolução Completa',
        chordSymbol: 'Am → C → D → F → Am → E7 → Am',
        romanNumeral: 'i → ♭III → IV → ♭VI → i → V7 → i',
        conceptFocus: 'Cadência perfeita V7 → i fechando a estrofe',
        coachingNote:
          'Os compassos 9 a 14 repetem o desenho harmônico inicial, mas agora o E7 do compasso 14 resolve diretamente no acorde cheio de Am nos compassos 15–16, fechando o ciclo do {{term:campo-harmonico}}.',
        rightHandTip: 'No compasso 16, toque o acorde final em rasgueio firme ou deixe o arpejo desacelerar naturalmente.'
      }
    ],
    alphaTex: `
\\title ("The House of the Rising Sun")
\\subtitle ("Vol. 5 — Campo Harmônico e Funções (Tradicional / Domínio Público)")
\\tempo (76)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Am" 0 1 2 2 0 x)
\\chord ("C" 0 1 0 2 3 x)
\\chord ("D" 2 3 2 0 x x)
\\chord ("F" 1 1 2 3 3 1)
\\chord ("E7" 0 0 1 0 2 0)
\\ts (6 8)
\\ks (aminor)
0.5.8 {ch "Am"} 2.3.8 1.2.8 0.1.8 1.2.8 2.3.8 | 3.5.8 {ch "C"} 0.3.8 1.2.8 0.1.8 1.2.8 0.3.8 |
0.4.8 {ch "D"} 2.3.8 3.2.8 2.1.8 3.2.8 2.3.8 | 3.4.8 {ch "F"} 2.3.8 1.2.8 1.1.8 1.2.8 2.3.8 |
0.5.8 {ch "Am"} 2.3.8 1.2.8 0.1.8 1.2.8 2.3.8 | 3.5.8 {ch "C"} 0.3.8 1.2.8 0.1.8 1.2.8 0.3.8 |
0.6.8 {ch "E7"} 1.3.8 0.2.8 0.1.8 0.2.8 1.3.8 | 0.6.8 1.3.8 0.2.8 0.1.8 0.2.8 1.3.8 |
0.5.8 {ch "Am"} 2.3.8 1.2.8 0.1.8 1.2.8 2.3.8 | 3.5.8 {ch "C"} 0.3.8 1.2.8 0.1.8 1.2.8 0.3.8 |
0.4.8 {ch "D"} 2.3.8 3.2.8 2.1.8 3.2.8 2.3.8 | 3.4.8 {ch "F"} 2.3.8 1.2.8 1.1.8 1.2.8 2.3.8 |
0.5.8 {ch "Am"} 2.3.8 1.2.8 0.1.8 1.2.8 2.3.8 | 0.6.8 {ch "E7"} 1.3.8 0.2.8 0.1.8 0.2.8 1.3.8 |
0.5.8 {ch "Am"} 2.3.8 1.2.8 0.1.8 1.2.8 2.3.8 | (0.1 1.2 2.3 2.4 0.5).4 {d} r.4 r.8 |
`
  }
];
