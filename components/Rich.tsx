import Link from "next/link";
import type { ReactNode } from "react";

// Renders **bold**, `code` and [text](href) inside a plain string.
export default function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|`(.+?)`|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[2]) out.push(<code key={k++}>{m[2]}</code>);
    else if (m[3] && m[4]) {
      const href = m[4];
      out.push(
        href.startsWith("/") ? (
          <Link key={k++} href={href}>{m[3]}</Link>
        ) : (
          <a key={k++} href={href} target="_blank" rel="noopener noreferrer">{m[3]}</a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
