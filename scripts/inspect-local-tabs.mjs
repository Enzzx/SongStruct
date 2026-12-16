import fs from 'node:fs/promises';
import path from 'node:path';
import * as alphaTab from '@coderline/alphatab';

const TAB_EXTENSIONS = new Set([
  '.gp',
  '.gp3',
  '.gp4',
  '.gp5',
  '.gpx',
  '.musicxml',
  '.xml',
  '.mxl',
  '.tex'
]);

const LOCAL_TABS_DIR = path.resolve(process.cwd(), 'local-tabs');

async function main() {
  let entries = [];
  try {
    entries = await fs.readdir(LOCAL_TABS_DIR, { withFileTypes: true });
  } catch {
    console.log('Pasta local-tabs/ não encontrada.');
    return;
  }

  const tabFiles = entries
    .filter((e) => e.isFile() && TAB_EXTENSIONS.has(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort();

  if (tabFiles.length === 0) {
    console.log('Nenhum arquivo Guitar Pro encontrado em local-tabs/.');
    return;
  }

  for (const filename of tabFiles) {
    const fullPath = path.join(LOCAL_TABS_DIR, filename);
    const bytes = new Uint8Array(await fs.readFile(fullPath));
    try {
      const score = alphaTab.importer.ScoreLoader.loadScoreFromBytes(
        bytes,
        new alphaTab.Settings()
      );
      console.log('====================================================');
      console.log(`Arquivo: ${filename}`);
      console.log(
        `Título:  ${score.title || '(sem título)'} | Artista: ${score.artist || '(sem artista)'} | Tabber: ${score.tab || '(n/a)'}`
      );
      console.log(`Tempo:   ${score.tempo} BPM | Compassos: ${score.masterBars.length}`);

      const tsChanges = [];
      let prevSig = '';
      for (const mb of score.masterBars) {
        const sig = `${mb.timeSignatureNumerator}/${mb.timeSignatureDenominator}`;
        if (sig !== prevSig) {
          tsChanges.push(`Comp.${mb.index + 1}=${sig}`);
          prevSig = sig;
        }
        if (mb.section?.text) {
          tsChanges.push(`Comp.${mb.index + 1}[${mb.section.text}]`);
        }
      }
      console.log(`Estrutura: ${tsChanges.join(', ')}`);

      const barCount = score.masterBars.length;
      score.tracks.forEach((tr, idx) => {
        const staff = tr.staves[0];
        const tuning = staff?.tuning?.join(',') ?? 'n/a';
        const isPerc = tr.playbackInfo?.program === 0 && (staff?.tuning?.every((n) => n === 0) ?? false);
        let totalBeats = 0;
        let nonRestBeats = 0;
        let totalNotes = 0;
        let activeBars = 0;

        for (const bar of staff?.bars ?? []) {
          let barHasNotes = false;
          for (const voice of bar.voices ?? []) {
            for (const beat of voice.beats ?? []) {
              totalBeats += 1;
              if (!beat.isRest && beat.notes.length > 0) {
                nonRestBeats += 1;
                totalNotes += beat.notes.length;
                barHasNotes = true;
              }
            }
          }
          if (barHasNotes) activeBars += 1;
        }

        const suspicious =
          !isPerc && totalBeats <= barCount && totalNotes < barCount * 2
            ? '  ⚠️ POSSÍVEL FAIXA CORROMPIDA/VAZIA (poucos beats por compasso)'
            : '';

        console.log(
          `  Faixa ${idx + 1}: ${tr.name} | Tuning: [${tuning}] | Compassos c/ nota: ${activeBars}/${barCount} | Beats: ${nonRestBeats}/${totalBeats} | Notas: ${totalNotes}${suspicious}`
        );
      });
    } catch (err) {
      console.error(`Erro ao ler ${filename}:`, err instanceof Error ? err.message : err);
    }
  }
}

void main();
