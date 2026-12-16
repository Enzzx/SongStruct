export type RichTextToken =
  | { type: 'text'; text: string }
  | { type: 'term'; termId: string; label?: string }
  | { type: 'bold'; text: string }
  | { type: 'code'; text: string };

const TOKEN_REGEX = /(\{\{term:([a-z0-9-]+)(?:\|([^}]+))?\}\}|\*\*([^*]+)\*\*|`([^`]+)`)/g;

/**
 * Converte marcações leves de texto editorial (`{{term:id}}`, `{{term:id|rótulo}}`,
 * `**negrito**` e `` `código` ``) em tokens seguros para renderização React.
 */
export function parseRichText(input: string): RichTextToken[] {
  if (!input) return [];

  const tokens: RichTextToken[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(TOKEN_REGEX)) {
    const matchIndex = match.index ?? 0;
    if (matchIndex > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, matchIndex) });
    }

    const termId = match[2];
    const termLabel = match[3];
    const boldText = match[4];
    const codeText = match[5];

    if (termId) {
      tokens.push({
        type: 'term',
        termId,
        label: termLabel?.trim() || undefined
      });
    } else if (boldText !== undefined) {
      tokens.push({ type: 'bold', text: boldText });
    } else if (codeText !== undefined) {
      tokens.push({ type: 'code', text: codeText });
    }

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return tokens;
}
