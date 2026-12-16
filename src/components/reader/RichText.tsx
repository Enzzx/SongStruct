import { useMemo } from 'react';
import { parseRichText } from '../../utils/termParser';
import { TermTooltip } from './TermTooltip';

interface RichTextProps {
  text: string;
  onOpenDictionary?: (termId: string) => void;
}

export function RichText({ text, onOpenDictionary }: RichTextProps) {
  const tokens = useMemo(() => parseRichText(text), [text]);

  return (
    <>
      {tokens.map((token, idx) => {
        switch (token.type) {
          case 'text':
            return <span key={idx}>{token.text}</span>;
          case 'term':
            return (
              <TermTooltip
                key={`${token.termId}-${idx}`}
                termId={token.termId}
                onOpenDictionary={onOpenDictionary}
              >
                {token.label}
              </TermTooltip>
            );
          case 'bold':
            return (
              <strong key={idx} className="font-semibold">
                {token.text}
              </strong>
            );
          case 'code':
            return (
              <code
                key={idx}
                className="font-mono text-[0.9em] font-semibold px-1.5 py-0.5 rounded bg-stone-200/70 text-stone-900 dark:bg-[#2A2520] dark:text-amber-300"
              >
                {token.text}
              </code>
            );
        }
      })}
    </>
  );
}
