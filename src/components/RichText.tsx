import Link from "next/link";

export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <span key={i}>{part}</span>;
        const href = match[2];
        if (href.startsWith("/")) {
          return (
            <Link key={i} href={href}>
              {match[1]}
            </Link>
          );
        }
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer">
            {match[1]}
          </a>
        );
      })}
    </>
  );
}

/** RichText plus **bold** markers. Used only where a page opts in. */
export function RichTextBold({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\*\*([^*]+)\*\*$/);
        if (m) return <strong key={i}>{m[1]}</strong>;
        return <RichText key={i} text={part} />;
      })}
    </>
  );
}
