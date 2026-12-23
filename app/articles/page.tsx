import type { Metadata } from "next";
import { ArticleLink } from "@/components/article-link";
import { ArticleList } from "@/components/article-list";
import { BooksArch } from "@/components/books-arch";
import { getArticles } from "@/lib/content";
import { articleFacts } from "@/lib/format";
import styles from "./articles.module.css";

export const metadata: Metadata = {
  title: "Articles",
  description: "Short pieces by Deepak Kumar Saha on the mind, faith and poems.",
};

export default async function ArticlesPage() {
  const articles = await getArticles();
  const lead = articles.find((a) => a.kind === "written" && a.featured);

  return (
    <>
      <section className={styles.top}>
        <h1 data-motion="enter">Articles</h1>
        <p>Short pieces on the mind, faith and poems. The bigger the dot, the longer the read.</p>
        {lead && (
          <article className={styles.lead} data-motion="disc">
            <h2>
              <ArticleLink article={lead} />
            </h2>
            <p>{lead.summary}</p>
            <small>{articleFacts(lead)}</small>
          </article>
        )}
      </section>
      <ArticleList articles={articles.filter((a) => a !== lead)} />
      <BooksArch />
    </>
  );
}
