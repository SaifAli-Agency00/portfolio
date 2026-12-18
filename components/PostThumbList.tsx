import Link from "next/link";
import { coverOf, type Post } from "@/content/posts";

// A short list of articles with a small cover picture beside each title.
export default function PostThumbList({ list }: { list: Post[] }) {
  return (
    <ul className="post-list post-list-small post-list-thumbs">
      {list.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}/`}>
            <img src={coverOf(p.slug)} width={1200} height={630} alt="" loading="lazy" decoding="async" />
            <span>{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
