import type { GuidedSong } from '../../types/curriculum';

export const SONGS_VOL_6_TO_10: GuidedSong[] = [
  {
    id: 'song-vol-06-blues-12-compassos',
    title: 'Blues Acústico Tradicional em Mi (12 Compassos)',
    composerOrOrigin: 'Forma Tradicional de 12 Compassos (Domínio Público)',
    isPublicDomain: true,
    volumeNumber: 6,
    chapterId: 'vol-06-core',
    linkedChapterIds: ['vol-06-core'],
    difficulty: 'intermediario',
    keySignature: 'Mi (Blues em E)',
    timeSignatureLabel: '4/4',
    bpm: 92,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '36 s (12 compassos)',
    summary:
      'A forma de 12 compassos é o laboratório vivo da pentatônica menor + blue note sobre acordes dominantes (E7–A7–B7). Combina levada de baixo boogie com frases responsivas e turnaround cromático no compasso 12.',
    conceptsApplied: [
      'Pentatônica Menor de Mi + Blue Note (♭5 = Sib)',
      'Forma Blues de 12 compassos (I7 – IV7 – V7)',
      'Turnaround cromático preparando a repetição',
      'Fricção entre terça menor da melodia e terça maior do acorde'
    ],
    practiceSteps: [
      'Isole os compassos 1 a 4 e sinta o padrão de baixo alternado na 6ª/5ª cordas antes das frases agudas.',
      'Nos compassos 5 a 8, repare como o mesmo desenho da 6ª corda se desloca uma corda abaixo para A7.',
      'Pratique os compassos 11 e 12 em loop para dominar o turnaround descendente até o B7.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Primeira Linha (I7) · Base + Resposta Pentatônica',
        chordSymbol: 'E7',
        romanNumeral: 'I7',
        conceptFocus: 'Pentatônica de Em + choque expressivo sobre E7',
        coachingNote:
          'Os 4 primeiros compassos firmam a tônica E7 com o clássico riff de 5ª/6ª no grave (0.6 e 2.5 → 4.5). No compasso 4, uma frase da {{term:pentatonica}} menor de Mi usando a {{term:blue-note}} (Si♭ na casa 3 da 3ª corda) prepara a ida para A7.',
        rightHandTip: 'Abaixe levemente a palma direita perto do rastilho (palm mute suave) no riff grave.'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Segunda Linha (IV7 → I7) · Deslocamento Simétrico',
        chordSymbol: 'A7 → E7',
        romanNumeral: 'IV7 → I7',
        conceptFocus: 'Transposição direta de corda para o IV grau',
        coachingNote:
          'Nos compassos 5 e 6, você aplica exatamente a mesma digitação dos compassos 1–2 deslocada uma corda para baixo (5ª corda solta = Lá). Nos compassos 7 e 8 volta para E7 com uma resposta curta na região aguda.',
        rightHandTip: 'Mantenha o dedo 1 na casa 2 da 4ª corda e estique o dedo 3 para a casa 4.'
      },
      {
        startBar: 9,
        endBar: 12,
        sectionLabel: 'Terceira Linha & Turnaround (V7–IV7–I7–V7)',
        chordSymbol: 'B7 → A7 → E7 → B7',
        romanNumeral: 'V7 → IV7 → I7 → V7',
        conceptFocus: 'Turnaround clássico encerrando os 12 compassos',
        coachingNote:
          'O V7 (B7) cria o clímax no compasso 9, cai para o IV7 (A7) no 10 e entra no {{term:turnaround}} nos compassos 11–12: uma linha descendente cromática na 4ª/2ª cordas que termina em B7 para reiniciar o ciclo.',
        rightHandTip: 'No turnaround, toque o agudo na 1ª corda solta entre cada nota descendente da linha.'
      }
    ],
    alphaTex: `
\\title ("Blues Acústico Tradicional em Mi")
\\subtitle ("Vol. 6 — Pentatônica, Blue Note e Forma de 12 Compassos")
\\tempo (92)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("E7" 0 0 1 0 2 0)
\\chord ("A7" 0 2 0 2 0 x)
\\chord ("B7" 2 0 2 1 2 x)
\\ts (4 4)
\\ks (emajor)
(0.6 2.5).4 {ch "E7"} (0.6 4.5).4 (0.6 2.5).4 (0.6 4.5).4 |
(0.6 2.5).4 (0.6 4.5).4 (0.6 2.5).4 (0.6 4.5).4 |
(0.6 2.5).4 (0.6 4.5).4 3.1.8 0.1.8 3.2.8 0.2.8 |
3.3.8 2.3.8 0.3.4 2.4.4 0.6.4 |
(0.5 2.4).4 {ch "A7"} (0.5 4.4).4 (0.5 2.4).4 (0.5 4.4).4 |
(0.5 2.4).4 (0.5 4.4).4 3.2.8 0.2.8 2.3.8 0.3.8 |
(0.6 2.5).4 {ch "E7"} (0.6 4.5).4 (0.6 2.5).4 (0.6 4.5).4 |
0.1.8 3.2.8 0.2.8 2.3.8 0.3.4 0.6.4 |
(2.5 1.4 2.3 0.2).4 {ch "B7"} 2.5.4 (1.4 2.3 2.1).4 2.5.4 |
(0.5 2.4 0.3 2.2).4 {ch "A7"} 0.5.4 3.2.8 0.2.8 2.3.4 |
0.6.4 {ch "E7"} (4.3 4.1).4 (3.3 3.1).4 (2.3 2.1).4 |
(1.3 0.1).4 2.4.4 (2.5 1.4 2.3 2.1).2 {ch "B7"} |
`
  },
  {
    id: 'song-vol-07-cadencia-bossa-tetrad',
    title: 'Cadência de Bossa Nova (ii7–V7–Imaj7)',
    composerOrOrigin: 'Estudo Original — Cordas & Teoria',
    isPublicDomain: true,
    volumeNumber: 7,
    chapterId: 'vol-07-core',
    linkedChapterIds: ['vol-07-core'],
    difficulty: 'intermediario',
    keySignature: 'Dó Maior (0♯/0♭)',
    timeSignatureLabel: '4/4',
    bpm: 102,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '40 s (16 compassos)',
    summary:
      'Estudo idiomático focado em tétrades (7M, m7, 7) e condução econômica de vozes (shell voicings). Mostra na prática como o polegar segura o baixo enquanto 3ª e 7ª caminham por semitons entre Dm7, G7 e C7M.',
    conceptsApplied: [
      'Tétrades: maj7 (7M), m7 e 7 dominante',
      'Shell Voicings (Tônica + 3ª + 7ª)',
      'Condução de vozes por semitom (F→E e B→C)',
      'Batida sincopada de Bossa Nova (polegar + pinça)'
    ],
    practiceSteps: [
      'Toque apenas as notas da 4ª e 3ª cordas (3ªs e 7ªs) na transição Dm7 → G7 → C7M para ouvir a resolução por semitom.',
      'Pratique a batida sincopada em um acorde parado (Dm7) antes de avançar.',
      'Nos compassos 9 a 16, observe o ciclo completo vi7 → ii7 → V7 → Imaj7.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 8,
        sectionLabel: 'Parte A · O Motor ii7–V7–Imaj7',
        chordSymbol: 'Dm7 → G7 → C7M → A7',
        romanNumeral: 'ii7 → V7 → Imaj7 → VI7',
        conceptFocus: 'Condução econômica entre 3ª e 7ª (sem saltos)',
        coachingNote:
          'Este é o coração da harmonia funcional moderna: ao passar de Dm7 para G7, a 7ª de Ré (Dó) desce apenas 1 semitom para a 3ª de Sol (Si), e a 3ª de Ré (Fá) fica parada virando a 7ª de Sol! Ao cair em C7M, tudo resolve suavemente com a {{term:conducao-de-vozes}} mínima das {{term:tetrade|tétrades}}.',
        rightHandTip: 'Polegar alterna entre o tempo 1 e o tempo 3; dedos i-m-a pinçam o acorde com leve síncope.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Parte B · Turnaround Completo (vi7–ii7–V7–I6)',
        chordSymbol: 'Am7 → Dm7 → G7(13) → C7M',
        romanNumeral: 'vi7 → ii7 → V7 → Imaj7',
        conceptFocus: 'Encadeamento em ciclo de quartas com shell voicings',
        coachingNote:
          'A progressão Am7 → Dm7 → G7 → C7M move todos os baixos por saltos de 4ª justa (A→D→G→C) enquanto as notas internas descem em degraus suaves. No compasso 15, o G7 ganha a 13ª (Mi na casa 5 da 2ª corda), criando cor clássica de {{term:batida-bossa}}.',
        rightHandTip: 'Abafe ligeiramente após cada pinça curta para a síncope respirar como percussão.'
      }
    ],
    alphaTex: `
\\title ("Cadência de Bossa Nova (ii7–V7–Imaj7)")
\\subtitle ("Vol. 7 — Tétrades, Shell Voicings e Condução de Vozes")
\\tempo (102)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Dm7" 1 1 2 0 x x)
\\chord ("G7" 1 0 0 0 2 3)
\\chord ("C7M" 0 0 0 2 3 x)
\\chord ("Am7" 0 1 0 2 0 x)
\\ts (4 4)
\\ks (cmajor)
5.5.4 {ch "Dm7"} (6.2 5.3 3.4).4 r.8 (6.2 5.3 3.4).8 5.5.4 |
(6.2 5.3 3.4).4 5.5.4 (6.2 5.3 3.4).4 r.4 |
3.6.4 {ch "G7"} (3.2 4.3 3.4).4 r.8 (3.2 4.3 3.4).8 3.6.4 |
(3.2 4.3 3.4).4 3.6.4 (3.2 4.3 3.4).4 r.4 |
3.5.4 {ch "C7M"} (5.2 4.3 2.4).4 r.8 (5.2 4.3 2.4).8 3.5.4 |
(5.2 4.3 2.4).4 3.5.4 (5.2 4.3 2.4).4 r.4 |
5.6.4 (5.2 6.3 5.4).4 r.8 (5.2 6.3 5.4).8 5.6.4 |
(5.2 6.3 5.4).4 5.6.4 (5.2 6.3 5.4).4 r.4 |
5.6.4 {ch "Am7"} (5.2 5.3 5.4).4 r.8 (5.2 5.3 5.4).8 5.6.4 |
5.5.4 {ch "Dm7"} (6.2 5.3 3.4).4 r.8 (6.2 5.3 3.4).8 5.5.4 |
3.6.4 {ch "G7"} (5.2 4.3 3.4).4 r.8 (5.2 4.3 3.4).8 3.6.4 |
3.5.4 {ch "C7M"} (5.2 4.3 2.4).4 r.8 (5.2 4.3 2.4).8 3.5.4 |
5.6.4 {ch "Am7"} (5.2 5.3 5.4).4 5.5.4 {ch "Dm7"} (6.2 5.3 3.4).4 |
3.6.4 {ch "G7"} (5.2 4.3 3.4).4 3.6.4 (3.2 4.3 3.4).4 |
3.5.4 {ch "C7M"} (5.2 4.3 2.4).4 3.5.4 (5.2 4.3 2.4).4 |
(3.1 5.2 4.3 2.4 3.5).1 |
`
  },
  {
    id: 'song-vol-08-scarborough-fair',
    title: 'Scarborough Fair (Tema Tradicional em Mi Dórico)',
    composerOrOrigin: 'Balada Inglesa Tradicional (Domínio Público)',
    isPublicDomain: true,
    volumeNumber: 8,
    chapterId: 'vol-08-core',
    linkedChapterIds: ['vol-08-core', 'vol-08-modos-menores'],
    difficulty: 'intermediario',
    keySignature: 'Mi Dórico (2♯ — F♯, C♯)',
    timeSignatureLabel: '3/4',
    bpm: 90,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '46 s (16 compassos)',
    summary:
      'Uma das melodias modais mais famosas da história em domínio público. A presença da 6ª maior (Dó♯) sobre o centro tonal de Mi menor gera exatamente a cor luminosa do modo Dórico, com o contraste característico Em → D → Em e Em → A.',
    conceptsApplied: [
      'Modo Mi Dórico (E – F♯ – G – A – B – C♯ – D)',
      'A 6ª Maior (C♯) como nota característica do Dórico',
      'Acorde IV Maior (A) e ♭VII Maior (D) dentro de um centro menor',
      'Arranjo em violão solo com melodia + baixo em 3/4'
    ],
    practiceSteps: [
      'Ouça atentamente o compasso 3 quando a melodia ataca Dó♯ (casa 2 na 2ª corda): compare com o Dó natural do Eólio.',
      'Mantenha o baixo em Mi (6ª solta) ressoando sob as frases agudas.',
      'Nos compassos 9 a 12, pratique o salto limpo na 1ª corda até as casas 5 e 7.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Frase 1 · Assinatura Dórica (Nota C♯)',
        chordSymbol: 'Em → A',
        romanNumeral: 'i → IV',
        conceptFocus: 'A 6ª Maior (Dó♯) transformando o Mi menor',
        coachingNote:
          'Logo no compasso 3 a melodia pousa em Dó♯ (casa 2 da 2ª corda) sobre o acorde IV maior (A). Essa é a identidade absoluta do {{term:modo-dorico}}: um centro menor (tem Sol natural), mas sem o peso dramático do ♭6, soando antigo, aberto e medieval.',
        rightHandTip: 'Deixe as cordas graves vibrarem durante os 3 tempos sem abafar.'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Frase 2 · Cadência Modal com ♭VII (Ré Maior)',
        chordSymbol: 'Em → G → Em → D → Em',
        romanNumeral: 'i → ♭III → i → ♭VII → i',
        conceptFocus: 'Retorno modal sem acorde dominante V7',
        coachingNote:
          'Repare que em nenhum momento aparece B7 (com Ré♯)! Em música modal, quem empurra de volta para a tônica Em é o acorde ♭VII (D Maior, compasso 7), preservando a atmosfera do {{term:modo-grego}} sem puxar para a harmonia tonal tradicional.',
        rightHandTip: 'Valorize a melodia no tempo 1 de cada compasso.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Frase 3 · Clímax Agudo e Repouso',
        chordSymbol: 'Em → D → Em → D → Em',
        romanNumeral: 'i → ♭VII → i → ♭VII → i',
        conceptFocus: 'Extensão da escala Dórica na 1ª corda',
        coachingNote:
          'A melodia sobe ao Mi agudo (casa 0 ou casa 5 da 2ª / 0 da 1ª, indo até Sol casa 3 e Fá♯ casa 2) e desce por graus conjuntos até Dó♯ (compasso 14) e Mi final, selando o ciclo modal.',
        rightHandTip: 'Use o dedo 4 na casa 7 e deslize suavemente para a casa 5 ao descer.'
      }
    ],
    alphaTex: `
\\title ("Scarborough Fair (Mi Dórico)")
\\subtitle ("Vol. 8 — Modos Gregos na Prática (Tradicional / Domínio Público)")
\\tempo (90)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Em" 0 0 0 2 2 0)
\\chord ("A" 0 2 2 2 0 x)
\\chord ("D" 2 3 2 0 x x)
\\chord ("G" 3 0 0 0 2 3)
\\ts (3 4)
\\ks (dmajor)
(0.2 0.6).2 {ch "Em"} 0.2.4 | 0.1.2 0.1.4 |
(2.2 0.5).4 {ch "A"} 3.2.4 2.2.4 | (0.2 0.6).2 {d ch "Em"} |
0.1.4 {ch "Em"} 3.1.4 {ch "G"} 5.1.4 | (3.1 0.6).2 {ch "Em"} 0.1.4 |
(2.1 0.4).4 {ch "D"} 0.1.4 3.2.4 | (0.2 0.6).2 {d ch "Em"} |
(0.1 0.6).2 {ch "Em"} 0.1.4 | (0.1 0.4).4 {ch "D"} 3.2.4 2.1.4 |
(0.1 0.6).4 {ch "Em"} 3.2.4 0.2.4 | (2.3 0.6).2 0.3.4 |
(0.2 0.6).4 {ch "Em"} 0.1.4 2.1.4 | (2.2 0.4).4 {ch "D"} 0.2.4 2.3.4 |
(0.3 0.6).2 0.2.4 | (0.1 0.2 0.3 2.4 2.5 0.6).2 {d ch "Em"} |
`
  },
  {
    id: 'song-vol-09-horizonte-cromatico',
    title: 'Horizonte Cromático (Dominantes & Empréstimo Modal)',
    composerOrOrigin: 'Estudo Original — Cordas & Teoria',
    isPublicDomain: true,
    volumeNumber: 9,
    chapterId: 'vol-09-core',
    linkedChapterIds: ['vol-09-core'],
    difficulty: 'avancado',
    keySignature: 'Dó Maior (0♯/0♭)',
    timeSignatureLabel: '4/4',
    bpm: 82,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '47 s (16 compassos)',
    summary:
      'Peça em Dó Maior que demonstra na prática como escapar da previsibilidade diatônica: usa V/vi (E7), V/ii (A7), SubV7 (D♭7) e o peso épico do empréstimo modal ♭VI → ♭VII → I (A♭ → B♭ → C).',
    conceptsApplied: [
      'Dominantes Secundários: E7 (V/vi) e A7 (V/ii)',
      'Substituto Trítono: D♭7 (SubV7) no lugar de G7',
      'Empréstimo Modal de Dó menor: Fm7 (iv), A♭ (♭VI) e B♭ (♭VII)',
      'Condução cromática de baixo (D → D♭ → C)'
    ],
    practiceSteps: [
      'Toque os compassos 1 a 4 observando o contraste entre C7M (diatônico) e E7 (nota Sol♯ estranha a Dó Maior).',
      'Nos compassos 5 a 8, ouça a descida cromática do baixo D (casa 5) → D♭ (casa 4) → C (casa 3).',
      'Nos compassos 9 a 16, compare o acorde Fm7 (iv menor) e a cadência épica A♭ → B♭ → C.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Seção A · Dominantes Secundários em Cadeia',
        chordSymbol: 'Cmaj7 → E7 → Am7 → A7',
        romanNumeral: 'Imaj7 → V7/vi → vi7 → V7/ii',
        conceptFocus: 'Saindo do campo diatônico para apontar novos alvos',
        coachingNote:
          'No compasso 2, o acorde E7 funciona como {{term:dominante-secundario}} (V7/vi): ele empresta a nota Sol♯ para puxar o ouvido fortemente para Am7 no compasso 3. Em seguida, A7 (V7/ii) transforma o Lá em dominante apontando para Dm7.',
        rightHandTip: 'Arpeje suavemente para destacar a nota alterada de cada dominante (Sol♯ em E7, Dó♯ em A7).'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Seção B · O Substituto Trítono (SubV7)',
        chordSymbol: 'Dm7 → D♭7 → Cmaj7',
        romanNumeral: 'ii7 → SubV7 → Imaj7',
        conceptFocus: 'Baixo cromático descendente (D → D♭ → C)',
        coachingNote:
          'No lugar do esperado G7 no compasso 6, entra o {{term:subv7}} (D♭7). Ele funciona porque compartilha exatamente o mesmo {{term:tritono}} de G7 (as notas Fá e Si/Dó♭), mas cria uma linha de baixo escorregadia por semitom direto para Cmaj7.',
        rightHandTip: 'Use a mesma fôrma na 5ª corda deslizando 1 casa para trás entre Dm7 (casa 5) e D♭7 (casa 4 na 5ª corda).'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Seção C · Empréstimo Modal (iv menor e ♭VI → ♭VII → I)',
        chordSymbol: 'Fmaj7 → Fm6 → A♭ → B♭ → C',
        romanNumeral: 'IVmaj7 → iv → ♭VI → ♭VII → I',
        conceptFocus: 'Empréstimo de Dó Menor trazendo drama e grandeza',
        coachingNote:
          'Nos compassos 9 e 10, Fmaj7 desaba em Fm (Lá natural vira Lá♭), um clássico de Beatles e MPB via {{term:emprestimo-modal}}. Depois, os compassos 13–16 fecham com a cadência cinematográfica ♭VI (A♭) → ♭VII (B♭) → I (C).',
        rightHandTip: 'Pressione com firmeza as pestanas móveis de A♭ (casa 4) e B♭ (casa 6) na 6ª corda.'
      }
    ],
    alphaTex: `
\\title ("Horizonte Cromático")
\\subtitle ("Vol. 9 — Dominantes Secundários, SubV7 e Empréstimo Modal")
\\tempo (82)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("C" 0 1 0 2 3 x)
\\chord ("E7" 0 0 1 0 2 0)
\\chord ("Am7" 0 1 0 2 0 x)
\\chord ("A7" 0 2 0 2 0 x)
\\chord ("Dm7" 5 6 5 7 5 x)
\\ts (4 4)
\\ks (cmajor)
3.5.4 {ch "C"} 2.4.4 0.3.4 0.1.4 | 0.6.4 {ch "E7"} 2.4.4 1.3.4 0.2.4 |
0.5.4 {ch "Am7"} 2.4.4 0.3.4 1.2.4 | 0.5.4 {ch "A7"} 2.4.4 0.3.4 2.2.4 |
5.5.4 {ch "Dm7"} 5.4.4 5.3.4 6.2.4 | 4.5.4 3.4.4 4.3.4 2.2.4 |
3.5.4 {ch "C"} 2.4.4 0.3.4 0.2.4 | 3.5.4 2.4.4 0.3.4 0.1.4 |
1.6.4 3.4.4 2.3.4 1.2.4 | 1.6.4 3.4.4 1.3.4 1.2.4 |
3.5.4 2.4.4 0.3.4 1.2.4 | 3.5.4 2.4.4 0.3.4 0.2.4 |
4.6.4 6.4.4 5.3.4 4.2.4 | 6.6.4 8.4.4 7.3.4 6.2.4 |
8.6.4 10.4.4 9.3.4 8.2.4 | (0.1 0.2 0.3 2.4 3.5).1 {ch "C"} |
`
  },
  {
    id: 'song-vol-10-bourree-mi-menor',
    title: 'Bourrée em Mi Menor (Tema BWV 996 — Bach)',
    composerOrOrigin: 'Johann Sebastian Bach (Domínio Público)',
    isPublicDomain: true,
    volumeNumber: 10,
    chapterId: 'vol-10-core',
    linkedChapterIds: ['vol-10-core', 'vol-10-contraponto-chord-melody'],
    difficulty: 'avancado',
    keySignature: 'Mi menor (1♯ — F♯)',
    timeSignatureLabel: '4/4',
    bpm: 100,
    tuningLabel: 'Padrão (E A D G B E)',
    durationEstimate: '40 s (16 compassos)',
    summary:
      'Obra-prima absoluta de contraponto a duas vozes no violão solo (em domínio público). Baixo e melodia caminham simultaneamente em movimentos contrários e oblíquos — a síntese prática do Volume 10.',
    conceptsApplied: [
      'Contraponto a duas vozes (melodia aguda + baixo independente)',
      'Movimento contrário entre baixo descendente e melodia ascendente',
      'Anacruse e articulação barroca clara sem sobreposição',
      'Passagem de Mi menor para a relativa Sol Maior no meio da peça'
    ],
    practiceSteps: [
      'Pratique primeiro APENAS a voz superior (melodia nas cordas 1–2–3) nos compassos 1 a 8.',
      'Depois toque APENAS a linha do baixo (cordas 4–5–6) para perceber que o baixo também é uma melodia cantável.',
      'Junte as duas vozes a 60% da velocidade (60 BPM), sustentando o baixo enquanto a melodia caminha.'
    ],
    measureGuides: [
      {
        startBar: 1,
        endBar: 4,
        sectionLabel: 'Frase 1 · Movimento Contrário em Mi Menor',
        chordSymbol: 'Em → C → Am → B7',
        romanNumeral: 'i → ♭VI → iv → V7',
        conceptFocus: 'Independência de duas vozes no violão solo',
        coachingNote:
          'Logo no compasso 1, a voz superior sobe (Mi–Fá♯–Sol) enquanto o baixo desce de Mi (casa 2 na 4ª corda) para Ré (corda solta) e Dó (casa 3 na 5ª corda)! Esse é o {{term:contraponto}} em estado puro: duas melodias autônomas que geram harmonia sem precisar bater acordes cheios.',
        rightHandTip: 'Polegar cuida exclusivamente das vozes graves; dedos i–m alternam na voz aguda.'
      },
      {
        startBar: 5,
        endBar: 8,
        sectionLabel: 'Frase 2 · Modulação para a Relativa Maior (Sol)',
        chordSymbol: 'Em → Am → D7 → G',
        romanNumeral: 'i → iv → V7/♭III → ♭III',
        conceptFocus: 'Cadência para Sol Maior fechando a primeira parte',
        coachingNote:
          'No compasso 6 e 7, Bach introduz Ré7 (Fá♯ e Dó) para realizar uma {{term:modulacao}} temporária para a {{term:relativa-menor}} / relativa maior (Sol Maior) no compasso 8, exatamente como estudado na forma barroca.',
        rightHandTip: 'Não deixe o dedo da 4ª corda abafar a corda de baixo antes da troca.'
      },
      {
        startBar: 9,
        endBar: 16,
        sectionLabel: 'Frase 3 · Retorno de Sol Maior para Mi Menor',
        chordSymbol: 'G → B7 → Em → Am → B7 → Em',
        romanNumeral: '♭III → V7 → i → iv → V7 → i',
        conceptFocus: 'Retorno cadencial e síntese de chord melody',
        coachingNote:
          'A segunda metade parte de Sol Maior e retorna a Mi menor usando a sensível Ré♯ (casa 1 da 4ª corda / casa 4 da 2ª) sobre B7. Praticar esses compassos constrói a coordenação fina necessária para qualquer arranjo de {{term:chord-melody}}.',
        rightHandTip: 'Mantenha a articulação limpa e seca no baixo dos compassos 13–15 antes do acorde final.'
      }
    ],
    alphaTex: `
\\title ("Bourrée em Mi Menor (Tema BWV 996)")
\\subtitle ("Vol. 10 — Contraponto e Chord Melody (J. S. Bach / Domínio Público)")
\\tempo (100)
\\track ("Violão")
\\instrument (25)
\\tuning (E4 B3 G3 D3 A2 E2)
\\chord ("Em" 0 0 0 2 2 0)
\\chord ("B7" 2 0 2 1 2 x)
\\chord ("G" 3 0 0 0 2 3)
\\ts (4 4)
\\ks (eminor)
(0.1 2.4).8 {ch "Em"} 2.1.8 (3.1 0.4).4 (2.1 3.5).4 (0.1 2.5).4 |
(0.2 0.5).4 (1.2 3.5).4 (3.2 2.5).4 (1.2 0.5).4 |
(0.2 2.5).4 (4.2 1.4).4 (0.1 2.5).4 (2.1 2.4).4 |
(3.1 0.6).4 (2.1 2.6).4 (0.1 0.6).2 |
(0.1 0.5).8 3.2.8 (1.2 3.5).4 (0.2 2.5).4 (2.3 0.5).4 |
(0.3 0.4).4 (2.3 4.4).4 (1.2 0.4).4 (3.2 2.4).4 |
(2.1 0.4).4 (0.1 2.5).4 (3.2 0.4).4 (2.1 4.5).4 |
(3.1 3.6).2 {d ch "G"} r.4 |
(3.1 3.6).8 5.1.8 (7.1 2.5).4 (5.1 0.5).4 (3.1 3.6).4 |
(2.1 2.5).4 (0.1 1.4).4 (2.1 2.5).4 (3.1 0.6).4 |
(2.1 2.5).8 {ch "B7"} 0.1.8 (4.2 1.4).4 (0.1 2.5).4 (2.1 4.5).4 |
(0.1 0.6).2 r.2 |
(0.1 0.5).8 1.2.8 (3.2 2.5).4 (1.2 0.5).4 (0.2 3.6).4 |
(2.3 2.6).4 (0.3 0.6).4 (2.4 2.5).4 (1.4 2.5).4 |
(2.4 0.6).4 (2.3 2.6).4 (0.2 2.5).4 (2.1 1.4).4 |
(0.1 0.2 0.3 2.4 2.5 0.6).1 {ch "Em"} |
`
  }
];
