import type { ReactNode } from 'react';

/**
 * Minimal, dependency-free renderer for the markdown subset used in guide
 * content: paragraphs, pipe tables, bullet / numbered lists, **bold**,
 * *italic* and [anchor](https://url) links. External links open in a new tab
 * with rel="noopener" only (they are editorial citations, so they are followed).
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[1] !== undefined) {
      const href = match[2];
      const external = /^https?:\/\//.test(href);
      nodes.push(
        <a
          key={key}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener' } : {})}
          style={{ color: 'var(--brand-primary)', textDecoration: 'underline' }}
        >
          {match[1]}
        </a>
      );
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong key={key} style={{ color: 'var(--text-primary)' }}>
          {match[3]}
        </strong>
      );
    } else {
      nodes.push(<em key={key}>{match[4]}</em>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

export default function RichText({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split('\n').filter((l) => l.trim() !== '');
        const key = `b${b}`;

        if (lines.length > 1 && lines.every((l) => l.trim().startsWith('|'))) {
          const [head, , ...body] = lines;
          return (
            <div key={key} style={{ overflowX: 'auto', margin: 'var(--space-4) 0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
                <thead>
                  <tr>
                    {splitRow(head).map((c, i) => (
                      <th
                        key={i}
                        style={{
                          textAlign: 'left',
                          padding: '8px',
                          borderBottom: '2px solid var(--border-medium)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {renderInline(c, `${key}h${i}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, r) => (
                    <tr key={r}>
                      {splitRow(row).map((c, i) => (
                        <td
                          key={i}
                          style={{ padding: '8px', borderBottom: '1px solid var(--border-subtle)', verticalAlign: 'top' }}
                        >
                          {renderInline(c, `${key}r${r}c${i}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l))) {
          const ordered = /^\s*\d+\./.test(lines[0]);
          const items = lines.map((l, i) => (
            <li key={i} style={{ marginBottom: 'var(--space-2)' }}>
              {renderInline(l.replace(/^\s*([-*]|\d+\.)\s+/, ''), `${key}l${i}`)}
            </li>
          ));
          return ordered ? (
            <ol key={key} style={{ paddingLeft: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
              {items}
            </ol>
          ) : (
            <ul key={key} style={{ paddingLeft: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
              {items}
            </ul>
          );
        }

        return (
          <p key={key} style={{ marginBottom: 'var(--space-4)' }}>
            {lines.flatMap((l, i) =>
              i === 0
                ? renderInline(l, `${key}p${i}`)
                : [<br key={`${key}br${i}`} />, ...renderInline(l, `${key}p${i}`)]
            )}
          </p>
        );
      })}
    </>
  );
}
