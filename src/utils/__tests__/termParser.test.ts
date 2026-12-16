import { describe, expect, it } from 'vitest';
import { parseRichText } from '../termParser';

describe('parseRichText', () => {
  it('parses term links with and without custom labels', () => {
    const tokens = parseRichText(
      'Cada casa equivale a 1 {{term:semitom}} e 6 semitons formam um {{term:tritono|trítono}}.'
    );

    expect(tokens).toEqual([
      { type: 'text', text: 'Cada casa equivale a 1 ' },
      { type: 'term', termId: 'semitom', label: undefined },
      { type: 'text', text: ' e 6 semitons formam um ' },
      { type: 'term', termId: 'tritono', label: 'trítono' },
      { type: 'text', text: '.' }
    ]);
  });

  it('parses bold and inline code alongside terms', () => {
    const tokens = parseRichText(
      'Na {{term:afinacao-padrao}} (`E–A–D–G–B–E`), **cada casa** sobe 1 semitom.'
    );

    expect(tokens).toEqual([
      { type: 'text', text: 'Na ' },
      { type: 'term', termId: 'afinacao-padrao', label: undefined },
      { type: 'text', text: ' (' },
      { type: 'code', text: 'E–A–D–G–B–E' },
      { type: 'text', text: '), ' },
      { type: 'bold', text: 'cada casa' },
      { type: 'text', text: ' sobe 1 semitom.' }
    ]);
  });

  it('returns empty array for empty string', () => {
    expect(parseRichText('')).toEqual([]);
  });
});
