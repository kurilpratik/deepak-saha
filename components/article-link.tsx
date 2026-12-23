import Link from "next/link";
import type { Article } from "@/content/types";
import { articleHref } from "@/lib/format";

export function ArticleLink({ article }: { article: Article }) {
  const href = articleHref(article);
  return article.kind === "written" ? (
    <Link href={href}>{article.title}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {article.title}
    </a>
  );
}
