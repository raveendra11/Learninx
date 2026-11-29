import { Fragment } from 'react';

/** Renders `backtick` spans in short plain-text strings as inline code. */
export function InlineCode({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('`') && part.endsWith('`') && part.length > 2 ? (
          <code
            key={i}
            className="rounded border border-[var(--lx-accent)]/15 bg-[var(--lx-accent)]/10 px-1.5 py-0.5 font-mono text-[0.88em] text-amber-200"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
